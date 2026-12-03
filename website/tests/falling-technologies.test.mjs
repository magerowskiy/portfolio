import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import vm from 'node:vm';
import ts from 'typescript';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

const require = createRequire(import.meta.url);
const source = readFileSync(new URL('../components/FallingTechnologies.tsx', import.meta.url), 'utf8');
const compiled = ts.transpileModule(source, {
  compilerOptions: { jsx: ts.JsxEmit.ReactJSX, module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText;
const context = { exports: {}, require };
vm.runInNewContext(compiled, context);
const { FallingTechnologies, MEDNOW_TECHNOLOGIES } = context.exports;

test('the entire technology list is readable before physics or browser JavaScript starts', () => {
  const html = renderToStaticMarkup(createElement(FallingTechnologies, { locale: 'ua' }));
  assert.equal((html.match(/role="listitem"/g) ?? []).length, MEDNOW_TECHNOLOGIES.length);
  assert.equal(new Set(MEDNOW_TECHNOLOGIES).size, MEDNOW_TECHNOLOGIES.length);
  for (const label of ['Flutter', 'Provider', 'Cloud Functions', 'LiqPay', 'Checkbox', 'APNs JWT', '@firebase/rules-unit-testing', 'GitHub Actions']) {
    assert.ok(html.includes(label), `${label} remains in the full stack`);
  }
  assert.ok(!html.includes('visibility:hidden'));
  assert.ok(!html.includes('data-physics'));
});

test('the list has a localized name without a hint or replay button', () => {
  for (const [locale, list] of [
    ['ua', 'Повний перелік технологій MedNow'],
    ['en', 'Full MedNow technology stack'],
  ]) {
    const html = renderToStaticMarkup(createElement(FallingTechnologies, { locale, active: false }));
    assert.ok(!html.includes('<button'));
    assert.ok(!html.includes('Спробуйте перетягнути'));
    assert.ok(html.includes(`aria-label="${list}"`));
  }
});

test('physics starts after the card opens without an intersection callback', async () => {
  let effect;
  const frames = new Map();
  let frameId = 0;
  const elements = Array.from({ length: 3 }, () => ({
    offsetWidth: 100, offsetHeight: 34,
    style: { removeProperty(name) { delete this[name]; } },
  }));
  const listeners = new Map();
  const zone = {
    clientWidth: 800, dataset: {},
    style: { removeProperty(name) { delete this[name]; } },
    querySelectorAll: () => elements,
    addEventListener(name, callback) { listeners.set(name, callback); }, removeEventListener() {},
  };
  const realReact = require('react');
  const runtime = {
    exports: {},
    require: name => name === 'react' ? {
      ...realReact,
      useRef: () => ({ current: zone }),
      useEffect: callback => { effect = callback; },
    } : require(name),
    window: { matchMedia: () => ({ matches: false, addEventListener() {}, removeEventListener() {} }) },
    ResizeObserver: class { observe() {} disconnect() {} },
    requestAnimationFrame: callback => { frames.set(++frameId, callback); return frameId; },
    cancelAnimationFrame: id => frames.delete(id),
  };
  vm.runInNewContext(compiled, runtime);
  let settled = 0;
  runtime.exports.FallingTechnologies({ locale: 'ua', active: true, onSettled: () => settled++ });
  const cleanup = effect();
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(zone.dataset.physics, 'true');
  assert.equal(zone.style.height, '187px');
  listeners.get('pointerdown')({ pointerType: 'touch', preventDefault() { assert.fail('touch swipes must remain available for native scrolling'); } });
  assert.equal(settled, 0, 'opening the card does not report the tiles as settled');
  const before = elements[0].style.transform;
  for (let i = 0; i < 30; i++) {
    const pending = [...frames.values()];
    frames.clear();
    pending.forEach(callback => callback(i * 16.67 + 1));
  }
  assert.notEqual(elements[0].style.transform, before);
  for (let i = 30; i < 1500 && frames.size; i++) {
    const pending = [...frames.values()];
    frames.clear();
    pending.forEach(callback => callback(i * 16.67 + 1));
  }
  assert.equal(settled, 1, 'reports completion once after every tile has settled');
  cleanup();
  assert.equal(frames.size, 0);
  assert.equal(zone.dataset.physics, undefined);
});

test('mobile opening view crops the top of the pile without blocking vertical touch scrolling', () => {
  const css = readFileSync(new URL('../app/globals.css', import.meta.url), 'utf8');
  const mobile = css.match(/@media \(max-width: 640px\) \{\s*\/\* Keep the bottom[\s\S]*?\n\}/)?.[0];
  assert.ok(mobile);
  assert.ok(mobile.includes('height: min(420px, 58dvh)'));
  assert.ok(mobile.includes('overflow: hidden'));
  assert.ok(mobile.includes('position: absolute; bottom: 0'));
  assert.ok(css.includes('touch-action: pan-y pinch-zoom'));
});

test('other projects render only their own technologies with a matching accessible name', () => {
  const html = renderToStaticMarkup(createElement(FallingTechnologies, {
    locale: 'ua', active: false, projectTitle: 'Shelter', technologies: ['Flutter', 'Dart', 'Firebase'],
  }));
  assert.equal((html.match(/role="listitem"/g) ?? []).length, 3);
  assert.ok(html.includes('Повний перелік технологій Shelter'));
  assert.ok(!html.includes('LiqPay'));
});
