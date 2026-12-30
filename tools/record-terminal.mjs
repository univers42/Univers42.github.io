// Records a real terminal session, so that a story can play it back:
//   npm run terminal -- commands.txt my-session "Title of the session" -- docker exec -i box bash
// commands.txt has one command per line. A line that starts with "# " becomes a short note before the next command.
// What follows "--" is the shell that runs them (bash on this computer when it is left out). Nothing is invented: what you see is what came out.
import { spawn } from 'node:child_process';
import { readFile, writeFile } from 'node:fs/promises';

const stop = m => { console.error(m); process.exit(1); }, cut = process.argv.indexOf('--', 2);
const [file, name, title] = process.argv.slice(2, cut < 0 ? undefined : cut), shell = cut < 0 ? ['bash'] : process.argv.slice(cut + 1);
if (!file || !/^[a-z0-9-]+$/.test(name || '') || !title) stop('Use it like this: npm run terminal -- commands.txt my-session "A title" -- docker exec -i box bash');
const list = []; let note = ''; for (const l of (await readFile(file, 'utf8')).split('\n')) { if (l.startsWith('# ')) note = l.slice(2).trim(); else if (l.trim()) { list.push({ cmd: l, ...(note && { note }) }); note = ''; } }
const box = spawn(shell[0], shell.slice(1), { stdio: ['pipe', 'pipe', 'pipe'] }), END = '\x1eEND'; let seen = '', tell = () => {};
for (const s of [box.stdout, box.stderr]) s.setEncoding('utf8').on('data', d => { seen += d; tell(); });
box.on('error', e => stop(`The shell did not start: ${e.message}`)); box.on('exit', () => { tell(true); });
const steps = [];
for (const s of list) {
  seen = ''; const t = performance.now();
  await new Promise((ok, no) => { const late = setTimeout(() => no(new Error('no answer after two minutes')), 120e3); tell = gone => { if (gone && !seen.includes(END)) no(new Error('the shell closed')); if (/\x1eEND \d+\x1e/.test(seen)) { clearTimeout(late); ok(); } }; box.stdin.write(`{ ${s.cmd}\n} 2>&1; printf '\\036END %s\\036' "$?"\n`); }).catch(e => stop(`"${s.cmd}": ${e.message}\n${seen}`));
  const [, out, code] = seen.match(/^([\s\S]*?)\x1eEND (\d+)\x1e/);
  steps.push({ ...s, out: out.replace(/\r\n/g, '\n').replace(/[^\n]*\r(?=[^\n])/g, '').replace(/\n+$/, ''), code: +code, ms: Math.round(performance.now() - t) });
}
box.stdin.end();
const lines = steps.reduce((n, s) => n + s.out.split('\n').length, 0), wide = Math.max(...steps.flatMap(s => s.out.split('\n').map(l => l.replace(/\x1b\[[\d;?]*[A-Za-z]/g, '').length)));
await writeFile(new URL(`../static/assets/terminals/${name}.json`, import.meta.url), JSON.stringify({ title, recorded: new Date().toISOString().slice(0, 10), steps }, null, 1) + '\n');
console.log(`Recorded ${name}: ${steps.length} commands, ${lines} lines, the widest has ${wide} characters.${lines > 70 ? ' That is long. A reader prefers less than 70 lines.' : ''}${wide > 100 ? ' Lines over 100 characters are hard to read on a phone.' : ''}\nUse it in a story:\n\`\`\`terminal\n${name}\n\`\`\``);
