import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve, dirname } from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const __dirname = dirname(fileURLToPath(import.meta.url));
function check(t, prefix, exists = true) {
  const directory = mkdtempSync(join(tmpdir(), 'portfolio-export-'));
  t.after(() => rmSync(directory, { recursive: true, force: true }));
  mkdirSync(join(directory, '_next/static'), { recursive: true });
  if (exists) writeFileSync(join(directory, '_next/static/site.css'), '.grid{display:grid}');
  writeFileSync(join(directory, 'index.html'), `<link rel="stylesheet" href="${prefix}/_next/static/site.css">`);
  return spawnSync(process.execPath, [resolve(__dirname, '../scripts/check-export.mjs'), directory, '/portfolio'], { encoding: 'utf8' });
}
test('export validation accepts the exact public path and existing stylesheet', t => {
  assert.equal(check(t, '/portfolio').status, 0);
});
test('export validation rejects wrong-case paths before deployment', t => {
  const result = check(t, '/Portfolio');
  assert.equal(result.status, 1);
  assert(result.stderr.includes('Wrong base path'));
});
test('export validation rejects missing CSS even when the prefix is correct', t => {
  const result = check(t, '/portfolio', false);
  assert.equal(result.status, 1);
  assert(result.stderr.includes('Missing exported asset'));
});
