/* The players behind the blocks of a story: terminal, clip, before-and-after, enlarged picture, live demo, and the clip on a card.
   Everything can be paused, works with the keyboard, and stays still for people who asked for no motion. */
(() => {
const still = () => { if (matchMedia('(prefers-reduced-motion:reduce)').matches) return true; try { return localStorage.getItem('u42.motion') === 'off'; } catch (e) { return false; } };
const make = (tag, attrs = {}, ...kids) => { const e = document.createElement(tag); for (const [k, v] of Object.entries(attrs)) if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (v !== false && v != null) e.setAttribute(k, v === true ? '' : v); e.append(...kids); return e; };
const seen = (el, cb, threshold = .35) => { const io = new IntersectionObserver(es => cb(es.at(-1).isIntersecting), { threshold }); io.observe(el); return () => io.disconnect(); };
const clock = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const ends = new Map(), done = (el, fn) => ends.set(el, [...(ends.get(el) || []), fn]);   // what to stop when the reader goes to another page
const ICON = { play: 'M3 1.5v11l9-5.5z', pause: 'M2.5 1.5h3v11h-3zM8.5 1.5h3v11h-3z', full: 'M1 5V1h4M9 1h4v4M13 9v4H9M5 13H1V9' };
const icon = k => { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), p = document.createElementNS(s.namespaceURI, 'path'); s.setAttribute('viewBox', '0 0 14 14'); s.setAttribute('aria-hidden', 'true'); p.setAttribute('d', ICON[k]); if (k === 'full') { p.setAttribute('fill', 'none'); p.setAttribute('stroke', 'currentColor'); p.setAttribute('stroke-width', '1.6'); } else p.setAttribute('fill', 'currentColor'); s.append(p); return s; };
const label = (b, k, text) => b.replaceChildren(icon(k), text);

function clip(fig) {
  const v = fig.querySelector('video'), marks = [...fig.querySelectorAll('[data-at]')]; let chosen = false, mine = false;
  const play = make('button', { type: 'button', class: 'p-play' }), bar = make('input', { type: 'range', min: 0, max: 1000, value: 0, 'aria-label': 'Position in the clip' }), time = make('span', { class: 'p-time' }, '0:00');
  const full = make('button', { type: 'button', class: 'p-full', 'aria-label': 'Full screen' }, icon('full'));
  const show = () => label(play, v.paused ? 'play' : 'pause', v.paused ? 'Play' : 'Pause');
  const start = () => { v.play().catch(() => {}); };
  v.removeAttribute('controls'); v.after(make('div', { class: 'p-bar' }, play, bar, time, ...(v.requestFullscreen || v.webkitEnterFullscreen ? [full] : []))); show();
  play.addEventListener('click', () => { chosen = true; v.paused ? start() : v.pause(); }); v.addEventListener('click', () => play.click());
  full.addEventListener('click', () => v.requestFullscreen ? v.requestFullscreen() : v.webkitEnterFullscreen());
  bar.addEventListener('input', () => { chosen = true; if (v.duration) v.currentTime = bar.value / 1000 * v.duration; else { v.preload = 'auto'; v.load(); } });
  v.addEventListener('play', show); v.addEventListener('pause', show);
  v.addEventListener('timeupdate', () => { const t = v.currentTime; if (v.duration) bar.value = t / v.duration * 1000; bar.setAttribute('aria-valuetext', `${clock(t)} of ${clock(v.duration || 0)}`); time.textContent = `${clock(t)} / ${clock(v.duration || 0)}`; let now = null; for (const m of marks) if (+m.dataset.at <= t + .05) now = m; for (const m of marks) m === now ? m.setAttribute('aria-current', 'true') : m.removeAttribute('aria-current'); });
  for (const m of marks) m.addEventListener('click', () => { chosen = true; const go = () => { v.currentTime = +m.dataset.at + .01; if (!still()) start(); }; if (v.readyState) go(); else { v.addEventListener('loadedmetadata', go, { once: true }); v.preload = 'auto'; v.load(); } });
  done(fig, seen(fig, on => { if (on) { if (!chosen && !still() && v.paused) { mine = true; start(); } } else if (!v.paused) { v.pause(); if (mine) chosen = false; } }));
  done(fig, () => v.pause());
}

function terminal(fig) {
  const out = fig.querySelector('.t-out'), steps = [...fig.querySelectorAll('.t-step')].map(s => ({ el: s, cmd: s.querySelector('.t-cmd b'), text: s.querySelector('.t-cmd b').textContent, lines: [...s.querySelectorAll('.l')] }));
  let run = 0, on = false, started = false, at = 0;
  const play = make('button', { type: 'button', class: 'p-play' }), next = make('button', { type: 'button' }, 'Next command'), all = make('button', { type: 'button' }, 'Show all'), count = make('span', { class: 'p-time' });
  fig.append(make('div', { class: 'p-bar' }, play, next, all, count));
  const wait = (ms, id) => new Promise((ok, no) => setTimeout(() => id === run ? ok() : no(), ms));
  const show = () => { label(play, on ? 'pause' : 'play', on ? 'Pause' : at >= steps.length ? 'Play again' : 'Play'); count.textContent = at >= steps.length ? `${steps.length} commands` : `${at + 1} of ${steps.length}`; };
  const typed = (s, n) => { const rest = make('span', { class: 'off' }); s.cmd.replaceChildren(s.text.slice(0, n)); rest.textContent = s.text.slice(n); if (rest.textContent) s.cmd.append(rest); };
  const put = (s, whole) => { s.el.classList.toggle('off', !whole); typed(s, whole ? s.text.length : 0); for (const l of s.lines) l.classList.toggle('off', !whole); };
  const follow = el => { const bottom = el.offsetTop + el.offsetHeight + 18; if (bottom > out.scrollTop + out.clientHeight) out.scrollTop = bottom - out.clientHeight; };   // everything stays in the page for screen readers; it is only made visible bit by bit
  async function step(i, id) {
    const s = steps[i]; put(s, false); s.el.classList.remove('off'); follow(s.el.querySelector('.t-cmd')); const each = Math.min(42, 1100 / s.text.length);
    for (let n = 1; n <= s.text.length; n++) { typed(s, n); await wait(each, id); }
    await wait(260, id); const gap = Math.min(70, 1300 / Math.max(1, s.lines.length));
    for (const l of s.lines) { l.classList.remove('off'); follow(l); await wait(gap, id); }
  }
  async function go(one) {
    const id = ++run; on = true; if (at >= steps.length) at = 0; if (!at) { steps.forEach(s => put(s, false)); out.scrollTop = 0; } show();
    try { do { await step(at, id); at++; show(); if (at < steps.length && !one) await wait(900, id); } while (at < steps.length && !one); } catch (e) { return; }
    on = false; show();
  }
  const hold = () => { run++; on = false; if (at < steps.length) put(steps[at], true); if (at < steps.length) at++; show(); };
  const whole = () => { run++; on = false; at = steps.length; steps.forEach(s => put(s, true)); show(); };
  play.addEventListener('click', () => { started = true; on ? hold() : go(); });
  next.addEventListener('click', () => { started = true; if (on) return hold(); if (still()) { if (at >= steps.length) { at = 0; steps.forEach(s => put(s, false)); out.scrollTop = 0; } put(steps[at], true); follow(steps[at].el); at++; show(); } else go(true); });
  all.addEventListener('click', () => { started = true; whole(); });
  at = steps.length; show(); out.scrollTop = 0;
  done(fig, seen(fig, v => { if (v && !started && !still()) { started = true; at = 0; out.style.height = `${out.offsetHeight}px`; go(); } }, .5)); done(fig, () => { run++; });
}

function compare(fig) { const r = fig.querySelector('input'), box = fig.querySelector('.cmp-in'), put = () => box.style.setProperty('--x', r.value + '%'); r.addEventListener('input', put); put();
  const drag = e => { const b = box.getBoundingClientRect(); r.value = (e.clientX - b.left) / b.width * 100; put(); };
  box.addEventListener('pointerdown', e => { if (e.button) return; box.setPointerCapture(e.pointerId); drag(e); }); box.addEventListener('pointermove', e => { if (box.hasPointerCapture(e.pointerId)) drag(e); }); }

function zoom(b) { b.addEventListener('click', () => {
  const img = b.querySelector('img'), close = make('button', { type: 'button', class: 'btn lime', onclick: () => d.close() }, 'Close'), d = make('dialog', { class: 'big', 'aria-label': 'Enlarged picture' }, close, make('div', { class: 'big-in', tabindex: 0, role: 'group', 'aria-label': 'Picture' }, make('img', { src: b.dataset.zoom, alt: img.alt, width: img.getAttribute('width'), height: img.getAttribute('height') })));
  d.addEventListener('close', () => { d.remove(); b.focus(); }); d.addEventListener('click', e => { if (e.target === d || e.target.className === 'big-in') d.close(); }); document.body.append(d); d.showModal(); close.focus(); }); }

function demo(box) {
  const root = box.querySelector('.d-root'), kb = +box.dataset.kb, name = box.dataset.demo; let stop = null, gone = false, begun = false;
  const start = async byHand => {
    if (begun) return; begun = true; const wait = make('p', { class: 'd-off', role: 'status' }, 'Loading the demo…'); root.replaceChildren(wait);
    try {
      const base = `/assets/demos/${name}/`, m = await import(/* webpackIgnore: true */ base + 'index.js'); if (gone) return; const inner = make('div'); root.append(inner);
      const end = await m.default(inner, { base, still: still() }); if (gone) return typeof end === 'function' && end(); stop = end; wait.remove(); if (byHand) { inner.tabIndex = -1; inner.focus({ preventScroll: true }); }
    } catch (e) { console.error(`The demo ${name} did not start.`, e); begun = false; root.replaceChildren(make('p', { class: 'd-off', role: 'status' }, 'The demo did not start in this browser.'), make('button', { type: 'button', class: 'btn lime', onclick: () => start(true) }, 'Try again')); }
  };
  root.replaceChildren(make('button', { type: 'button', class: 'btn lime d-go', onclick: () => start(true) }, `Start the demo (${kb < 1000 ? `${kb} KB` : `${(kb / 1024).toFixed(1)} MB`})`));
  if (kb <= 400 && !navigator.connection?.saveData) done(box, seen(box, on => on && start(false), .15));
  done(box, () => { gone = true; if (typeof stop === 'function') stop(); });
}

const hover = matchMedia('(hover:hover) and (pointer:fine)').matches;
function card(c) {                                         // point at a card, or reach it with the keyboard, and its cover plays
  const host = c.closest('a') || c, cover = c; let v = null, t = 0;
  const on = () => { if (still()) return; clearTimeout(t); t = setTimeout(() => { if (!v) { v = make('video', { src: `/assets/clips/${c.dataset.clip}`, loop: true, playsinline: true, 'aria-hidden': 'true', tabindex: -1 }); v.muted = true; v.addEventListener('playing', () => v.classList.add('on')); cover.append(v); } v.play().catch(() => {}); }, 140); };
  const off = () => { clearTimeout(t); if (v) { v.pause(); v.classList.remove('on'); } };
  if (hover) { host.addEventListener('pointerenter', on); host.addEventListener('pointerleave', off); }
  host.addEventListener('focusin', on); host.addEventListener('focusout', off); done(c, off);
}
const KINDS = [['[data-player]', clip], ['[data-term]', terminal], ['[data-cmp]', compare], ['[data-zoom]', zoom], ['[data-demo]', demo], ['[data-clip]', card]];
window.u42blocks = root => { for (const [q, fn] of KINDS) for (const el of root.querySelectorAll(q)) if (!el.u42b) { el.u42b = true; try { fn(el); } catch (e) { console.error(e); } } };
window.u42leave = root => { for (const [el, list] of [...ends]) if (root.contains(el)) { list.forEach(f => f()); ends.delete(el); } };
window.u42blocks(document);
})();
