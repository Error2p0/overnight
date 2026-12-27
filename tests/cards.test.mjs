import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs'; import { execFileSync } from 'node:child_process';
const root = new URL('..', import.meta.url).pathname; const d = JSON.parse(fs.readFileSync(root + 'cards.json'));
test('printed cards match the simulated ones', () => {
  const j = JSON.parse(execFileSync(root + 'build/rules_test').toString().match(/^JSON (.*)$/m)[1]);
  assert.deepEqual(d.values, j.values);
  d.guests.forEach((g, i) => assert.deepEqual([g.nerve, g.value, g.fear, g.fam, g.value >= 4 ? 1 : 0], j.guests[i], g.name));
});
test('54 cards, unique names', () => { assert.equal(d.guests.length + d.scares.length * d.values.length, 54); assert.equal(new Set(d.guests.map(g => g.name)).size, 18); });
test('PDFs exist and have the right page count', () => { for (const [f, n] of [['karty.pdf', 8], ['pravidla.pdf', 2]]) { const out = execFileSync('pdfinfo', [root + 'pdf/' + f]).toString(); assert.equal(+out.match(/Pages:\s+(\d+)/)[1], n); assert.match(out, /A4/); } });
