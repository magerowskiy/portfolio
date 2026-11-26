const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ts = require('typescript');
const context = { exports: {} };
vm.runInNewContext(ts.transpileModule(fs.readFileSync(path.join(__dirname, '../lib/stack-gestures.ts'), 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS },
}).outputText, context);
const { swingAngles, crossesCard } = context.exports;

test('pulls follow direction and resist extreme distances', () => {
  assert.equal(swingAngles(0, 0).angle, 0);
  assert(swingAngles(50, 20).angle > 0);
  assert(swingAngles(-50, -20).angle < 0);
  assert(Math.abs(swingAngles(100000, 100000).angle) <= 14);
  assert(Math.abs(swingAngles(100000, 100000).tilt) <= 6);
  assert(Math.abs(swingAngles(40, 0).angle + swingAngles(-40, 0).angle) < 1e-9);
});

test('a fast sweep hits every crossed card between pointer events', () => {
  const cards = Array.from({ length: 6 }, (_, i) => ({ left: i * 120, right: i * 120 + 100, top: 50, bottom: 350 }));
  assert.equal(cards.filter(rect => crossesCard({ x: -20, y: 150 }, { x: 850, y: 150 }, rect)).length, 6);
  assert.equal(cards.filter(rect => crossesCard({ x: -20, y: 20 }, { x: 850, y: 20 }, rect)).length, 0);
});

test('segment testing excludes diagonal near misses and includes a stationary touch', () => {
  const rect = { left: 10, right: 20, top: 10, bottom: 20 };
  assert.equal(crossesCard({ x: 0, y: 12 }, { x: 12, y: 0 }, rect), false);
  assert.equal(crossesCard({ x: 15, y: 15 }, { x: 15, y: 15 }, rect), true);
  assert.equal(crossesCard({ x: 5, y: 15 }, { x: 5, y: 15 }, rect), false);
  assert.equal(crossesCard({ x: 40, y: 15 }, { x: 0, y: 15 }, rect), true);
});


test('small pointer movements stay gentle without an angle jump', () => {
  assert(Math.abs(swingAngles(6, 0).angle) < 0.4);
  for (let dx = -300; dx < 300; dx++) {
    assert(Math.abs(swingAngles(dx + 1, 0).angle - swingAngles(dx, 0).angle) < 0.065);
  }
});
