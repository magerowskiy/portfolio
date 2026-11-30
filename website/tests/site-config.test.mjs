import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import ts from 'typescript';
import { fileURLToPath } from 'node:url';
const __dirname = path.dirname(fileURLToPath(import.meta.url));
function config(mode, extraEnv = {}) {
  const context = { exports: {}, process: { env: { NODE_ENV: mode, ...extraEnv } } };
  const source = fs.readFileSync(path.join(__dirname, '../next.config.ts'), 'utf8');
  vm.runInNewContext(ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText, context);
  return context.exports.default;
}
function headers(config) {
  return Object.fromEntries(config.headers()[0].headers.map(({ key, value }) => [key, value]));
}
test('production policy blocks embedding, plugins, external connections and eval', () => {
  const site = config('production');
  const result = headers(site);
  assert.equal(site.poweredByHeader, false);
  assert.equal(result['X-Content-Type-Options'], 'nosniff');
  assert.equal(result['X-Frame-Options'], 'DENY');
  assert(result['Content-Security-Policy'].includes("frame-ancestors 'none'"));
  assert(result['Content-Security-Policy'].includes("object-src 'none'"));
  assert(result['Content-Security-Policy'].includes("connect-src 'self';"));
  assert(!result['Content-Security-Policy'].includes('unsafe-eval'));
  assert(result['Strict-Transport-Security'].includes('31536000'));
});
test('development permits HMR without HTTPS upgrades or long asset caching', () => {
  const site = config('development');
  const result = headers(site);
  assert(result['Content-Security-Policy'].includes('unsafe-eval'));
  assert(result['Content-Security-Policy'].includes('ws: wss:'));
  assert(!result['Content-Security-Policy'].includes('upgrade-insecure-requests'));
  assert(!result['Strict-Transport-Security']);
  assert.equal(site.headers().length, 1);
});
test('only public artwork gets an explicit browser cache; HTML and hashed assets stay managed by Next', () => {
  const rules = config('production').headers().slice(1);
  assert.deepEqual(Array.from(rules, rule => rule.source), ['/people/:path*', '/folder-art/:path*']);
  for (const rule of rules) {
    const cache = rule.headers.find(header => header.key === 'Cache-Control').value;
    assert(cache.includes('max-age=3600'));
    assert(!cache.includes('immutable'));
  }
});
test('GitHub Pages uses a static export at the repository path without server headers', () => {
  const site = config('production', {
    GITHUB_PAGES: 'true',
    NEXT_PUBLIC_BASE_PATH: '/portfolio',
  });
  assert.equal(site.output, 'export');
  assert.equal(site.basePath, '/portfolio');
  assert.equal(site.cacheComponents, false);
  assert.equal(site.partialPrefetching, false);
  assert.equal(site.headers, undefined);
});

test('GitHub Pages default path matches the lowercase public URL', () => {
  const site = config('production', { GITHUB_PAGES: 'true' });
  assert.equal(site.basePath, '/portfolio');
});
