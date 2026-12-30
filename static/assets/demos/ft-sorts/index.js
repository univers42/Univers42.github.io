// The real sorts of libft (C, compiled to WebAssembly). The compiler reports every read and write of the list; this file replays them.
import create from './ftsort.js';
const CSS = `
.fsz{font-family:var(--display);color:var(--paper);display:grid;gap:18px}
.fsz button,.fsz select{font:inherit}
.fsz-row{display:flex;flex-wrap:wrap;gap:12px;align-items:end}
.fsz-field{display:grid;gap:4px;font-size:15px}
.fsz-field select{min-height:44px;padding:0 12px;border:1px solid var(--lilac);border-radius:6px;background:var(--ink);color:var(--paper);font-size:16px}
.fsz-btn{min-height:44px;padding:0 22px;border:1px solid var(--lime);border-radius:6px;background:var(--lime);color:var(--ink);font-size:16px;font-weight:650;cursor:pointer}
.fsz-btn:hover{background:#e2fb74}
.fsz :focus-visible{outline:3px solid var(--lime);outline-offset:3px}
.fsz-btn:focus-visible{outline-color:var(--paper)}
.fsz-two{display:grid;grid-template-columns:1fr 1fr;gap:24px}
.fsz-one{min-width:0}
.fsz-one h3{margin:0 0 8px;font-size:18px;font-weight:600;display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap}
.fsz-one h3 span{font-family:var(--mono);font-size:15px;font-weight:400;color:var(--lilac)}
.fsz canvas{display:block;width:100%;height:230px;border-bottom:1px solid var(--lilac)}
.fsz-key{display:flex;flex-wrap:wrap;gap:6px 20px;margin:0;font-size:15px;padding:0;list-style:none}
.fsz-key li{display:flex;gap:8px;align-items:center}.fsz-key i{width:16px;height:16px;border-radius:3px}
.fsz-scrub{display:grid;gap:4px;font-size:15px}
.fsz-scrub input{width:100%;height:44px;margin:0;accent-color:var(--lime);cursor:pointer}
.fsz-say{margin:0;font-size:18px;line-height:1.45;min-height:2.9em;max-width:64ch}
.fsz-say b{color:var(--lime);font-weight:650}
@media(max-width:700px){.fsz-two{grid-template-columns:1fr}.fsz canvas{height:150px}.fsz-field{flex:1 1 44%}.fsz-field select{width:100%;min-width:0;box-sizing:border-box}.fsz-btn{flex:1 1 100%}}
`;
const NICE = { ft_bubble_sort: 'Bubble', cocktail_shaker_sort: 'Cocktail shaker', ft_gnome_sort: 'Gnome', insertion_sort: 'Insertion', ft_selection_sort: 'Selection', pancake_sort: 'Pancake', odd_even_sort: 'Odd-even', stooge_sort: 'Stooge', shell_sort: 'Shell', comb_sort: 'Comb', heap_sort: 'Heap', ft_merge_sort: 'Merge', hybrid_sort: 'Hybrid', intro_sort: 'Intro', tim_sort: 'Tim', three_way_merge_sort: 'Three-way merge', counting_sort: 'Counting', pigeonhole_sort: 'Pigeonhole' };
const N = 48;
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const num = n => n.toLocaleString('en-GB');

export default async function mount(root, { base, still }) {
  const mod = await create({ locateFile: f => base + f });
  const names = Array.from({ length: mod._s_count() }, (_, i) => mod.UTF8ToString(mod._s_name(i)));
  const box = el('div', 'fsz'), style = el('style'); style.textContent = CSS;
  const row = el('div', 'fsz-row');
  const pick = (label, options, value) => { const f = el('label', 'fsz-field', label), s = el('select'); for (const [v, t] of options) { const o = el('option', '', t); o.value = v; s.append(o); } s.value = value; f.append(s); row.append(f); return s; };
  const kinds = names.map((n, i) => [i, NICE[n] || n]), at = n => names.indexOf(n);
  const sel = [pick('First sort', kinds, at('ft_bubble_sort')), pick('Second sort', kinds, at('tim_sort'))];
  const shape = pick('The list', [['mix', 'Shuffled'], ['near', 'Nearly in order'], ['back', 'Backwards']], 'mix');
  const go = el('button', 'fsz-btn', 'Start the race'); go.type = 'button'; row.append(go);
  const two = el('div', 'fsz-two'), side = [0, 1].map(() => { const d = el('div', 'fsz-one'), h = el('h3'), n = el('span'), t = document.createTextNode(''), c = el('canvas'); h.append(t, n); c.setAttribute('role', 'img'); d.append(h, c); two.append(d); return { t, n, c, trace: [], cur: [], pos: 0, a: [] }; });
  const key = el('ul', 'fsz-key'); [['#d2f24b', 'being read'], ['#ff6a4d', 'being written'], ['#c9b6f2', 'waiting']].forEach(([c, t]) => { const li = el('li'), i = el('i'); i.style.background = c; li.append(i, t); key.append(li); });
  const scrub = el('label', 'fsz-scrub', 'Move through the race yourself'), bar = el('input'); bar.type = 'range'; bar.min = 0; bar.max = 1000; bar.value = 0; scrub.append(bar);
  const say = el('p', 'fsz-say'); say.setAttribute('aria-live', 'polite');
  box.append(row, two, key, scrub, say); root.append(style, box);
  let raf = 0, step = 0, longest = 1;

  const list = () => { const a = Array.from({ length: N }, (_, i) => Math.round(6 + i * 94 / (N - 1))); if (shape.value === 'back') return a.reverse(); const swaps = shape.value === 'near' ? 5 : 400; for (let k = 0; k < swaps; k++) { const i = Math.random() * N | 0, j = shape.value === 'near' ? Math.min(N - 1, i + 3) : Math.random() * N | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  function seek(s, to) {
    to = Math.min(to, s.trace.length); if (to < s.pos) { s.cur = s.a.slice(); s.pos = 0; }
    for (; s.pos < to; s.pos++) { const x = s.trace[s.pos]; if (x & 256) s.cur[x & 255] = x >>> 16; }
  }
  function paint(s) {
    const c = s.c, w = c.clientWidth, h = c.clientHeight, r = Math.min(2, devicePixelRatio || 1); if (!w) return;
    if (c.width !== Math.round(w * r)) { c.width = Math.round(w * r); c.height = Math.round(h * r); }
    const g = c.getContext('2d'); g.setTransform(r, 0, 0, r, 0, 0); g.clearRect(0, 0, w, h);
    const done = s.pos >= s.trace.length && step > 0, hot = new Map(); if (!done) for (let k = Math.max(0, s.pos - 3); k < s.pos; k++) hot.set(s.trace[k] & 255, s.trace[k] & 256);
    const b = w / N; for (let i = 0; i < N; i++) { const v = s.cur[i] / 100 * (h - 6); g.fillStyle = done ? '#d2f24b' : hot.has(i) ? (hot.get(i) ? '#ff6a4d' : '#d2f24b') : '#c9b6f2'; g.fillRect(i * b + 1, h - v, Math.max(1, b - 2), v); }
    s.n.textContent = `${num(s.pos)} of ${num(s.trace.length)} touches`;
  }
  const show = () => { side.forEach(s => { seek(s, step); paint(s); }); bar.value = Math.round(step / longest * 1000); bar.setAttribute('aria-valuetext', `${num(Math.round(step))} touches`); };
  const stop = () => { cancelAnimationFrame(raf); raf = 0; go.textContent = step >= longest ? 'Race again' : step ? 'Continue' : 'Start the race'; };
  function result() {
    const [a, b] = side.map((s, i) => ({ n: s.trace.length, t: NICE[names[+sel[i].value]] || names[+sel[i].value] }));
    const parts = a.n === b.n ? ['', 'A draw', `. Both touched the list ${num(a.n)} times.`] : (() => { const [f, l] = a.n < b.n ? [a, b] : [b, a]; const x = l.n / f.n; return ['', f.t, ` finished after ${num(f.n)} touches. ${l.t} needed ${num(l.n)}, ${x < 1.95 ? Math.round((x - 1) * 100) + '% more' : 'about ' + Math.round(x) + ' times as many'}.`]; })();
    say.replaceChildren(...parts.map((t, i) => i % 2 ? el('b', '', t) : t));
  }
  function deal() {
    cancelAnimationFrame(raf); raf = 0; step = 0; const a = list();
    side.forEach((s, i) => { const k = +sel[i].value; mod.HEAP32.set(a, mod._s_list() >> 2); const n = mod._s_run(k, N), p = mod._s_trace() >> 2; s.trace = mod.HEAPU32.slice(p, p + Math.max(0, n)); s.a = a.slice(); s.cur = a.slice(); s.pos = 0; s.t.data = NICE[names[k]] || names[k]; s.c.setAttribute('aria-label', `${N} bars of different heights, being put in order by ${names[k]}`); });
    longest = Math.max(1, ...side.map(s => s.trace.length)); say.textContent = 'The same list on both sides. One step is one read or one write in the list.'; show(); stop();
  }
  function run() {
    if (raf) { stop(); return; } if (step >= longest) deal();
    if (still) { step = longest; show(); stop(); result(); return; }
    go.textContent = 'Pause'; let last = performance.now(); const pace = longest / 9000;
    const tick = t => { step = Math.min(longest, step + Math.max(0, t - last) * pace); last = t; show(); if (step >= longest) { stop(); result(); } else raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
  }
  go.addEventListener('click', run); [...sel, shape].forEach(s => s.addEventListener('change', deal));
  bar.addEventListener('input', () => { cancelAnimationFrame(raf); raf = 0; step = +bar.value / 1000 * longest; show(); stop(); if (step >= longest) result(); });
  const ro = new ResizeObserver(() => side.forEach(paint)); ro.observe(two); deal();
  return () => { cancelAnimationFrame(raf); ro.disconnect(); root.replaceChildren(); };
}
