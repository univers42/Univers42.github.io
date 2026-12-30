// A replay of the tables printed by generate/partition_recipe.sh --sizes (Univers42/born2root), one per disk size, for a machine with 2 GB of memory.
const NAMES = { root: ['/', 'the system'], home: ['/home', 'your files'], var: ['/var', 'databases, containers'], opt: ['/opt', 'extra programs'], srv: ['/srv', 'what it serves'], tmp: ['/tmp', 'short-lived files'], 'var-log': ['/var/log', 'the diary'], swap: ['swap', 'spare memory'], boot: ['/boot', 'what starts it'] };
const ORDER = ['var', 'root', 'home', 'opt', 'tmp', 'var-log', 'srv', 'swap', 'boot'];
const WORD = { minimal: 'Room for the system and the essentials.', standard: 'Room for a web server and containers too.', full: 'Room for every feature that is on by default.' };
const CSS = `
.onen{font-family:var(--display);color:var(--paper);display:grid;gap:20px}
.onen-top{display:flex;flex-wrap:wrap;align-items:end;justify-content:space-between;gap:12px 32px}
.onen-big{margin:0;font-size:clamp(52px,9vw,104px);line-height:.9;font-weight:800;letter-spacing:-.03em;font-variant-numeric:tabular-nums}
.onen-say{margin:0;font-size:18px;line-height:1.4;max-width:34ch;min-height:2.8em}
.onen label{display:grid;gap:8px;font-size:17px}
.onen input{width:100%;height:44px;margin:0;accent-color:var(--lime);cursor:pointer}
.onen input:focus-visible{outline:3px solid var(--lime);outline-offset:3px}
.onen-rows{display:grid;gap:8px;margin:0;padding:0;list-style:none}
.onen-row{display:grid;grid-template-columns:minmax(0,190px) minmax(0,1fr) 84px;gap:4px 14px;align-items:center;margin:0}
.onen-row b{font:600 17px var(--mono)}.onen-row small{display:block;font:400 15px/1.2 var(--display)}
.onen-track{position:relative;height:30px;border-radius:4px;background:#ffffff14;overflow:hidden}
.onen-bar{position:absolute;inset:0 auto 0 0;border-radius:4px;background:var(--lilac);transition:width .25s}
.onen-row:first-child .onen-bar{background:var(--lime)}
.onen-mark{position:absolute;top:0;bottom:0;width:4px;margin-left:-4px;background:var(--coral);transition:left .25s}
.onen-row span:last-child{text-align:right;font:500 16px var(--mono);font-variant-numeric:tabular-nums}
.onen-key{margin:0;font-size:16px;line-height:1.4}.onen-key i{display:inline-block;width:4px;height:1em;background:var(--coral);margin-right:8px;vertical-align:-2px}
.onen-no{background:var(--coral);color:var(--ink);border-radius:6px;padding:20px;font-size:20px;line-height:1.35;font-weight:700;margin:0}
@media (max-width:560px){.onen-row{grid-template-columns:minmax(0,1fr) auto}.onen-track{grid-column:1/-1;grid-row:2}}
@media (prefers-reduced-motion:reduce){.onen-bar,.onen-mark{transition:none}}
`;
const size = mb => mb >= 1000 ? `${(mb / 1024).toFixed(mb >= 10240 ? 0 : 1)} GB` : `${mb} MB`;
export default async function mount(root, { base }) {
  const { volumes, rows } = await (await fetch(base + 'tables.json')).json(), el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; };
  const at = s => rows.findIndex(r => r[0] === s), fifteen = rows[at(15)][2];
  const box = el('div', 'onen'), css = el('style'), top = el('div', 'onen-top'), big = el('p', 'onen-big'), say = el('p', 'onen-say'); css.textContent = CSS; big.setAttribute('aria-hidden', 'true'); top.append(big, say);
  const label = el('label', '', 'Size of the disk'), input = el('input'); input.type = 'range'; input.min = 0; input.max = rows.length - 1; input.step = 1; input.value = at(15); label.append(input);
  const list = el('ul', 'onen-rows'), key = el('p', 'onen-key'), no = el('p', 'onen-no'); key.append(el('i'), 'What you would get by stretching the 15 GB table in proportion.'); no.setAttribute('role', 'status');
  const lines = ORDER.map(v => { const li = el('li', 'onen-row'), n = el('span'), t = el('span', 'onen-track'), bar = el('span', 'onen-bar'), mark = el('span', 'onen-mark'), num = el('span'); n.append(el('b', '', NAMES[v][0]), el('small', '', NAMES[v][1])); t.append(bar, mark); li.append(n, t, num); list.append(li); return [volumes.indexOf(v), bar, mark, num]; });
  function show() {
    const [gb, profile, mb] = rows[input.value]; big.textContent = `${gb} GB`; input.setAttribute('aria-valuetext', `${gb} gigabytes`);
    list.hidden = key.hidden = !mb; no.hidden = !!mb; list.style.display = mb ? '' : 'none';
    if (!mb) { say.textContent = ''; no.textContent = 'Refused: "SIZE_B2B must be at least 8".'; return; }
    say.textContent = WORD[profile]; const max = Math.max(...mb, ...fifteen.map(x => x * gb / 15)) * 1.02;
    for (const [i, bar, mark, num] of lines) { bar.style.width = `${Math.max(.4, mb[i] / max * 100)}%`; mark.style.left = `${Math.max(1, fifteen[i] * gb / 15 / max * 100)}%`; num.textContent = size(mb[i]); }
  }
  input.addEventListener('input', show); box.append(css, top, label, no, list, key); root.append(box); show();
  return () => box.remove();
}
