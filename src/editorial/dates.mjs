// Dates in words. Written by hand because browsers and servers do not agree on "Sep" and "Sept".
const DAY = 864e5, WEEK = 7 * DAY, M = 'January February March April May June July August September October November December'.split(' '), D = 'Sunday Monday Tuesday Wednesday Thursday Friday Saturday'.split(' ');
export { DAY, WEEK };
export const iso = d => new Date(d).toISOString().slice(0, 10);
export const at = d => Date.parse(iso(d) + 'T00:00:00Z');
const parts = d => { const x = new Date(at(d)); return [x.getUTCDate(), x.getUTCMonth(), x.getUTCFullYear(), x.getUTCDay()]; };
export const day = d => { const [n, m, y] = parts(d); return `${n} ${M[m]} ${y}`; };                 // 30 December 2026
export const longDay = d => `${D[parts(d)[3]]} ${day(d)}`;                                            // Wednesday 30 December 2026
export const shortDay = d => { const [n, m, y] = parts(d); return `${n} ${M[m].slice(0, 3)} ${y}`; };   // 30 Dec 2026
export const monthOf = d => { const [, m, y] = parts(d); return `${M[m]} ${y}`; };                     // December 2026
export const dayAndMonth = d => { const [n, m] = parts(d); return [n, M[m].slice(0, 3)]; };
export const span = (a, b) => { const [n, m] = parts(a), [k, l] = parts(b); return m === l ? `${n} to ${k} ${M[l]}` : `${n} ${M[m]} to ${k} ${M[l]}`; };   // 28 December to 3 January
