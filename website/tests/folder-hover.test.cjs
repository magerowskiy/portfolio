const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

test('folder hover area extends below the card without overlapping following content', () => {
  const css = fs.readFileSync(path.join(__dirname, '../app/globals.css'), 'utf8');
  const rule = css.match(/\.project-folder\s*\{([^}]*)\}/)?.[1];
  assert.ok(rule, 'project folder rule exists');

  const padding = Number(rule.match(/padding-bottom:\s*([\d.]+)px/)?.[1] ?? 0);
  const margin = Number(rule.match(/margin-bottom:\s*(-?[\d.]+)px/)?.[1] ?? 0);

  assert.ok(padding >= 48, 'hover target includes a stable area below the folder');
  assert.ok(margin >= 0, 'extended hover target does not overlap following content');
});
