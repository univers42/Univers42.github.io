// The real client and the real server of minitalk (C, compiled to WebAssembly), one instance each.
// The page only carries the signals from one to the other and draws them.
import createClient from './client.js';
import createServer from './server.js';
const CSS = `
.mtz{font-family:var(--display);color:var(--paper);display:grid;gap:18px}
.mtz button,.mtz input{font:inherit}
.mtz-row{display:flex;flex-wrap:wrap;gap:12px;align-items:end;margin:0}
.mtz-field{display:grid;gap:4px;font-size:15px;flex:1 1 260px;max-width:460px}
.mtz-field input{min-height:44px;width:100%;box-sizing:border-box;padding:0 12px;border:1px solid var(--lilac);border-radius:6px;background:transparent;color:var(--paper);font-size:18px}
.mtz-btn{min-height:44px;padding:0 20px;border:1px solid var(--lilac);border-radius:6px;background:transparent;color:var(--paper);font-size:16px;cursor:pointer}
.mtz-btn:hover{background:rgba(201,182,242,.16)}
.mtz-main{background:var(--lime);border-color:var(--lime);color:var(--ink);font-weight:650}.mtz-main:hover{background:#e2fb74}
.mtz :focus-visible{outline:3px solid var(--lime);outline-offset:3px}.mtz-main:focus-visible{outline-color:var(--paper)}
.mtz-wire{display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:12px}
.mtz-end{padding:12px 16px;border:1px solid var(--lilac);border-radius:6px;font-size:17px;font-weight:600}
.mtz-end small{display:block;font:15px/1.3 var(--mono);color:var(--lilac)}
.mtz-line{position:relative;height:64px}
.mtz-line::before{content:"";position:absolute;left:0;right:0;top:50%;border-top:1px dashed var(--lilac)}
.mtz-sig{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);padding:6px 12px;border-radius:99px;font:500 16px/1.3 var(--mono);background:var(--lilac);color:var(--ink);white-space:nowrap}
.mtz-sig.mtz-1{background:var(--lime)}.mtz-sig.mtz-0{background:var(--coral)}
.mtz-bytes{display:grid;gap:5px;max-height:340px;overflow:auto;padding:4px;scrollbar-color:var(--lilac) transparent}
.mtz-byte{display:grid;grid-template-columns:86px repeat(8,minmax(16px,38px)) 1fr;gap:4px;align-items:center;font-size:15px}
.mtz-byte span:first-child{color:var(--lilac)}
.mtz-bit{height:28px;border-radius:4px;border:1px solid rgba(201,182,242,.42);display:grid;place-items:center;font:500 15px/1 var(--mono);box-sizing:border-box}
.mtz-bit.mtz-1{background:var(--lime);border-color:var(--lime);color:var(--ink)}.mtz-bit.mtz-0{background:var(--coral);border-color:var(--coral);color:var(--ink)}
.mtz-is{padding-left:10px;font:500 17px/1.2 var(--mono);white-space:nowrap}
.mtz-scrub{display:grid;gap:4px;font-size:15px}.mtz-scrub input{width:100%;height:44px;margin:0;accent-color:var(--lime);cursor:pointer}
.mtz-out{margin:0;padding:14px 16px;border:1px solid rgba(201,182,242,.42);border-radius:6px;font:16px/1.5 var(--mono);min-height:1.5em;white-space:pre-wrap;overflow-wrap:anywhere}
.mtz-say{margin:0;font-size:18px;line-height:1.45;min-height:2.9em;max-width:64ch}.mtz-say b{color:var(--lime);font-weight:650}
@media(max-width:560px){.mtz-wire{gap:6px}.mtz-end{padding:8px 10px;font-size:15px}.mtz-byte{grid-template-columns:52px repeat(8,minmax(14px,1fr)) 58px;gap:3px;font-size:15px}.mtz-sig{font-size:15px;padding:4px 8px}.mtz-row .mtz-btn{flex:1 1 40%}}
`;
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const SERVER = 4242, CLIENT = 4243, USR1 = 10, enc = new TextEncoder(), dec = new TextDecoder();

export default async function mount(root, { base, still }) {
  const said = [];
  const server = await createServer({ locateFile: f => base + f, pid: SERVER, print: s => said.push(s), printErr() {}, onSleep: () => { throw 'idle'; }, onKill: (pid, sig) => { if (sig) back.push(sig); return 0; } });
  let back = [], log = [];
  try { server._server_start(); } catch (e) { if (e !== 'idle') throw e; }

  // One whole run: the client sends, the server answers. Signals wait in a queue until the receiver sleeps, as on a real system.
  async function talk(text) {
    back = []; log = []; said.length = 0;
    const client = await createClient({ locateFile: f => base + f, pid: CLIENT, print() {}, printErr() {},
      onKill: (pid, sig) => { if (sig) { server._deliver(sig, CLIENT); log.push({ sig, byte: server._peek(0), count: server._peek(1), size: server._peek(3), reply: back.at(-1) }); } return 0; },
      onSleep: () => { while (back.length) client._deliver(back.shift(), SERVER); return 0; } });
    try { client._client_run(client.stringToNewUTF8(String(SERVER)), client.stringToNewUTF8(text)); } catch (e) { if (e?.name !== 'ExitStatus') throw e; }
    return { log, said: said.join('\n') };
  }

  const box = el('div', 'mtz'), style = el('style'); style.textContent = CSS;
  const row = el('form', 'mtz-row'), field = el('label', 'mtz-field', 'A message for the server'), input = el('input'); input.maxLength = 24; input.value = 'Hi 42!'; input.autocomplete = 'off'; field.append(input);
  const send = el('button', 'mtz-btn mtz-main', 'Send'), pause = el('button', 'mtz-btn', 'Pause'); send.type = 'submit'; pause.type = 'button'; pause.disabled = true; row.append(field, send, pause);
  const wire = el('div', 'mtz-wire'), a = el('div', 'mtz-end', 'Client'), line = el('div', 'mtz-line'), dot = el('span', 'mtz-sig', 'silence'), b = el('div', 'mtz-end', 'Server'); a.append(el('small', '', 'pid ' + CLIENT)); b.append(el('small', '', 'pid ' + SERVER)); line.append(dot); wire.append(a, line, b); wire.setAttribute('aria-hidden', 'true');
  const bytes = el('div', 'mtz-bytes'); bytes.tabIndex = 0; bytes.setAttribute('role', 'region'); bytes.setAttribute('aria-label', 'The signals that arrived, eight per row');
  const scrub = el('label', 'mtz-scrub', 'Move through the signals yourself'), bar = el('input'); bar.type = 'range'; bar.min = 0; bar.value = 0; scrub.append(bar);
  const say = el('p', 'mtz-say'), out = el('p', 'mtz-out', ''); say.setAttribute('aria-live', 'polite'); out.setAttribute('role', 'group'); out.setAttribute('aria-label', 'What the server prints');
  box.append(row, wire, bytes, scrub, say, out); root.append(style, box);
  let run = { log: [], said: '' }, at = 0, raf = 0, rows = [], text = '';

  // log[0] is the hello. Then 32 signals for the length, then 8 for each byte.
  function lay() {
    rows = []; const all = enc.encode(text), n = 4 + all.length;
    bytes.replaceChildren(...Array.from({ length: n }, (_, i) => {
      const r = el('div', 'mtz-byte'), bits = Array.from({ length: 8 }, () => el('span', 'mtz-bit')), is = el('span', 'mtz-is');
      r.append(el('span', '', i < 4 ? (i ? '' : 'length') : `byte ${i - 3}`), ...bits, is); rows.push({ bits, is, r }); return r;
    }));
  }
  function show() {
    const all = enc.encode(text), k = Math.floor(at);
    rows.forEach((r, i) => { r.bits.forEach((c, j) => { const s = run.log[1 + i * 8 + j], on = 1 + i * 8 + j < k; c.className = 'mtz-bit' + (on ? (s.sig === USR1 ? ' mtz-0' : ' mtz-1') : ''); c.textContent = on ? (s.sig === USR1 ? '0' : '1') : ''; });
      const full = 1 + i * 8 + 7 < k; r.is.textContent = !full ? '' : i < 3 ? '' : i === 3 ? '= ' + run.log[32].size : (all[i - 4] < 128 ? `${all[i - 4]} ${String.fromCharCode(all[i - 4])}` : `${all[i - 4]}`); });
    const s = run.log[k - 1]; dot.className = 'mtz-sig' + (k > 1 ? (s.sig === USR1 ? ' mtz-0' : ' mtz-1') : '');
    dot.textContent = !k ? 'silence' : k === 1 ? 'hello?' : s.sig === USR1 ? 'SIGUSR1' : 'SIGUSR2'; dot.style.left = still || !raf ? '50%' : 20 + (at - k) * 60 + '%';
    bar.value = k; bar.setAttribute('aria-valuetext', `${k} of ${run.log.length} signals`); out.textContent = k >= run.log.length && k ? run.said : ' ';
    if (raf && k > 1) { const r = rows[Math.min(rows.length - 1, (k - 2) >> 3)].r; if (r.offsetTop + r.offsetHeight > bytes.scrollTop + bytes.offsetTop + bytes.clientHeight || r.offsetTop < bytes.scrollTop + bytes.offsetTop) bytes.scrollTop = r.offsetTop - bytes.offsetTop - bytes.clientHeight + r.offsetHeight + 8; }
  }
  const halt = () => { cancelAnimationFrame(raf); raf = 0; pause.textContent = at < run.log.length ? 'Continue' : 'Pause'; pause.disabled = at >= run.log.length; };
  const done = () => { const n = enc.encode(text).length, chars = [...text].length; say.replaceChildren('', el('b', '', `${run.log.length} signals`), ` for ${chars} character${chars > 1 ? 's' : ''}: one to say hello, 32 for the length, and eight for each byte.` + (n > chars ? ` Some characters take more than one byte.` : '')); };
  function play() {
    let last = performance.now(); const pace = Math.max(8, run.log.length / 14) / 1000; pause.disabled = false; pause.textContent = 'Pause';
    const tick = t => { at = Math.min(run.log.length, at + Math.max(0, t - last) * pace); last = t; if (at >= run.log.length) { halt(); show(); done(); return; } show(); raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
  }
  row.addEventListener('submit', async e => {
    e.preventDefault(); halt(); text = input.value || ' '; run = await talk(text); at = 0; bar.max = run.log.length; bytes.scrollTop = 0; lay();
    say.textContent = 'The client waits for an answer after each signal, so none of them can be lost.';
    if (still) { at = run.log.length; show(); halt(); done(); } else play();
  });
  pause.addEventListener('click', () => { if (raf) { halt(); show(); } else play(); });
  bar.addEventListener('input', () => { cancelAnimationFrame(raf); raf = 0; at = +bar.value; show(); halt(); if (at >= run.log.length) done(); });
  text = input.value; run = await talk(text); bar.max = run.log.length; lay(); show();
  say.textContent = 'Press Send and watch the server put the message together, one bit at a time.';
  return () => { cancelAnimationFrame(raf); root.replaceChildren(); };
}
