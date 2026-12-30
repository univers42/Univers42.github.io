// The kinds of projects, for the wheel and the filters. Run with: npm test
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { OLD, SKILLS, SPOKEN, skillsOf } from '../../src/editorial/skills.mjs';

const read = async p => JSON.parse(await readFile(new URL('../../' + p, import.meta.url), 'utf8')), ids = new Set(SKILLS.map(s => s.id));
test('data/skills.json only uses kinds that exist, and every kind has projects', async () => {
  const { _, ...of } = await read('data/skills.json'), used = new Set();
  for (const [name, list] of Object.entries(of)) for (const id of list.split(' ')) { assert.ok(ids.has(id), `${name}: there is no kind called "${id}"`); used.add(id); }
  assert.deepEqual([...ids].filter(id => !used.has(id)), []);
  for (const id of [...Object.values(OLD), ...Object.values(SPOKEN)]) assert.ok(ids.has(id), id);
});
test('a new project is sorted by its topic, else by its language, and always somewhere', () => {
  assert.deepEqual(skillsOf({ topics: ['u42-web'], language: 'C' }), ['web']);
  assert.deepEqual(skillsOf({ topics: ['u42-systems'] }), ['kernel']);
  assert.deepEqual(skillsOf({ topics: [], language: 'C' }), ['imperative']);
  assert.deepEqual(skillsOf({ topics: ['u42-nothing'] }), ['dev']); assert.deepEqual(skillsOf({ topics: ['u42-constructor'], language: 'constructor' }), ['dev']);
  assert.deepEqual(skillsOf({ topics: ['u42-web'] }, 'ai data'), ['ai', 'data']);
});
