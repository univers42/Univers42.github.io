// The colours of a terminal, as HTML. Every colour is lightened until it can be read on the dark panel (4.5 to 1).
import { esc } from './render.mjs';

const INK = [28, 10, 38], PAPER = [251, 243, 228], hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const BASE = ['#6b5a75', '#ff7a5f', '#a5dc52', '#f0c94a', '#93a7ff', '#d79bf0', '#6fd6d0', '#e6dccd', '#a596ad', '#ff9a84', '#d2f24b', '#ffe07a', '#b9c6ff', '#e7bdf8', '#a0ebe6', '#fbf3e4'].map(hex);
const from256 = n => n < 16 ? BASE[n] : n > 231 ? Array(3).fill(8 + (n - 232) * 10) : [Math.floor((n - 16) / 36), Math.floor((n - 16) / 6) % 6, (n - 16) % 6].map(v => v ? 55 + v * 40 : 0);
const lum = c => { const [r, g, b] = c.map(v => (v /= 255) <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * r + .7152 * g + .0722 * b; };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };
function readable(c, bg) {
  const to = lum(bg) > .2 ? INK : PAPER; for (let t = 0; t <= 1; t += .1) { const m = c.map((v, i) => Math.round(v + (to[i] - v) * t)); if (ratio(m, bg) >= 4.6) return m; }
  return to;
}
const css = c => '#' + c.map(v => Math.max(0, Math.min(255, v)).toString(16).padStart(2, '0')).join('');

export function ansiLines(text) {                              // one string of HTML for every line
  let fg = null, bg = null, bold = false, under = false, flip = false; const lines = [''];
  const put = s => {
    if (!s) return; let f = fg, b = bg; if (flip) [f, b] = [b || INK, f || PAPER];
    const style = [(f || b) && `color:${css(readable(f || PAPER, b || INK))}`, b && `background:${css(b)}`, bold && 'font-weight:500', under && 'text-decoration:underline'].filter(Boolean).join(';');
    s.split('\n').forEach((part, i) => { if (i) lines.push(''); if (part) lines[lines.length - 1] += style ? `<span style="${style}">${esc(part)}</span>` : esc(part); });
  };
  const clean = text.replace(/\x1b\][^\x07\x1b]*(\x07|\x1b\\)/g, '').replace(/\x1b[()][A-Z0-9]|\x1b[=>78]/g, '').replace(/.\x08/g, ''); let at = 0;
  for (const m of clean.matchAll(/\x1b\[([\d;:?]*)([A-Za-z])/g)) {
    put(clean.slice(at, m.index).replace(/[\x00-\x08\x0b-\x1f\x7f]/g, '')); at = m.index + m[0].length; if (m[2] !== 'm') continue;
    const c = (m[1] || '0').split(/[;:]/).map(Number);
    for (let i = 0; i < c.length; i++) {
      const n = c[i];
      if (!n) { fg = bg = null; bold = under = flip = false; } else if (n === 1) bold = true; else if (n === 22) bold = false; else if (n === 4) under = true; else if (n === 24) under = false; else if (n === 7) flip = true; else if (n === 27) flip = false;
      else if (n === 39) fg = null; else if (n === 49) bg = null; else if (n >= 30 && n < 38) fg = BASE[n - 30]; else if (n >= 90 && n < 98) fg = BASE[n - 82]; else if (n >= 40 && n < 48) bg = BASE[n - 40]; else if (n >= 100 && n < 108) bg = BASE[n - 92];
      else if (n === 38 || n === 48) { let v = null; if (c[i + 1] === 5) { v = from256(c[i + 2]); i += 2; } else if (c[i + 1] === 2) { v = c.slice(i + 2, i + 5); i += 4; } if (n === 38) fg = v; else bg = v; }
    }
  }
  put(clean.slice(at).replace(/[\x00-\x08\x0b-\x1f\x7f]/g, '')); return lines;
}
