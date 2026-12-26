import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { projects } from '../src/content/projects.ts';

// These tests read the built site: run `make build` first.
const addresses = ['/', '/writing/', '/about/', '/sv/', '/sv/writing/', '/sv/about/'];
const read = (address: string) => readFileSync(`dist${address}index.html`, 'utf8');

for (const address of addresses) {
  const html = read(address);

  test(`${address} has 1 h1, its language and its canonical address`, () => {
    assert.equal(html.match(/<h1[\s>]/g)?.length, 1);
    assert.match(html, new RegExp(`<html lang="${address.startsWith('/sv/') ? 'sv' : 'en'}"`));
    assert.ok(html.includes(`rel="canonical" href="https://odere-pro.github.io${address}"`));
  });

  test(`${address} has no broken link inside the site`, () => {
    const links = [...html.matchAll(/href="([/#][^"]*)"/g)].map(([, href = '']) => href);
    assert.ok(links.length > 0);
    for (const link of links) {
      const url = new URL(link, `https://site.test${address}`);
      const file = `dist${url.pathname}${url.pathname.endsWith('/') ? 'index.html' : ''}`;
      assert.ok(existsSync(file), `${link} has no page`);
      if (url.hash) {
        const id = url.hash.slice(1);
        assert.ok(readFileSync(file, 'utf8').includes(`id="${id}"`), `${link} has no target`);
      }
    }
  });
}

test('the home pages show each project and keep the anchors of the old site', () => {
  for (const address of ['/', '/sv/']) {
    const html = read(address);
    for (const { name } of projects) {
      const card = html.match(new RegExp(`<article[^>]* id="${name}"[^>]*>`))?.[0];
      assert.ok(card, name);
      assert.ok(card.includes('tabindex="-1"'), `a link from another page misses ${name}`);
    }
    for (const id of ['projects', 'about', 'contact']) assert.ok(html.includes(`id="${id}"`), id);
  }
});
