// The real ft_malloc (C, compiled to WebAssembly without changes). This file only draws what is in its memory.
import create from './ftmalloc.js';
const CSS = `
.fmz{font-family:var(--display);color:var(--paper);display:grid;grid-template-columns:minmax(0,1fr);gap:20px}
.fmz button,.fmz input{font:inherit}
.fmz-row{display:flex;flex-wrap:wrap;gap:10px;align-items:end}
.fmz-field{display:grid;gap:4px;font-size:15px}
.fmz-field input{width:120px;min-height:44px;box-sizing:border-box;padding:0 12px;border:1px solid var(--lilac);border-radius:6px;background:transparent;color:var(--paper);font-family:var(--mono);font-size:18px}
.fmz-btn{min-height:44px;padding:0 16px;border:1px solid var(--lilac);border-radius:6px;background:transparent;color:var(--paper);font-size:16px;cursor:pointer}
.fmz-btn:hover{background:rgba(201,182,242,.16)}
.fmz-main{background:var(--lime);border-color:var(--lime);color:var(--ink);font-weight:650}
.fmz-main:hover{background:#e2fb74}
.fmz :focus-visible{outline:3px solid var(--lime);outline-offset:3px}
.fmz-main:focus-visible{outline-color:var(--paper)}
.fmz-say{margin:0;font-size:18px;line-height:1.45;min-height:3em;max-width:62ch}
.fmz-say b{color:var(--lime);font-weight:650}
.fmz-say.fmz-bad b{color:var(--coral)}
.fmz-sum{display:flex;flex-wrap:wrap;gap:6px 28px;margin:0;font-size:15px}
.fmz-sum div{display:flex;gap:8px;align-items:baseline}
.fmz-sum dt{color:var(--lilac)}.fmz-sum dd{margin:0;font-family:var(--mono);font-size:17px}
.fmz-shelves{display:grid;gap:18px}
.fmz-shelf h3{margin:0 0 6px;font-size:16px;font-weight:600;display:flex;flex-wrap:wrap;gap:2px 12px}
.fmz-shelf h3 span{color:var(--lilac);font-weight:400;font-size:15px}
.fmz-cells{display:grid;grid-template-columns:repeat(16,1fr);gap:5px}
.fmz-cell{height:44px;padding:0;border-radius:4px;border:1px solid rgba(201,182,242,.42);background:transparent;display:flex;overflow:hidden}
button.fmz-cell{cursor:pointer;border-color:var(--paper)}
button.fmz-cell:hover{border-color:var(--coral);box-shadow:0 0 0 2px var(--coral)}
.fmz-cell i{display:block;height:100%}
.fmz-h{background:var(--coral)}.fmz-u{background:var(--lime)}
.fmz-w{flex:1;background:repeating-linear-gradient(135deg,#713fce 0 4px,transparent 4px 8px)}
.fmz-key{display:flex;flex-wrap:wrap;gap:6px 20px;margin:0;padding:0;list-style:none;font-size:15px}
.fmz-key li{display:flex;align-items:center;gap:8px}
.fmz-key i{width:18px;height:18px;border-radius:3px;border:1px solid var(--lilac)}
.fmz pre{margin:0;padding:14px 16px;border:1px solid rgba(201,182,242,.42);border-radius:6px;font:15px/1.5 var(--mono);overflow:auto;max-height:260px}
.fmz-lab{margin:0 0 6px;font-size:15px;color:var(--lilac)}
.fmz-lab code{font-family:var(--mono);color:var(--paper);background:none;padding:0}
@media(max-width:860px){.fmz-cells{grid-template-columns:repeat(8,1fr)}}
@media(max-width:480px){span.fmz-cell{height:16px;align-self:end}.fmz-cells{grid-template-columns:repeat(4,1fr)}.fmz-row>.fmz-btn{flex:1 1 40%}.fmz-field{flex:1 1 100%}.fmz-field input{width:100%}}
`;
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const num = n => n.toLocaleString('en-GB'), hex = p => '0x' + p.toString(16);

export default async function mount(root, { base }) {
  let mod, live, out = [], err = [], dead = false;
  const start = async () => {
    dead = false; live = [];
    mod = await create({ locateFile: f => base + f, print: s => out.push(s), printErr: s => err.push(s) });
  };
  await start();

  const box = el('div', 'fmz'), style = el('style'); style.textContent = CSS;
  const row = el('form', 'fmz-row'), field = el('label', 'fmz-field', 'Bytes to ask for'), input = el('input');
  input.type = 'number'; input.min = 1; input.max = 60000; input.value = 100; input.inputMode = 'numeric'; field.append(input);
  const ask = el('button', 'fmz-btn fmz-main', 'Ask for memory'), many = el('button', 'fmz-btn', 'Ask 12 times, mixed'), all = el('button', 'fmz-btn', 'Give everything back'), twice = el('button', 'fmz-btn', 'Give one block back twice');
  ask.type = 'submit'; many.type = all.type = twice.type = 'button';
  row.append(field, ask, many, all, twice);
  const say = el('p', 'fmz-say'); say.setAttribute('aria-live', 'polite');
  const sum = el('dl', 'fmz-sum'), dd = ['You asked for', 'The blocks take', 'Reserved from the system'].map(t => { const d = el('div'), v = el('dd'); d.append(el('dt', '', t), v); sum.append(d); return v; });
  const key = el('ul', 'fmz-key'); [['fmz-h', 'hidden label, 16 bytes'], ['fmz-u', 'yours'], ['fmz-w', 'spare'], ['', 'free place']].forEach(([c, t]) => { const li = el('li'), i = el('i', c); li.append(i, t); key.append(li); });
  const shelves = el('div', 'fmz-shelves'), mapBox = el('div'), lab = el('p', 'fmz-lab'), pre = el('pre');
  lab.append('What the library prints when a program calls ', el('code', '', 'show_alloc_mem()')); pre.tabIndex = 0; pre.setAttribute('role', 'region'); pre.setAttribute('aria-label', 'Output of show_alloc_mem'); mapBox.append(lab, pre);
  box.append(row, say, sum, key, shelves, mapBox); root.append(style, box);

  const tell = (parts, bad) => { say.className = 'fmz-say' + (bad ? ' fmz-bad' : ''); say.replaceChildren(...parts.map((t, i) => i % 2 ? el('b', '', t) : t)); };
  const arenas = () => { const t = mod._g_table() >> 2, list = []; for (let i = 0; i < mod._g_arenas(); i++) list.push([mod.HEAPU32[t + 2 * i], mod.HEAPU32[t + 2 * i + 1]]); return list; };
  const blockOf = p => mod._g_binsize(mod.HEAPU8[p - 15]);

  function draw(focusOn) {
    out = []; mod._g_show(); pre.textContent = out.join('\n');
    let used = 0, took = 0, held = 0; const kinds = new Map();
    for (const [at, size] of arenas()) {
      held += size; const first = mod._g_binsize(mod.HEAPU8[at + 1]), k = kinds.get(first) || { size: first, places: [], n: 0 };
      for (let p = at, step; p < at + size; p += step) {
        step = mod._g_binsize(mod.HEAPU8[p + 1]); if (!step) break;
        const on = mod.HEAPU8[p] === 0xf7, bytes = mod.HEAPU32[(p + 4) >> 2];
        if (on) { used += bytes; took += step; k.n++; }
        k.places.push({ p: p + 16, step, on, bytes });
      }
      kinds.set(first, k);
    }
    dd[0].textContent = num(used) + ' bytes'; dd[1].textContent = num(took) + ' bytes'; dd[2].textContent = num(held) + ' bytes';
    shelves.replaceChildren(...[...kinds.values()].sort((a, b) => a.size - b.size).map(k => {
      const s = el('section', 'fmz-shelf'), h = el('h3', '', `Places of ${num(k.size)} bytes`), cells = el('div', 'fmz-cells');
      let show = 16; k.places.forEach((c, i) => { if (c.on) show = Math.max(show, Math.ceil((i + 1) / 16) * 16); }); show = Math.min(show, 64, k.places.length);
      h.append(el('span', '', `${k.n} used of ${num(k.places.length)}${show < k.places.length ? `, the first ${show} are shown` : ''}`));
      for (const c of k.places.slice(0, show)) {
        if (!c.on) { const f = el('span', 'fmz-cell'); f.setAttribute('aria-hidden', 'true'); cells.append(f); continue; }
        const b = el('button', 'fmz-cell'); b.type = 'button'; b.dataset.p = c.p; b.title = `${c.bytes} bytes at ${hex(c.p)}`; b.setAttribute('aria-label', `Give back ${c.bytes} bytes at ${hex(c.p)}`);
        const hd = el('i', 'fmz-h'), u = el('i', 'fmz-u'), w = el('i', 'fmz-w'); hd.style.width = Math.max(8, 1600 / c.step) + '%'; u.style.width = Math.max(4, c.bytes / c.step * 100) + '%'; b.append(hd, u, w); cells.append(b);
      }
      s.append(h, cells); return s;
    }));
    [many, all, twice, ask].forEach(b => { b.disabled = false; });
    if (focusOn) (shelves.querySelector('button.fmz-cell') || ask).focus();
  }
  const take = n => { const p = mod._g_malloc(n); if (p) live.push({ p, n }); return p; };

  row.addEventListener('submit', async e => {
    e.preventDefault(); if (dead) await start();
    const n = Math.min(60000, Math.max(1, Math.round(+input.value) || 1)); input.value = n;
    const before = mod._g_arenas(), p = take(n), b = blockOf(p), more = mod._g_arenas() - before;
    tell(['You asked for ' + num(n) + ` byte${n > 1 ? 's' : ''} and got a place of `, num(b), ` at ${hex(p)}.` + (more ? ` No free place had that size, so the library went to the system for more.` : ' It was already waiting, so the system was not asked.')]); draw();
  });
  many.addEventListener('click', async () => {
    if (dead) await start();
    const before = mod._g_arenas(); for (let i = 0; i < 12; i++) take([1 + Math.random() * 100, 100 + Math.random() * 400, 500 + Math.random() * 3000][i % 3] | 0);
    const more = mod._g_arenas() - before; tell(['Twelve requests, and ', more ? `${more} trip${more > 1 ? 's' : ''}` : 'no trip', ' to the system.']); draw();
  });
  all.addEventListener('click', async () => {
    if (dead) await start(); const n = live.length; while (live.length) mod._g_free(live.pop().p);
    tell(n ? ['', `${n} block${n > 1 ? 's' : ''} given back.`, ' The places stay reserved, ready for the next request.'] : ['Nothing to give back yet.']); draw();
  });
  shelves.addEventListener('click', e => {
    const b = e.target.closest('button.fmz-cell'); if (!b || dead) return;
    const p = +b.dataset.p, i = live.findIndex(x => x.p === p); if (i < 0) return; const [{ n }] = live.splice(i, 1); mod._g_free(p);
    tell([`You gave back ${num(n)} bytes at ${hex(p)}. `, 'The next request of that size', ' gets the same place.']); draw(true);
  });
  twice.addEventListener('click', async () => {
    if (dead) await start(); const p = take(100); err = []; mod._g_free(p); draw();
    try { mod._g_free(p); } catch { dead = true; }
    tell(['The second time, the library stopped the program: ', '"' + (err.find(l => /failed/.test(l)) || 'stopped').replace('malloc: ', '') + '".', ' Any button starts a fresh one.'], true);
  });
  [24, 100, 109].forEach(take);
  tell(['Three requests are already here: 24, 100 and 109 bytes. The last one needed ', 'a place of 256', ', because 109 bytes, a label of 16 and a guard of 4 make 129, one too many for 128. Press a filled place to give it back.']); draw();
  return () => { root.replaceChildren(); };
}
