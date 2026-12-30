/* The colour lens: a toned picture shows its real colours where you point, in blocks. And two small things for the story pages.
   Used by the front page and by the editorial. window.u42wire(element) sets up what is new inside an element. */
(() => {
const still = () => { if (matchMedia('(prefers-reduced-motion:reduce)').matches) return true; try { return localStorage.getItem('u42.motion') === 'off'; } catch (e) { return false; } };
const stop = () => document.documentElement.classList.contains('still') || still();
const hover = matchMedia('(hover:hover) and (pointer:fine)').matches;
const once = el => !el.u42 && (el.u42 = true);
const wire = root => {
for (const el of root.querySelectorAll('.lens[data-lens]')) if (once(el)) {
  const img = el.querySelector('img'), cv = el.querySelector('canvas'), g = cv.getContext('2d'), host = el.closest('a,button') || el, real = new Image();
  let want = false, on = false, lit = new Map(), size = 24, last = null, all = false, loop = 0;
  const need = () => { if (!want) { want = true; real.src = el.dataset.lens; } };
  const fit = () => { const d = Math.min(devicePixelRatio || 1, 2), w = el.clientWidth, h = el.clientHeight; if (cv.width !== Math.round(w * d) || cv.height !== Math.round(h * d)) { cv.width = Math.round(w * d); cv.height = Math.round(h * d); } size = Math.max(16, Math.round(w / 44)); return [d, w, h]; };
  function paint(now) {                                   // every lit block copies its own piece of the real photo
    loop = 0; const [d, w, h] = fit(); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); if (!real.naturalWidth) { if (on || all) loop = requestAnimationFrame(paint); return; }
    const W = real.naturalWidth, H = real.naturalHeight, k = Math.max(w / W, h / H), ox = (W - w / k) / 2, oy = (H - h / k) / 2; g.imageSmoothingQuality = 'high';
    if (all) { g.drawImage(real, ox, oy, w / k, h / k, 0, 0, w, h); return; }
    for (const [key, end] of lit) {
      const left = end - now; if (left <= 0) { lit.delete(key); continue; }
      const x = key % 1000, y = Math.floor(key / 1000), s = left > 160 ? size : left > 80 ? Math.round(size * .66) : Math.round(size * .33), X = x * size + (size - s) / 2, Y = y * size + (size - s) / 2;
      g.drawImage(real, ox + X / k, oy + Y / k, s / k, s / k, X, Y, s, s);
    }
    if (lit.size || on) loop = requestAnimationFrame(paint);
  }
  const go = () => { if (!loop) loop = requestAnimationFrame(paint); };
  const light = (cx, cy, r, time) => { for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) { const q = Math.hypot(x, y) / r; if (q > 1 || Math.random() < (q - .55) * 1.4 || cx + x < 0 || cy + y < 0) continue; const key = (cy + y) * 1000 + cx + x; lit.set(key, Math.max(lit.get(key) || 0, time + 650 + Math.random() * 700 - q * 250)); } };
  const show = v => { all = v; need(); if (v) lit.clear(); go(); };
  real.addEventListener('load', go);
  if (hover) {
    const enter = () => { need(); if (stop()) show(true); else { on = true; go(); } };
    host.addEventListener('pointerenter', enter);
    host.addEventListener('pointermove', e => { if (!on && !all) enter(); if (stop()) return;   // the pointer can already be here when the page opens
      const r = el.getBoundingClientRect(), now = performance.now(), x = Math.floor((e.clientX - r.left) / size), y = Math.floor((e.clientY - r.top) / size), a = last || [x, y], n = Math.max(1, Math.ceil(Math.hypot(x - a[0], y - a[1]) / 2)); for (let i = 1; i <= n; i++) light(Math.round(a[0] + (x - a[0]) * i / n), Math.round(a[1] + (y - a[1]) * i / n), 5, now); last = [x, y]; go(); });
    host.addEventListener('pointerleave', () => { on = false; last = null; if (all) show(false); });
  }
  host.addEventListener('focus', () => { if (host.matches(':focus-visible')) show(true); });
  host.addEventListener('blur', () => { if (all) show(false); });
  if (!hover && 'IntersectionObserver' in window) {       // on a touch screen the colours sweep across once, when the picture is in the middle
    new IntersectionObserver((es, io) => { if (!es.some(e => e.isIntersecting) || stop()) return; io.disconnect(); need(); const start = () => { fit(); const c = Math.ceil(el.clientWidth / size), r = Math.ceil(el.clientHeight / size), t = performance.now() + 250; for (let y = 0; y < r; y++) for (let x = 0; x < c; x++) setTimeout(() => { lit.set(y * 1000 + x, performance.now() + 520 + Math.random() * 300); go(); }, 250 + (x + y * .5) * 38 + Math.random() * 90); }; if (real.complete && real.naturalWidth) start(); else real.addEventListener('load', start, { once: true }); }, { threshold: .7 }).observe(el);
  }
}
for (const b of root.querySelectorAll('[data-roll]')) if (once(b)) {  // the number counts its way back when you point at it
  const a = b.closest('a'), text = b.textContent; let id = 0; if (!a || !hover) continue;
  a.addEventListener('pointerenter', () => { if (stop()) return; clearInterval(id); let n = 0; id = setInterval(() => { n++; b.textContent = [...text].map((c, i) => /\d/.test(c) && n < 5 + i * 3 ? Math.floor(Math.random() * 10) : c).join(''); if (n > 5 + text.length * 3) { clearInterval(id); b.textContent = text; } }, 45); });
}
if (document.getElementById('__docusaurus')) {              // the front page has its own switch and its own copy buttons
  document.documentElement.classList.toggle('still', still());
  for (const b of root.querySelectorAll('[data-copy]')) if (once(b)) b.addEventListener('click', async () => { const was = b.innerHTML; let ok = true; try { await navigator.clipboard.writeText(b.previousElementSibling.textContent); } catch (e) { ok = false; } b.textContent = ok ? 'Copied' : 'Select the text and copy it'; setTimeout(() => { b.innerHTML = was; }, 1800); });
}
};
window.u42wire = wire; wire(document);
})();
