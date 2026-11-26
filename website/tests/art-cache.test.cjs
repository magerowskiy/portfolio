const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ts = require('typescript');
function painter() {
  const source = fs.readFileSync(path.join(__dirname, '../components/GlassFolder.tsx'), 'utf8');
  const compiled = ts.transpileModule(source, {
    compilerOptions: { jsx: ts.JsxEmit.ReactJSX, module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  }).outputText;
  const context = { exports: {}, require, requestAnimationFrame: () => 1 };
  vm.runInNewContext(compiled + '\nexports.cacheTest = { paint, artCache, ART_CACHE_LIMIT };', context);
  return context.exports.cacheTest;
}
const recipe = { style: 'streak', colors: ['#000000', '#ffffff'] };
test('matching requests share one paint promise', () => {
  const { paint } = painter();
  assert.equal(paint(recipe, 1, 16, 16, 0), paint(recipe, 1, 16, 16, 0));
});
test('resizing cannot retain unlimited canvas entries; recently used art survives eviction', () => {
  const { paint, artCache, ART_CACHE_LIMIT } = painter();
  const first = paint(recipe, 0, 16, 16, 0);
  for (let seed = 1; seed < ART_CACHE_LIMIT; seed++) paint(recipe, seed, 16, 16, 0);
  assert.equal(paint(recipe, 0, 16, 16, 0), first);
  const oldest = paint(recipe, 1, 16, 16, 0);
  paint(recipe, 0, 16, 16, 0);
  for (let seed = ART_CACHE_LIMIT; seed < ART_CACHE_LIMIT * 3; seed++) {
    paint(recipe, seed, 16, 16, 0);
    paint(recipe, 0, 16, 16, 0);
    assert(artCache.size <= ART_CACHE_LIMIT);
  }
  assert.equal(paint(recipe, 0, 16, 16, 0), first);
  assert.notEqual(paint(recipe, 1, 16, 16, 0), oldest);
});
