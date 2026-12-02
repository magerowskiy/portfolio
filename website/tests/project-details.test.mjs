import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import vm from 'node:vm';
import ts from 'typescript';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

const require = createRequire(import.meta.url);
function load(path, imports = {}) {
  const source = readFileSync(new URL(path, import.meta.url), 'utf8');
  const compiled = ts.transpileModule(source, {
    compilerOptions: { jsx: ts.JsxEmit.ReactJSX, module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  }).outputText;
  const context = { exports: {}, require: name => imports[name] ?? require(name) };
  vm.runInNewContext(compiled, context);
  return context.exports;
}
const { projects } = load('../lib/projects.ts');
const { ProjectDetails } = load('../components/ProjectDetails.tsx', {
  './FallingTechnologies': load('../components/FallingTechnologies.tsx'),
  '@/lib/asset-path': { withBasePath: path => path },
});

test('every project renders localized details and its own links', () => {
  for (const project of projects) for (const locale of ['ua', 'en']) {
    const html = renderToStaticMarkup(createElement(ProjectDetails, { project, locale, active: false }));
    assert.ok(html.includes('id="project-detail-title"'));
    assert.ok(html.includes(locale === 'ua' ? 'Технологічний стек' : 'Technology stack'));
    for (const { href } of project.links) assert.ok(html.includes(`href="${href}"`));
    if (project.id === 'shelter') {
      assert.ok(html.includes('Boss Mode'));
      assert.ok(html.includes(locale === 'ua' ? 'Моя роль' : 'My role'));
      assert.ok(html.includes(locale === 'ua' ? 'бекенд працює' : 'backend remains operational'));
    }
  }
});

test('each film sheet keeps its selected site title and destination', () => {
  const project = projects.find(project => project.id === 'film-websites');
  for (const selected of project.links) {
    const html = renderToStaticMarkup(createElement(ProjectDetails, {
      project, locale: 'ua', active: false, selectedHref: selected.href,
    }));
    assert.ok(html.includes(`>${selected.label}</h2>`));
    const logos = {
      'polygon.film': 'polygon-logo.jpg',
      'iqproduction.film': 'iq-production-logo.png',
      'rikki-tikki-tavi.studio': 'rikki-tikki-tavi-logo.png',
    };
    const logo = logos[selected.label];
    assert.ok(html.includes(`src="/folder-art/${logo}"`));
    assert.ok(readFileSync(new URL(`../public/folder-art/${logo}`, import.meta.url)).length > 0);
    for (const link of project.links) assert.equal(html.includes(`href="${link.href}"`), link === selected);
  }
});
