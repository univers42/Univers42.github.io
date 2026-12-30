// A replay of ten recorded results from Univers42/Torturette on one small example (words.c, before and after its repair).
// The page does not run C: sizes and verdicts are the ones Torturette printed for "one shell many tests".
const BLOCKS = [['the list', 40], ['"one"', 4], ['"shell"', 6], ['"many"', 5], ['"tests"', 6]];
const CSS = `
.ref42{font-family:var(--display);color:var(--paper);display:grid;gap:20px}
.ref42-row{display:flex;flex-wrap:wrap;gap:8px}
.ref42 button{font:600 16px var(--display);cursor:pointer;min-height:44px;border-radius:6px}
.ref42 button:focus-visible{outline:3px solid var(--lime);outline-offset:3px}
.ref42-ver{padding:8px 16px;border:1.5px solid var(--lilac);background:transparent;color:var(--paper)}
.ref42-ver[aria-pressed=true]{background:var(--lilac);color:var(--ink)}
.ref42-blocks{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,120px),1fr));gap:10px}
.ref42 .ref42-b{display:grid;align-content:space-between;gap:16px;min-height:128px;padding:14px;text-align:left;border:2px solid var(--lilac);background:transparent;color:var(--paper);transition:background .2s,transform .2s}
.ref42-b:hover{transform:translateY(-3px)}
.ref42-b b{font:500 18px var(--mono);overflow-wrap:anywhere}
.ref42-b span{font-size:16px;line-height:1.3}
.ref42 .ref42-b[data-is=refused]{background:var(--paper);color:var(--ink);border-color:var(--paper)}
.ref42 .ref42-b[data-is=lost]{background:var(--coral);color:var(--ink);border-color:var(--coral)}
.ref42 .ref42-b[data-is=freed]{background:var(--lime);color:var(--ink);border-color:var(--lime)}
.ref42 .ref42-b[data-is=never]{opacity:.55;border-style:dashed}
.ref42-out{margin:0;font-size:clamp(20px,2.6vw,28px);line-height:1.3;font-weight:700;min-height:3.9em}
@media (prefers-reduced-motion:reduce){.ref42-b{transition:none}}
`;
export default function mount(root) {
  const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; };
  const box = el('div', 'ref42'), css = el('style'); css.textContent = CSS;
  let refused = 3, repaired = false;
  const vers = el('div', 'ref42-row'); vers.setAttribute('role', 'group'); vers.setAttribute('aria-label', 'Which version of the program');
  const v = [['The first version', false], ['The repaired version', true]].map(([name, val]) => { const b = el('button', 'ref42-ver', name); b.type = 'button'; b.onclick = () => { repaired = val; show(); }; vers.append(b); return [b, val]; });
  const grid = el('div', 'ref42-blocks'); grid.setAttribute('role', 'group'); grid.setAttribute('aria-label', 'Refuse one request for memory');
  const cells = BLOCKS.map(([name, size], i) => { const b = el('button', 'ref42-b'), t = el('b', '', name), s = el('span'); b.type = 'button'; b.append(t, s); b.onclick = () => { refused = i; show(); }; grid.append(b); return [b, s, size]; });
  const out = el('p', 'ref42-out'); out.setAttribute('aria-live', 'polite');
  function show() {
    for (const [b, val] of v) b.setAttribute('aria-pressed', String(val === repaired));
    cells.forEach(([b, s, size], i) => { const is = i === refused ? 'refused' : i > refused ? 'never' : repaired ? 'freed' : 'lost'; b.dataset.is = is; b.setAttribute('aria-pressed', String(i === refused)); s.textContent = { refused: 'Refused', never: 'Never asked for', freed: `${size} bytes, given back`, lost: `${size} bytes, lost` }[is]; });
    const lost = repaired ? 0 : cells.slice(0, refused).reduce((n, c) => n + c[2], 0);
    out.textContent = `Request ${refused + 1} of 5 is refused. ` + (lost ? `The program stops and forgets ${lost} bytes. Verdict: KO.` : refused ? 'The program gives back what it had, then stops. Verdict: OK.' : 'It had nothing yet, so nothing is lost. Verdict: OK.');
  }
  box.append(css, vers, grid, out); root.append(box); show();
  return () => box.remove();
}
