// The size of every story picture, so that a page never jumps while its pictures load.
import { readdir, readFile, stat } from 'node:fs/promises';

const dir = new URL('../static/assets/stories/', import.meta.url);
async function size(name, from = dir) {
  const b = await readFile(new URL(name, from)), t = b.toString('latin1', 12, 16);
  return t === 'VP8X' ? [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)] : t === 'VP8L' ? [1 + (b.readUInt32LE(21) & 0x3fff), 1 + ((b.readUInt32LE(21) >> 14) & 0x3fff)] : [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
}
export async function readPictures() {
  const names = (await readdir(dir)).filter(n => n.endsWith('.webp')), has = new Set(names), out = {};
  await Promise.all(names.filter(n => !/-(real|s)\.webp$/.test(n)).map(async n => {
    const [w, h] = await size(n), small = n.replace('.webp', '-s.webp');
    out[n] = { w, h, real: has.has(n.replace('.webp', '-real.webp')), small: has.has(small) ? (await size(small))[0] : 0 };
  }));
  return out;
}

// Everything a story can show: pictures, clips, terminal recordings and live demos.
const at = p => new URL(`../static/assets/${p}/`, import.meta.url), list = p => readdir(at(p), { withFileTypes: true }).catch(() => []);
const weigh = async url => (await Promise.all((await readdir(url, { withFileTypes: true })).map(async f => f.isDirectory() ? weigh(new URL(f.name + '/', url)) : (await stat(new URL(f.name, url))).size))).reduce((a, b) => a + b, 0);
export async function readMedia() {
  const [pictures, clips, terminals, demos] = await Promise.all([readPictures(),
    list('clips').then(l => Promise.all(l.filter(f => f.name.endsWith('.mp4')).map(async f => { const [w, h] = await size(f.name.replace('.mp4', '.webp'), at('clips')); return [f.name, { w, h }]; }))),
    list('terminals').then(l => Promise.all(l.filter(f => f.name.endsWith('.json')).map(async f => [f.name.slice(0, -5), JSON.parse(await readFile(new URL(f.name, at('terminals')), 'utf8'))]))),
    list('demos').then(l => Promise.all(l.filter(f => f.isDirectory()).map(async f => [f.name, Math.round(await weigh(new URL(f.name + '/', at('demos'))) / 1024)])))]);
  return { pictures, clips: Object.fromEntries(clips), terminals: Object.fromEntries(terminals), demos: Object.fromEntries(demos) };
}
