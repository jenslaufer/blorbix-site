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

// Hub page (Task 1)
const PLAY = 'https://play.blorbix.games';

test('index: links Snooze; no dead links to unreleased pages', () => {
  const html = read('index.html');
  assert.ok(html.includes(`href="${PLAY}/snooze/"`), 'index misses link to /snooze/');
  // Interim until launch 16.12. and live sign-up: these pages answer 404.
  for (const path of ['/one-more-bag/', '/news/']) {
    assert.ok(!html.includes(`${PLAY}${path}`), `index links to unreleased ${path}`);
  }
});

test('index: game cards show age label; released games "Gratis spielen", One More Bag its date', () => {
  const cards = read('index.html').match(/<article class="card[^>]*>[\s\S]*?<\/article>/g) ?? [];
  assert.ok(cards.length >= 3, 'two games and one placeholder card expected');
  for (const card of cards) {
    if (/card-soon/.test(card)) continue; // placeholder: no game yet
    assert.match(card, /Ab 0 Jahren/);
  }
  const bag = cards.find((c) => /card-bag/.test(c)) ?? '';
  assert.match(bag, /Ab 16\.12\./);
  assert.doesNotMatch(bag, /<a /);
  assert.equal(cards.filter((c) => /Gratis spielen/.test(c)).length, 1);
});

test('index: placeholder card for game 3 has no image', () => {
  const card = read('index.html').match(/<article class="card card-soon[\s\S]*?<\/article>/)?.[0] ?? '';
  assert.match(card, /Spiel Nr\. 3 in Arbeit/);
  assert.doesNotMatch(card, /<img/);
});

test('index: every local image exists and has alt text', () => {
  for (const [tag] of read('index.html').matchAll(/<img[^>]*>/g)) {
    assert.match(tag, /alt="[^"]+"/, `img without alt: ${tag}`);
    const src = tag.match(/src="([^"]+)"/)[1];
    assert.ok(existsSync(new URL(src.slice(1), root)), `missing image ${src}`);
  }
  for (const f of ['one-more-bag.svg', 'snooze.svg', 'sprout.svg']) {
    assert.ok(existsSync(new URL(`img/${f}`, root)), `docs/img/${f} missing`);
  }
});

test('favicon is the Sprout cut', () => {
  assert.match(read('favicon.svg'), /#17CDBE/i);
});

test('art files: SVG without scripts or external URLs', () => {
  for (const f of ['img/one-more-bag.svg', 'img/snooze.svg', 'img/sprout.svg']) {
    const svg = read(f);
    assert.doesNotMatch(svg, /<script|<image|href="https?:|url\(\s*["']?https?:/i, f);
  }
});

test('style.css: second font ships with its licence', () => {
  assert.match(read('style.css'), /fredoka-latin\.woff2/);
  assert.ok(existsSync(new URL('fonts/OFL-Fredoka.txt', root)));
});

test('datenschutz: newsletter and event counter are described', () => {
  const html = read('datenschutz.html');
  for (const part of [/Launch Kit/, /Double-Opt-in/, /widerrufen/, /16 Jahre/, /Ereignis/, /play\.blorbix\.games/, /keine Cookies/, /keine IP-Adresse/]) {
    assert.match(html, part);
  }
});

test('README: no Roblox', () => {
  assert.doesNotMatch(readFileSync(new URL('../README.md', import.meta.url), 'utf8'), /Roblox/);
});
