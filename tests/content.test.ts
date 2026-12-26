import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { test } from 'node:test';
import { articles } from '../src/content/articles.ts';
import { componentCount } from '../src/content/profile.ts';
import { groups, projects } from '../src/content/projects.ts';
import { texts } from '../src/i18n/index.ts';
import { locales } from '../src/i18n/locale.ts';

const leaves = (value: unknown, path = ''): [string, unknown][] =>
  typeof value === 'object' && value !== null
    ? Object.entries(value).flatMap(([key, child]) => leaves(child, `${path}.${key}`))
    : [[path, value]];

test('each language has the same texts and none is empty', () => {
  const paths = leaves(texts.en).map(([path]) => path);
  for (const locale of locales) {
    const found = leaves(texts[locale]);
    assert.deepEqual(found.map(([path]) => path), paths);
    for (const [path, value] of found) assert.ok(String(value).trim(), `${locale}${path} is empty`);
  }
});

test('each project has a unique name, a text in each language and a repository', () => {
  assert.equal(new Set(projects.map(({ name }) => name)).size, projects.length);
  for (const { name, text, links } of projects) {
    for (const locale of locales) assert.ok(text[locale].trim(), `${name} has no ${locale} text`);
    assert.ok(links.some(({ kind }) => kind === 'repository'), `${name} has no repository`);
  }
  for (const group of groups) assert.ok(projects.some((project) => project.group === group), group);
});

test('the articles are sorted, the newest first', () => {
  const dates = articles.map(({ date }) => date);
  assert.deepEqual(dates, dates.toSorted().reverse());
});

test('the number of components is that of the installed kit', () => {
  const folder = 'node_modules/@odere-pro/ui-components-kit-astro/src/components';
  assert.equal(readdirSync(folder).length, componentCount);
});
