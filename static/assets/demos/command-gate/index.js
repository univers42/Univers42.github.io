import { decide } from './gate.js';
const CSS = `
.gate42{font-family:var(--display);color:var(--paper);display:grid;gap:18px}
.gate42-label{display:block;font-size:17px;margin-bottom:8px}
.gate42-line{display:flex;align-items:center;gap:12px;background:#0d0413;border:2px solid var(--lilac);border-radius:6px;padding:0 14px}
.gate42-line:focus-within{outline:3px solid var(--lime);outline-offset:3px}
.gate42-line span{font:500 20px var(--mono);color:var(--lime)}
.gate42-in{flex:1;min-width:0;min-height:56px;border:0;background:transparent;color:var(--paper);font:500 clamp(16px,2.2vw,20px) var(--mono);outline:0}
.gate42-try{display:flex;flex-wrap:wrap;gap:8px}
.gate42-chip{min-height:44px;padding:8px 12px;border:1.5px solid var(--lilac);border-radius:6px;background:transparent;color:var(--paper);font:500 15px var(--mono);cursor:pointer;max-width:100%;overflow-wrap:anywhere;text-align:left}
.gate42-chip:hover{background:var(--lilac);color:var(--ink)}
.gate42-chip:focus-visible{outline:3px solid var(--lime);outline-offset:3px}
.gate42-out{border-radius:6px;padding:20px 22px;background:var(--paper);color:var(--ink);min-height:190px}
.gate42-out[data-is=deny]{background:var(--coral)}
.gate42-out[data-is=ask]{background:var(--lilac)}
.gate42-out[data-is=none]{background:var(--lime)}
.gate42-big{font-size:clamp(28px,5vw,52px);line-height:1;font-weight:800;margin:0 0 12px;letter-spacing:-.02em}
.gate42-text{margin:0;font-size:17px;line-height:1.45;max-width:62ch}
.gate42-rule{margin:14px 0 0;font:500 15px/1.4 var(--mono);overflow-wrap:anywhere}
`;
const TRY = ['ls -la', 'rm -rf /', 'rm -rf ./node_modules', 'git push origin main', 'git push --force origin main', 'DELETE FROM users', 'DELETE FROM users WHERE id = 7', 'terraform destroy', 'apt-get update', 'rm -rf "$HOME"', "eval \"$(cat plan.txt)\""];
const SAY = { deny: 'Refused.', ask: 'Ask a person.', none: 'Goes through.', empty: 'Nothing to check.' };

export default async function mount(root, { base }) {
  const rules = await (await fetch(base + 'rules.json')).json(), el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; };
  const box = el('div', 'gate42'), css = el('style'); css.textContent = CSS;
  const field = el('div'), label = el('label', 'gate42-label', 'The assistant wants to run'), line = el('div', 'gate42-line'), dollar = el('span', '', '$'), input = el('input', 'gate42-in'); dollar.setAttribute('aria-hidden', 'true');
  input.id = 'gate42-in'; label.htmlFor = input.id; input.type = 'text'; input.spellcheck = false; input.autocapitalize = 'off'; input.autocomplete = 'off'; input.value = 'rm -rf /'; line.append(dollar, input); field.append(label, line);
  const chips = el('div', 'gate42-try'); chips.setAttribute('role', 'group'); chips.setAttribute('aria-label', 'Commands to try');
  const out = el('div', 'gate42-out'), big = el('p', 'gate42-big'), text = el('p', 'gate42-text'), rule = el('p', 'gate42-rule'); out.setAttribute('aria-live', 'polite'); out.append(big, text, rule);
  const show = () => { const v = input.value, r = decide(rules, v), blank = !v.trim(); out.dataset.is = blank ? '' : r.decision; big.textContent = blank ? SAY.empty : SAY[r.decision]; text.textContent = blank ? 'Type a command, or pick one above.' : r.text || 'No rule matches, so the hook says nothing and the assistant carries on with its usual permissions.'; rule.textContent = r.pattern ? `The rule that matched: ${r.pattern}` : ''; };
  for (const c of TRY) { const b = el('button', 'gate42-chip', c); b.type = 'button'; b.onclick = () => { input.value = c; show(); }; chips.append(b); }
  input.addEventListener('input', show); box.append(css, field, chips, out); root.append(box); show();
  return () => box.remove();
}
