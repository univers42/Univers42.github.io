// The calendar of the magazine. Run with: npm test
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { load } from 'js-yaml';
import { issues, logbook, latest, personOf, coverPage } from '../../src/editorial/magazine.mjs';
import { span } from '../../src/editorial/dates.mjs';

const st = (n, date, more) => ({ url: `/stories/${n}/`, title: n, summary: '', label: n, minutes: 1, tone: 'violet', date: Date.parse(date), ...more });
const plan = { first: '2026-12-28', issues: [{ title: 'One', why: 'w', important: 'a', with: ['b', 'c', 'd'] }, { title: 'Two', important: 'e', with: ['f'] }] };
const all = ['a', 'b', 'c', 'd', 'e', 'f'].map(n => st(n, '2026-12-28'));

test('an issue starts on Monday and lasts until Sunday', () => {
  assert.equal(issues(plan, all, '2027-01-03').length, 1);
  const two = issues(plan, all, '2027-01-04'); assert.equal(two.length, 2); assert.equal(two[1].list[0].title, 'e'); assert.equal(two[1].from, '2027-01-04');
  assert.equal(span('2026-12-28', '2027-01-03'), '28 December to 3 January'); assert.equal(span('2027-01-04', '2027-01-10'), '4 to 10 January');
  assert.equal(issues(plan, all, '2026-12-20').length, 1);
});
test('after the programme, new stories come first and nothing is ever empty', () => {
  const more = [...all, st('new', '2027-01-12')], r = issues(plan, more, '2027-03-01'); assert.equal(r[2].list[0].title, 'new'); assert.match(r[2].title, /New/);
  assert.ok(r.every(i => i.list.length)); assert.match(r.at(-1).title, /again/);
  assert.notEqual(r[4].list[0].title, r[5].list[0].title);
});
test('an important story opens the magazine, and then steps back', () => {
  const news = [...all, st('news', '2027-01-06', { important: 'It is out', until: '2027-01-12' })], on = d => issues(plan, news, d).at(-1);
  assert.equal(on('2027-01-05').list[0].title, 'e'); assert.equal(on('2027-01-07').list[0].title, 'news'); assert.equal(on('2027-01-07').reason, 'It is out'); assert.equal(on('2027-01-12').list[0].title, 'news'); assert.notEqual(on('2027-01-14').list[0].title, 'news');
});
test('a mistake in the programme stops the build and says where', () => {
  assert.throws(() => issues({ first: '2026-12-28', issues: [{ title: 'x', important: 'nope' }] }, all, '2026-12-30'), /issue 1.*nope/);
  assert.throws(() => issues({ first: '2026-12-29' }, all, '2026-12-30'), /Monday/);
});
test('the logbook is in order, never in the future, and escapes what it prints', () => {
  const projects = [{ name: 'p', url: '/projects/p/', about: '<b>', created: '2026-01-01T10:00:00Z' }], log = logbook({ projects, people: [{ login: 'x', id: 1, since: '2026-02-02', repos: { p: ['b', '2026-02-02'] } }], releases: [{ project: 'p', version: '1.1', date: '2026-03-03' }, { project: 'p', version: '1.0', date: '2026-03-01' }], stories: all, events: [{ date: '2030-01-01', title: 'later' }], today: '2026-12-30' });
  assert.deepEqual(log.map(e => e.kind), ['Story', 'Release', 'People', 'Project']); assert.match(log[1].text, /2 versions/); assert.equal(latest(log, 2).length, 2);
  const html = coverPage({ issue: issues(plan, all, '2026-12-30')[0], today: '2026-12-30', log, people: [], media: { logos: [] } }); assert.ok(!html.includes('<b><')); assert.match(html, /Wednesday 30 December 2026/);
});
test('a person is described by public work only', () => {
  const p = personOf({ login: 'Someone', id: 5, since: '2026-02-02', repos: { p: ['br', '2026-02-02'], gone: ['b', ''] } }, [{ name: 'p', url: '/projects/p/', language: 'C', genreLabel: 'Systems' }], [st('a', '2026-12-28', { project: 'p' })]);
  assert.deepEqual(p.work[0].did, ['Built', 'Reviewed']); assert.equal(p.work.length, 1); assert.deepEqual(p.languages, ['C']); assert.equal(p.stories.length, 1); assert.equal(p.url, '/people/someone/');
});
test('the real programme names real stories, each once', async () => {
  const real = load(await readFile(new URL('../../data/magazine.yml', import.meta.url), 'utf8')), names = (await readdir(new URL('../../stories/', import.meta.url))).filter(n => /\.mdx?$/.test(n)).map(n => n.replace(/\.mdx?$/, '')), list = real.issues.flatMap(i => [i.important, ...i.with]);
  for (const n of list) assert.ok(names.includes(n), n); assert.equal(new Set(list).size, list.length); assert.ok(real.issues.every(i => i.why.length < 240));
  console.log('not in the programme:', names.filter(n => !list.includes(n)).join(', ') || 'none');
});
