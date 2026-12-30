// The scoring code of Univers42/jobRadar42 (internal/domain/normalize and internal/domain/matching), compiled from Go to WebAssembly and compressed as radar.bin.
// go.js is the loader that comes with Go (BSD licence). The job ads are invented for this page.
const ADS = {
  'A good match': ['Junior Backend Engineer', 'Lyon, France', 'Hybrid, full-time. Required: Go, SQL and Docker. Nice to have: Kubernetes. At least 1 year of experience. You speak French and English.'],
  'Two years short': ['Backend Engineer', 'Remote, France', 'Remote. Required: Go, SQL and Kubernetes. At least 3 years of experience. English is required.'],
  'Too senior': ['Senior Backend Engineer', 'Lyon, France', 'Hybrid. Required: Go, SQL, Docker. At least 6 years of experience.'],
  'Too far': ['Junior Backend Engineer', 'Berlin, Germany', 'On-site in Berlin. Required: Go, Java. German is required.'],
  'In French': ['Développeur backend junior', 'Lyon, France', 'Télétravail partiel. Compétences requises : Go, SQL, Docker. 1 an d\'expérience minimum. Anglais requis.'],
};
const CSS = `
.jr42{font-family:var(--display);color:var(--paper);display:grid;gap:20px}
.jr42-row{display:flex;flex-wrap:wrap;gap:8px}
.jr42 button{min-height:44px;padding:8px 14px;border:1.5px solid var(--lilac);border-radius:6px;background:transparent;color:var(--paper);font:600 16px var(--display);cursor:pointer}
.jr42 button[aria-pressed=true]{background:var(--lilac);color:var(--ink)}
.jr42 :is(button,input,textarea):focus-visible{outline:3px solid var(--lime);outline-offset:3px}
.jr42-cols{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:24px}
.jr42-col{display:grid;gap:14px;align-content:start}
.jr42 h3{margin:0;font-size:20px;color:var(--paper)}
.jr42 label{display:grid;gap:6px;font-size:16px}
.jr42 :is(input[type=text],textarea){width:100%;box-sizing:border-box;border:1.5px solid var(--lilac);border-radius:6px;background:#0d0413;color:var(--paper);font:500 16px/1.45 var(--mono);padding:10px 12px}
.jr42 textarea{min-height:170px;resize:vertical}
.jr42 input[type=range]{width:100%;height:44px;margin:0;accent-color:var(--lime);cursor:pointer}
.jr42-out{border-radius:6px;padding:22px;background:var(--paper);color:var(--ink);display:grid;gap:14px}
.jr42-out[data-is=yes]{background:var(--lime)}.jr42-out[data-is=no]{background:var(--coral)}
.jr42-big{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 20px;margin:0;font-weight:800;letter-spacing:-.02em;line-height:1}
.jr42-big b{font-size:clamp(52px,8vw,88px);font-variant-numeric:tabular-nums}.jr42-big span{font-size:clamp(22px,3vw,32px)}
.jr42-why{margin:0;padding:0;list-style:none;display:grid;gap:6px;font-size:16px;line-height:1.35}
.jr42-why li{display:grid;grid-template-columns:110px minmax(0,1fr);gap:12px;margin:0;border-top:1.5px solid #1a082633;padding-top:6px}
.jr42-why b{font-weight:700}
@media (max-width:480px){.jr42-why li{grid-template-columns:1fr;gap:0}}
`;
const WORD = { category: 'Job title', seniority: 'Level', employment_type: 'Contract', geography: 'Place', skills: 'Skills', experience: 'Experience', languages: 'Languages' };
async function load(base) {
  if (globalThis.jobRadar) return;
  const at = f => new URL(base + f, location.href).href; await import(at('go.js'));
  const go = new globalThis.Go(), code = await new Response((await fetch(at('radar.bin'))).body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  const { instance } = await WebAssembly.instantiate(code, go.importObject); go.run(instance);
}
export default async function mount(root, { base }) {
  await load(base);
  const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; }, list = s => s.split(',').map(x => x.trim()).filter(Boolean);
  const box = el('div', 'jr42'), css = el('style'); css.textContent = CSS;
  const field = (name, tag, value) => { const l = el('label', '', name), i = el(tag); if (tag === 'input') i.type = 'text'; i.value = value; i.spellcheck = false; i.addEventListener('input', () => { pick(''); show(); }); l.append(i); return [l, i]; };
  const ads = el('div', 'jr42-row'); ads.setAttribute('role', 'group'); ads.setAttribute('aria-label', 'Invented job ads');
  const keys = Object.entries(ADS).map(([name, ad]) => { const b = el('button', '', name); b.type = 'button'; b.onclick = () => { [title.value, place.value, text.value] = ad; pick(name); show(); }; ads.append(b); return b; });
  const pick = n => { for (const b of keys) b.setAttribute('aria-pressed', String(b.textContent === n)); };
  const cols = el('div', 'jr42-cols'), left = el('div', 'jr42-col'), right = el('div', 'jr42-col');
  const [tl, title] = field('Title', 'input', ''), [pl, place] = field('Place', 'input', ''), [xl, text] = field('Text', 'textarea', ''); left.append(el('h3', '', 'The job ad'), tl, pl, xl);
  const me = (name, value) => { const [l, i] = field(name, 'input', value); i.oninput = null; return [l, i]; };
  const [sl, skills] = me('Skills', 'Go, SQL, Docker'), [ll, langs] = me('Languages', 'French, English'), [wl, where] = me('City', 'Lyon');
  const yl = el('label'), yt = el('span'), years = el('input'); years.type = 'range'; years.min = 0; years.max = 10; years.value = 1; yl.append(yt, years); years.addEventListener('input', () => show());
  const levels = el('div', 'jr42-row'); levels.setAttribute('role', 'group'); levels.setAttribute('aria-label', 'Levels you accept');
  const lv = ['junior', 'mid', 'senior'].map(n => { const b = el('button', '', n); b.type = 'button'; b.setAttribute('aria-pressed', String(n === 'junior')); b.onclick = () => { b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true')); show(); }; levels.append(b); return b; });
  right.append(el('h3', '', 'What you told the radar'), sl, ll, wl, yl, levels); cols.append(left, right);
  const out = el('div', 'jr42-out'), big = el('p', 'jr42-big'), score = el('b'), verdict = el('span'), why = el('ul', 'jr42-why'); big.append(score, verdict); big.setAttribute('role', 'status'); out.append(big, why);
  function show() {
    yt.textContent = `Years of experience: ${years.value}`;
    const raw = globalThis.jobRadar(JSON.stringify({ Title: title.value, Place: place.value, Text: text.value, Years: +years.value, Levels: lv.filter(b => b.getAttribute('aria-pressed') === 'true').map(b => b.textContent), Skills: list(skills.value), Languages: list(langs.value), Places: list(where.value), Countries: ['France'], Titles: ['Backend Engineer', 'Développeur backend'], Policies: ['remote', 'hybrid'], Relocates: false }));
    let r; try { r = JSON.parse(raw); } catch { score.textContent = ''; verdict.textContent = raw; return; }
    out.dataset.is = r.Rejected ? 'no' : r.Notify ? 'yes' : 'quiet'; score.textContent = `${r.Score}/100`;
    verdict.textContent = r.Rejected ? `Rejected: ${r.RejectedBy.map(d => WORD[d].toLowerCase()).join(', ')}.` : r.Notify ? 'It sends you a message.' : 'Below 60. It stays quiet.';
    why.replaceChildren(...r.Dimensions.map(d => { const li = el('li'), t = el('span'); li.append(el('b', '', WORD[d.Dimension]), t); t.textContent = d.Reason; return li; }));
  }
  box.append(css, ads, cols, out); root.append(box); keys[0].click();
  return () => box.remove();
}
