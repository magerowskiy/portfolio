const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ts = require('typescript');

const source = fs.readFileSync(path.join(__dirname, '../lib/problem-crowd.ts'), 'utf8');
const compiled = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText;
const context = { exports: {} };
vm.runInNewContext(compiled, context);
const { createCrowd, advancePerson, findThinker } = context.exports;

test('crowd starts distributed with both walking directions', () => {
  const crowd = createCrowd(32);
  assert.equal(crowd.length, 32);
  assert.equal(crowd.filter((person) => person.direction === 1).length, 16);
  assert(new Set(crowd.map((person) => person.x)).size > 24);
  assert(crowd.every((person) => person.depth >= 0 && person.depth <= 1));
});

test('motion depends on elapsed time rather than frame count', () => {
  const a = createCrowd(1)[0];
  const b = createCrowd(1)[0];
  for (let frame = 0; frame < 60; frame++) advancePerson(a, 1000, 1 / 60, frame / 60);
  for (let frame = 0; frame < 30; frame++) advancePerson(b, 1000, 1 / 30, frame / 30);
  assert(Math.abs(a.x - b.x) < 1e-9);
  assert(a.x > -0.1);
});

test('people reenter from the opposite side in either direction', () => {
  const [right, left] = createCrowd(2);
  right.x = 1.31;
  left.x = -0.31;
  advancePerson(right, 1000, 0.01, 0);
  advancePerson(left, 1000, 0.01, 0);
  assert.equal(right.x, -0.3);
  assert.equal(left.x, 1.3);
});

test('thinking slows a walker smoothly and walking resumes afterward', () => {
  const person = createCrowd(1)[0];
  person.thinkingUntil = 5;
  for (let frame = 0; frame < 60; frame++) advancePerson(person, 1000, 1 / 60, 1);
  assert(person.pace > 0.25 && person.pace < 0.3);
  for (let frame = 0; frame < 60; frame++) advancePerson(person, 1000, 1 / 60, 6);
  assert(person.pace > 0.99);
  const x = person.x;
  advancePerson(person, 0, 1, 6);
  assert.equal(person.x, x);
});


test('thoughts appear one at a time and the next one belongs to another person', () => {
  const crowd = createCrowd(4);
  crowd.forEach((person) => { person.x = 0.5; person.depth = 0.5; });
  const first = findThinker(crowd, 480, 0, 0);
  assert.equal(first, 0);
  crowd[first].thinkingUntil = 3.8;
  assert.equal(findThinker(crowd, 480, 2, first + 1), -1);
  const next = findThinker(crowd, 480, 4.6, first + 1);
  assert.equal(next, 1);
});

test('thoughts avoid people leaving the visible area', () => {
  const crowd = createCrowd(3);
  crowd.forEach((person) => { person.depth = 0.5; });
  crowd[0].x = 0.02;
  crowd[1].x = 0.98;
  crowd[2].x = 0.5;
  assert.equal(findThinker(crowd, 480, 0, 0), 2);
  assert.equal(findThinker(crowd, 0, 0, 0), -1);
});


test('thoughts keep transferring through a moving crowd at mobile and desktop widths', () => {
  for (const width of [320, 488, 1024]) {
    const crowd = createCrowd(width < 380 ? 32 : 42);
    let nextThought = 0.8;
    let selection = 0;
    let thoughts = 0;
    const speakers = new Set();
    for (let frame = 0; frame < 60 * 60; frame++) {
      const now = frame / 60;
      crowd.forEach((person) => advancePerson(person, width, 1 / 60, now));
      if (now < nextThought) continue;
      const index = findThinker(crowd, width, now, selection);
      if (index < 0) { nextThought = now + 0.25; continue; }
      crowd[index].thinkingUntil = now + 3.8;
      selection = index + 1;
      nextThought = now + 4.6;
      speakers.add(index);
      thoughts++;
      assert.equal(crowd.filter((person) => person.thinkingUntil > now).length, 1);
    }
    assert(thoughts >= 10, `Thoughts stalled at width ${width}`);
    assert(speakers.size >= 5, `Too few people thinking at width ${width}`);
  }
});
