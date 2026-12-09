// Guards the site's rules: static HTML only, no tracking, no third-party requests.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const root = new URL('../docs/', import.meta.url);
const read = (f) => readFileSync(new URL(f, root), 'utf8');
const pages = ['index.html', 'impressum.html', 'datenschutz.html'];

test('CNAME points to blorbix.games', () => {
  assert.equal(read('CNAME').trim(), 'blorbix.games');
});

for (const page of pages) {
  test(`${page}: brand is Blorbix Games, old name gone`, () => {
    const html = read(page);
    assert.match(html, /<title>[^<]*Blorbix Games[^<]*<\/title>/);
    assert.doesNotMatch(html, /nexar/i);
  });
}

for (const page of pages) {
  test(`${page}: German, no scripts, no external resources`, () => {
    const html = read(page);
    assert.match(html, /<html lang="de">/);
    assert.doesNotMatch(html, /<script|<iframe|cookie\s*=/i);
    // Every loaded resource stays on this site — no fonts, CDNs or trackers. Plain <a> links may leave.
    for (const [, url] of html.matchAll(/(?:src="|<link[^>]*href=")([^"]+)"/g)) {
      assert.doesNotMatch(url, /^(https?:)?\/\//, `external URL in ${page}: ${url}`);
    }
  });

  test(`${page}: internal links resolve`, () => {
    for (const [, url] of read(page).matchAll(/href="(\/[^"#]*)"/g)) {
      const file = url === '/' ? 'index.html' : url.slice(1);
      assert.ok(existsSync(new URL(file, root)), `${page} links to missing ${url}`);
    }
  });
}

test('style.css: self-hosted font, no external URLs', () => {
  const css = read('style.css');
  assert.doesNotMatch(css, /url\(\s*["']?(https?:)?\/\//, 'external URL in style.css');
  assert.doesNotMatch(css, /@import/);
  for (const [, url] of css.matchAll(/url\(["']?([^"')]+)["']?\)/g)) {
    assert.ok(existsSync(new URL(url, root)), `style.css links to missing ${url}`);
  }
  assert.match(css, /@font-face/);
  assert.ok(existsSync(new URL('fonts/OFL.txt', root)), 'font licence must ship with the font');
});

test('Impressum: no placeholders, names the company and its register entry', () => {
  const html = read('impressum.html');
  assert.doesNotMatch(html, /\[[A-ZÄÖÜ][^\]]*\]/);
  // § 5 DDG for a GmbH: legal form, representative, register, contact.
  for (const part of [/GmbH/, /Vertreten durch/, /HRB \d+/, /mailto:/]) assert.match(html, part);
});
