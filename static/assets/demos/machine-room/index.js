// The machine room of Univers42/Inception, running from its own source (room.js).
// The six containers are not here. This file plays their part: it answers what the API would answer.
const CSS = `
.mroom{font-family:var(--display);color:var(--paper);display:grid;gap:16px}
.mroom-screen{background:#000;border-radius:6px;padding:10px;position:relative;overflow:hidden}
.mroom-screen canvas{position:relative}
.mroom-wrap{flex:none;width:max(130%,660px);height:0}
.mroom canvas{display:block;width:100%!important;height:auto!important}
.mroom canvas[hidden]{display:none}
.mroom-keys{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,132px),1fr));gap:10px}
.mroom-key{font:500 15px/1.25 var(--display);min-height:52px;padding:10px 14px;border-radius:6px;border:2px solid var(--lilac);background:transparent;color:var(--paper);cursor:pointer;text-align:left}
.mroom-key:hover{background:var(--lilac);color:var(--ink)}
.mroom-key:focus-visible{outline:3px solid var(--lime);outline-offset:3px}
.mroom-key[aria-pressed=true]{background:var(--coral);border-color:var(--coral);color:var(--ink)}
.mroom-said{margin:0;font-size:17px;line-height:1.45;min-height:3em;border-left:4px solid var(--lime);padding-left:14px}
`;
const MOVES = [
  ['visitor', 'A visitor knocks', 'A request crosses the floor from nginx to the API. Redis already knows the answer, so the red imp taps its cabinet.'],
  ['crowd', 'Send a crowd', 'About 1,600 requests in four seconds. When a wire is that busy, one dot stands for several requests: read the last column of the panel on the wall.'],
  ['miss', 'Empty the cache', 'Redis has nothing to say, so the pink daemon walks to MariaDB and carries the rows back in a crate. It makes this trip at most once in 20 seconds.'],
  ['slow', 'Ask something slow', 'MariaDB needs more than a tenth of a second. The sea lion ducks under a puff of smoke.'],
  ['note', 'Sign the guestbook', 'The cyan daemon walks to the corkboard and pins your note. The board holds six.'],
  ['parcel', 'Send a parcel', 'It drops onto the cable, waits 30 seconds, then travels for two and a half minutes.'],
  ['flood', 'Ask too often', 'The API answers 429, which means “slow down”, and its daemon crosses its arms.'],
];
const CAB = ['nginx', 'wordpress', 'mariadb', 'redis', 'web', 'api'];

export default async function mount(root, { base, still }) {
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
  const box = el('div', 'mroom'), css = el('style'); css.textContent = CSS;
  const screen = el('div', 'mroom-screen'), wrap = el('div', 'mroom-wrap'), canvas = el('canvas');
  canvas.width = 320; canvas.height = 160; canvas.hidden = true; canvas.setAttribute('role', 'img'); canvas.setAttribute('aria-label', 'The machine room'); screen.append(canvas, wrap);
  const keys = el('div', 'mroom-keys'), said = el('p', 'mroom-said', 'A quiet room. Press a button, or wait: after 20 quiet seconds somebody takes a break.'); said.setAttribute('aria-live', 'polite');
  box.append(css, screen, said, keys); root.append(box);

  // What the API would know
  const born = Date.now(), c = { http_requests: 1204, http_errors: 0, cache_hit: 867, cache_miss: 37, db_query: 41, db_slow: 0, flight_created: 0, guestbook_post: 0, rate_limited: 0, minute_ticks: 0 };
  let plugged = true, notes = 1, id = 11, gone = false, lastMinute = Math.floor(born / 6e4);
  const flights = [parcel('api', 'nginx', 70), parcel('wordpress', 'redis', 12)];
  function parcel(origin, destination, ago = 0) { const n = ++id; return { id: n, callsign: 'PKT-' + String(n).padStart(4, '0'), origin, destination, payload_kb: 4, note: null, born: Date.now() - ago * 1000 }; }
  const seen = f => { const s = (Date.now() - f.born) / 1000; return { ...f, status: s < 30 ? 'boarding' : s < 180 ? 'en-route' : 'landed', created_at: new Date(f.born).toISOString() }; };
  const events = {}, add = (w, code, n = 1, spread = 0) => { for (let i = 0; i < n; i++) (events[w] ??= []).push([performance.now() + Math.random() * spread, code]); };
  const lat = { 'nginx>api': 1.4, 'api>redis': .2, 'api>mariadb': 1.1 };
  const ask = (n, spread, kind) => { c.http_requests += n; add('nginx>api', 0, n, spread); add('api>redis', kind, n, spread); };

  const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { 'content-type': 'application/json' } });
  async function answer(url, o = {}) {
    if (!plugged) return json({ error: { code: 'down', message: 'nobody home' } }, 503);
    if (o.method === 'HEAD') return new Response(null, { status: 200 });
    if (!url.endsWith('/healthz')) { c.http_requests++; add('nginx>api', 0); add('api>redis', 1); }
    const now = Date.now(), min = Math.floor(now / 6e4); if (min > lastMinute) { c.minute_ticks += min - lastMinute; lastMinute = min; }
    const list = flights.map(seen), many = s => list.filter(f => f.status === s).length;
    if (url.endsWith('/stats')) return json({ ts: new Date(now).toISOString(), source: 'redis', counters: { ...c }, gauges: { inflight: 1, uptime_s: 3720 + (now - born) / 1000 | 0, started_at: new Date(born).toISOString(), rss_mb: 60, heap_mb: 14, redis_connected: true, db_pool: { size: 1, idle: 1, queued: 0, limit: 5 } }, flights: { boarding: many('boarding'), 'en-route': many('en-route'), landed: many('landed'), diverted: 0 }, guestbook_entries: notes, next_minute_tick_s: 60 - Math.floor(now / 1000) % 60 });
    if (url.endsWith('/flights')) return json({ flights: list.reverse() });
    return json({ ok: true, draining: false, uptime_s: 1, mariadb: { ok: true, latency_ms: 1 }, redis: { ok: true, latency_ms: 1 } });
  }
  class Stream extends EventTarget {
    constructor() { super(); this.readyState = 0; later(() => { if (!plugged) { this.readyState = 2; this.dispatchEvent(new Event('error')); return; } this.readyState = 1; this.dispatchEvent(new Event('open')); this.beat = every(() => this.frame(), 200); }, 60); this.from = performance.now(); }
    frame() {
      if (!plugged) { this.close(); this.dispatchEvent(new Event('error')); return; }
      const to = performance.now(), links = {};
      for (const [w, all] of Object.entries(events)) {
        const due = all.filter(e => e[0] <= to); events[w] = all.filter(e => e[0] > to); if (!due.length) continue;
        const k = {}; for (const [, o] of due) { const name = ['ok', 'hit', 'miss', 'slow', 'err'][o]; k[name] = (k[name] ?? 0) + 1; }
        links[w] = { n: due.length, k, dt: Math.round(to - this.from), p50: due.some(e => e[1] === 3) ? 412 : lat[w] * (1 + due.length / 90), ...(due.length <= 48 && { e: due.map(([t, o]) => Math.max(0, Math.round(t - this.from)) * 8 + o) }) };
      }
      this.from = to; const e = new Event('traffic'); e.data = JSON.stringify({ t: Date.now(), links }); this.dispatchEvent(e);
    }
    close() { this.readyState = 2; clearInterval(this.beat); }
  }
  Stream.CLOSED = 2;

  // Everything the room starts is noted, so that it can be stopped.
  const timers = new Set(), frames = new Set(), watchers = [], ears = [];
  const later = (f, ms) => { if (gone) return 0; const t = setTimeout(f, ms); timers.add(t); return t; }, every = (f, ms) => { if (gone) return 0; const t = setInterval(f, ms); timers.add(t); return t; };
  const watch = K => class extends K { constructor(f) { super(f); watchers.push(this); } };
  const here = { 'room-canvas': canvas, 'room-wrap': wrap };
  const listen = (n, f) => { document.addEventListener(n, f); ears.push([n, f]); };
  globalThis.__room = { els: here, byId: n => here[n] ?? null, fetch: answer, EventSource: Stream, setTimeout: later, setInterval: every, raf: f => { if (gone) return 0; const r = requestAnimationFrame(t => { frames.delete(r); f(t); }); frames.add(r); return r; }, IO: watch(IntersectionObserver), RO: watch(ResizeObserver), listen };
  const room = await import(`${new URL(base, location.href)}room.js?n=${Date.now()}`);

  const say = t => { said.textContent = t; }, act = {
    visitor() { ask(1, 10, 1); c.cache_hit++; },
    crowd() { ask(1600, 4000, 1); c.cache_hit += 1600; },
    miss() { ask(1, 10, 2); c.cache_miss++; c.db_query++; add('api>mariadb', 0); },
    slow() { ask(1, 10, 1); c.db_query++; c.db_slow++; add('api>mariadb', 3); },
    note() { ask(1, 10, 0); c.guestbook_post++; notes++; add('api>mariadb', 0); c.db_query++; },
    parcel(from = CAB[Math.random() * 6 | 0]) { const to = CAB.filter(x => x !== from)[Math.random() * 5 | 0]; flights.push(parcel(from, to)); if (flights.length > 12) flights.shift(); c.flight_created++; ask(1, 10, 0); add('api>mariadb', 0); return [from, to]; },
    flood() { ask(20, 500, 0); add('nginx>api', 4, 20, 500); c.rate_limited += 20; },
  };
  for (const [k, label, what] of MOVES) { const b = el('button', 'mroom-key', label); b.type = 'button'; b.onclick = () => { if (!plugged) return say('Nothing happens. The API is unplugged.'); const r = act[k](); say(r ? `A parcel leaves ${r[0]} for ${r[1]}. ${what}` : what); later(() => room.refresh(), k === 'crowd' ? 1500 : 0); }; keys.append(b); }
  const plug = el('button', 'mroom-key', 'Unplug the API'); plug.type = 'button'; plug.setAttribute('aria-pressed', 'false');
  plug.onclick = () => { plugged = !plugged; plug.setAttribute('aria-pressed', String(!plugged)); say(plugged ? 'The API is back. Lights on, everybody up.' : 'The API stopped answering. The lights go out and everyone sits down.'); room.refresh(); }; keys.append(plug);
  listen('lab:palette', e => { const from = CAB.find(x => String(e.detail).includes(x)); if (!from || !plugged) return; const r = act.parcel(from); say(`A parcel leaves ${r[0]} for ${r[1]}.`); room.refresh(); });
  if (still) say('This room is still because your device asks for less motion. The numbers and the lamps change when you press a button.');
  return () => { gone = true; plugged = false; for (const t of timers) { clearTimeout(t); clearInterval(t); } for (const r of frames) cancelAnimationFrame(r); for (const w of watchers) w.disconnect(); for (const [n, f] of ears) document.removeEventListener(n, f); box.remove(); };
}
