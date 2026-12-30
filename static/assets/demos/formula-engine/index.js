// The answers come from the engine itself, compiled to WebAssembly: see worker.js.
const ROWS = [
  ['Songs for a cold oven', 40, 8, 250, '2027-01-08'], ['Tram depot trio', 90, 9, 700, '2027-01-14'], ['Strings before breakfast', 35, 6, 320, '2027-01-16'],
  ['Brass on the beach', 120, 5, 540, '2027-01-23'], ['School yard big band', 140, 4, 620, '2027-01-30'],
];
const HEAD = ['Concert', 'Seats', 'Ticket', 'Fee', 'Date'];
const TRY = [
  ['Money left', 'Seats * Ticket - Fee'],
  ['A verdict', 'if(Seats * Ticket >= Fee, "Pays for itself", "Needs help")'],
  ['A label', 'upper(Concert) + ", " + formatDate(Date, "DD/MM")'],
  ['A mistake', 'round(Seats * Ticket / Fee, 2'],
  ['A runaway', 'sum(map([1,2,3,4,5,6,7,8,9,10], a => sum(map([1,2,3,4,5,6,7,8,9,10], b => sum(map([1,2,3,4,5,6,7,8,9,10], c => sum(map([1,2,3,4,5,6,7,8,9,10], d => sum(map([1,2,3,4,5,6,7,8,9,10], e => sum(map([1,2,3,4,5,6,7,8,9,10], f => a*b*c*d*e*f))))))))))))'],
];
const CSS = `
.fe42{color:var(--paper);font-family:var(--mono);font-size:15px;line-height:1.5}
.fe42 label{display:block;font-weight:700;margin:0 0 8px}
.fe42 textarea{box-sizing:border-box;width:100%;min-height:92px;resize:vertical;padding:12px 14px;border:2px solid var(--lilac);border-radius:12px;background:transparent;color:var(--paper);font:inherit;font-size:16px}
.fe42 textarea:focus-visible,.fe42 button:focus-visible,.fe42-scroll:focus-visible{outline:3px solid var(--lime);outline-offset:2px}
.fe42-try{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0 18px}
.fe42-try button{min-height:44px;padding:8px 16px;border:2px solid var(--lilac);border-radius:999px;background:transparent;color:var(--paper);font:inherit;cursor:pointer}
.fe42-try button:hover{background:var(--lilac);color:var(--ink)}
.fe42-say{min-height:78px;margin:0 0 14px;padding:12px 14px;border-radius:12px;background:rgba(201,182,242,.14);overflow-wrap:anywhere}
.fe42-say p{margin:0}
.fe42-say pre{margin:6px 0 0;white-space:pre-wrap;overflow-wrap:anywhere;font:inherit}
.fe42-say mark{background:var(--coral);color:var(--ink);padding:0 3px;border-radius:3px}
.fe42-scroll{overflow-x:auto;border-radius:12px}
.fe42 table{width:100%;border-collapse:collapse;display:table;margin:0}
.fe42 th,.fe42 td{padding:9px 12px;border:0;border-bottom:1px solid rgba(201,182,242,.35);text-align:left;background:transparent;color:var(--paper);white-space:nowrap}
.fe42 th{font-weight:700;color:var(--lilac)}
.fe42 .fe42-a{color:var(--lime);font-weight:700;white-space:normal;min-width:150px}
.fe42 .fe42-a.fe42-no{color:var(--coral)}
@media (max-width:620px){.fe42 .fe42-w{display:none}.fe42 th,.fe42 td{padding:9px 5px}.fe42 td{white-space:normal}.fe42 .fe42-a{min-width:0}}
`;
const wrap = v => typeof v === 'number' ? { type: 'number', value: v } : /^\d{4}-/.test(v) ? { type: 'date', value: Date.parse(v) } : { type: 'text', value: v };
const show = v => !v || v.type === 'empty' ? '(empty)' : v.type === 'date' ? new Date(v.value).toISOString().slice(0, 10) : v.type === 'array' ? '[' + v.value.map(show).join(', ') + ']' : v.type === 'dateRange' ? show({ type: 'date', value: v.value.start }) + ' to ' + show({ type: 'date', value: v.value.end }) : v.value === null ? '(not a number)' : typeof v.value === 'number' ? String(+v.value.toFixed(10)) : String(v.value);

export default async function mount(root, { base }) {
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text !== undefined) n.textContent = text; return n; };
  const box = el('div', 'fe42'), style = el('style'), label = el('label', '', 'Formula'), input = el('textarea'), tries = el('div', 'fe42-try'), say = el('div', 'fe42-say'), scroll = el('div', 'fe42-scroll'), table = el('table');
  style.textContent = CSS; input.id = 'fe42-input'; label.htmlFor = input.id; input.maxLength = 600; input.spellcheck = false; input.autocapitalize = 'off'; input.setAttribute('autocomplete', 'off');
  say.setAttribute('aria-live', 'polite'); scroll.tabIndex = 0; scroll.setAttribute('role', 'region'); scroll.setAttribute('aria-label', 'Five concerts and the answer for each');
  const hr = el('tr'); HEAD.forEach((h, i) => { const th = el('th', i > 3 || i === 3 ? 'fe42-w' : '', h); th.scope = 'col'; hr.append(th); }); const ha = el('th', '', 'Answer'); ha.scope = 'col'; hr.append(ha);
  const thead = el('thead'), tbody = el('tbody'); thead.append(hr); const cells = [];
  for (const r of ROWS) { const tr = el('tr'); r.forEach((v, i) => tr.append(el('td', i >= 3 ? 'fe42-w' : '', String(v)))); const a = el('td', 'fe42-a', ''); cells.push(a); tr.append(a); tbody.append(tr); }
  table.append(thead, tbody); scroll.append(table);
  for (const [name, f] of TRY) { const b = el('button', '', name); b.type = 'button'; b.onclick = () => { input.value = f; run(); }; tries.append(b); }
  box.append(style, label, input, tries, say, scroll); root.append(box);

  const rows = ROWS.map(r => JSON.stringify(Object.fromEntries(HEAD.map((h, i) => [h, wrap(r[i])]))));
  let worker, id = 0, late, wait; const lines = (...n) => { say.replaceChildren(...n); };
  const blank = t => cells.forEach(c => { c.textContent = t; c.classList.toggle('fe42-no', false); });
  const start = () => { worker = new Worker(base + 'worker.js', { type: 'module' }); worker.onmessage = ({ data }) => { if (data.id !== id) return; clearTimeout(late); answer(data); }; worker.onerror = () => { clearTimeout(late); lines(el('p', '', 'The engine could not start in this browser.')); }; };
  function answer({ mistake, answers, ms, reads, broken }) {
    if (broken) { blank(''); lines(el('p', '', 'This formula broke the engine itself. It has been started again.')); worker.terminate(); start(); return; }
    if (mistake) {
      const bytes = new TextEncoder().encode(input.value), cut = (a, b) => new TextDecoder().decode(bytes.slice(a, b)), pre = el('pre');
      pre.append(cut(0, mistake.start), el('mark', '', cut(mistake.start, mistake.end) || 'it ends here'), cut(mistake.end)); blank('');
      lines(el('p', '', mistake.message.replace(/^\[\d+\.\.\d+\] /, '') + '.'), pre); return;
    }
    const stop = answers.find(a => a.error_code === 'budget_exceeded');
    cells.forEach((c, i) => { const a = answers[i]; c.textContent = !a ? 'skipped' : a.ok ? show(a.value) : stop ? 'stopped' : a.error; c.classList.toggle('fe42-no', !a || !a.ok); });
    if (stop) return lines(el('p', '', `${stop.error}. The engine gave up on the first row after ${Math.round(ms)} ms, and this page is still alive.`));
    const bad = answers.find(a => !a.ok); if (bad) return lines(el('p', '', bad.error + '.'));
    lines(el('p', '', `Five answers in ${ms < 0.1 ? 'under 0.1' : ms.toFixed(1)} ms. ${reads.length ? 'This formula reads: ' + reads.join(', ') + '.' : 'This formula reads no column.'}`));
  }
  function run() {
    clearTimeout(wait); clearTimeout(late); const formula = input.value; id++; if (!formula.trim()) { blank(''); lines(el('p', '', 'Type a formula, or choose one above.')); return; }
    worker.postMessage({ id, formula, rows }); late = setTimeout(() => { worker.terminate(); start(); blank(''); lines(el('p', '', 'No answer after five seconds, so this page stopped the engine and started it again.')); }, 5000);
  }
  input.addEventListener('input', () => { clearTimeout(wait); wait = setTimeout(run, 180); });
  start(); input.value = TRY[0][1]; run();
  return () => { clearTimeout(wait); clearTimeout(late); worker.terminate(); box.remove(); };
}
