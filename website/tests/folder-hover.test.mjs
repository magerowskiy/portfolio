import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const source = fs.readFileSync(path.join(__dirname, '../components/GlassFolder.tsx'), 'utf8');
const css = source.match(/const GF_CSS = `([\s\S]*?)`\s*$/)[1];
const rules = Array.from(css.matchAll(/([^{}]+)\{([^{}]*)\}/g));

test('hover lifts only the visual sheet inside a fixed pointer target', () => {
  const hover = rules.filter(([, selector]) => selector.includes(':hover') && selector.includes('.gf-sheet'));
  assert.equal(hover.length, 1);
  const [, selector, declarations] = hover[0];
  assert(selector.includes('.gf-sheet-slot:not([data-extracted]):hover .gf-sheet'));
  assert(declarations.includes('translateY(-18px)'));
  assert(!/\.gf-sheet:hover/.test(css));
  const slot = rules.find(([, name]) => name.trim() === '.gf-sheet-slot')[2];
  assert(slot.includes('height: 184px'));
  assert(slot.includes('pointer-events: auto'));
});

test('full extraction is controlled by click state, never by hover', () => {
  const extraction = rules.filter(([, , declarations]) => declarations.includes('translate(0, -270px)'));
  assert.equal(extraction.length, 1);
  assert.equal(extraction[0][1].trim(), '.gf-sheet-slot[data-extracted="true"]');
});

test('folder hover area extends below the card without overlapping following content', () => {
  const css = fs.readFileSync(path.join(__dirname, '../app/globals.css'), 'utf8');
  const rule = css.match(/\.project-folder\s*\{([^}]*)\}/)?.[1];
  assert.ok(rule, 'project folder rule exists');

  const padding = Number(rule.match(/padding-bottom:\s*([\d.]+)px/)?.[1] ?? 0);
  const margin = Number(rule.match(/margin-bottom:\s*(-?[\d.]+)px/)?.[1] ?? 0);

  assert.ok(padding >= 48, 'hover target includes a stable area below the folder');
  assert.ok(margin >= 0, 'extended hover target does not overlap following content');
});
