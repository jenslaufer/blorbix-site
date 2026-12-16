// Guards the site's rules: static HTML only, no tracking, no third-party requests.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const root = new URL('../docs/', import.meta.url);
const read = (f) => readFileSync(new URL(f, root), 'utf8');
const pages = ['index.html', 'en/index.html', 'en/firmen/index.html', 'en/firmen/confirmed/index.html', 'firmen/index.html', 'firmen/bestaetigt/index.html', 'impressum.html', 'datenschutz.html', 'agb.html', 'widerruf.html'];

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
  test(`${page}: ${page.startsWith('en/') ? 'English' : 'German'}, no iframes, no external resources`, () => {
    const html = read(page);
    assert.match(html, page.startsWith('en/') ? /<html lang="en">/ : /<html lang="de">/);
    assert.doesNotMatch(html, /<iframe|cookie\s*=/i);
    // Every loaded resource stays on this site — no fonts, CDNs or trackers. Plain <a> links may leave.
    for (const [, url] of html.matchAll(/(?:src="|<link(?![^>]*rel="(?:canonical|alternate)")[^>]*href=")([^"]+)"/g)) {
      assert.doesNotMatch(url, /^(https?:)?\/\//, `external URL in ${page}: ${url}`);
    }
  });

  test(`${page}: internal links resolve`, () => {
    for (const [, url] of read(page).matchAll(/href="(\/[^"#]*)"/g)) {
      const file = url.endsWith('/') ? `${url.slice(1)}index.html` : url.slice(1);
      assert.ok(existsSync(new URL(file, root)), `${page} links to missing ${url}`);
    }
  });
}

// Form pages: one inline script each, talking only to its own Launch Kit endpoint.
const LK = 'https://auth.solytics.de/t';
const scriptsOf = (html) => [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];

// Form pages carry exactly one inline script each; the text pages carry none.
// Company requests live in their own tenant: Launch Kit keeps one contact per address and tenant,
// so a newsletter subscriber's request would lose its company data in the shared tenant.
const FORMS = {
  'index.html': [`${LK}/blorbix/marketing/public/lead-capture`, 'blorbix-news-de'],
  'en/index.html': [`${LK}/blorbix/marketing/public/lead-capture`, 'blorbix-news'],
  'firmen/index.html': [`${LK}/blorbix-firmen/marketing/public/lead-capture`, 'firmen-edition'],
  'firmen/bestaetigt/index.html': [`${LK}/blorbix-firmen/marketing/public/confirm`, null],
  'en/firmen/index.html': [`${LK}/blorbix-firmen/marketing/public/lead-capture`, 'firmen-edition-en'],
  'en/firmen/confirmed/index.html': [`${LK}/blorbix-firmen/marketing/public/confirm`, null],
};

test('scripts: one inline script per form page, none elsewhere, none with src', () => {
  for (const page of Object.keys(FORMS)) assert.equal(scriptsOf(read(page)).length, 1, page);
  for (const page of ['impressum.html', 'datenschutz.html', 'agb.html', 'widerruf.html']) assert.equal(scriptsOf(read(page)).length, 0, page);
  for (const page of pages) {
    assert.doesNotMatch(read(page), /<script[^>]*\bsrc\s*=/i, `script src in ${page}`);
    assert.doesNotMatch(read(page), /<script[^>]*\btype\s*=\s*["']module/i);
  }
});

for (const [page, [endpoint, segment]] of Object.entries(FORMS)) {
  test(`${page}: script talks only to ${endpoint}`, () => {
    const js = scriptsOf(read(page))[0][2];
    if (segment) assert.ok(js.includes(`'${segment}'`), `segment ${segment} missing`);
    assert.deepEqual([...new Set(js.match(/https?:\/\/[^\s'"`]+/g))], [endpoint]);
    assert.doesNotMatch(js, /document\.cookie|localStorage|sessionStorage|import\(|XMLHttpRequest|sendBeacon/);
  });

  test(`${page}: timeout only where the browser has AbortSignal.timeout`, () => {
    // Safari < 16 and Chrome < 103 lack it; an unguarded call leaves the button disabled.
    const js = scriptsOf(read(page))[0][2];
    for (const [call] of js.matchAll(/[^\n]*AbortSignal\.timeout\(/g)) {
      assert.match(call, /AbortSignal\.timeout\s*\?/, `unguarded call: ${call.trim()}`);
    }
  });
}

test('datenschutz: score is rounded down to a multiple of 5', () => {
  assert.match(read('datenschutz.html'), /auf ein Vielfaches von 5 abgerundete Punktzahl/);
});

test('datenschutz: company edition requests are described', () => {
  const html = read('datenschutz.html');
  for (const part of [/Firmen-Edition/, /Art\. 6 Abs\. 1 lit\. b DSGVO/, /Website/, /welche Spielausgabe/]) assert.match(html, part);
});

test('sign-up form: email, 16+ checkbox, button, honeypot, no-JS note, small print', () => {
  const html = read('index.html');
  const form = html.match(/<form[\s\S]*?<\/form>/)?.[0] ?? '';
  const tag = (re) => form.match(re)?.[0] ?? '';
  const email = tag(/<input[^>]*type="email"[^>]*>/);
  for (const a of ['required', 'autocomplete="email"', 'inputmode="email"', 'placeholder="deine@mail.de"']) assert.ok(email.includes(a), `email field misses ${a}`);
  const box = tag(/<input[^>]*type="checkbox"[^>]*>/);
  assert.match(box, /required/);
  assert.match(form, /Ich bin mindestens 16 Jahre alt/);
  assert.match(form, /<button[^>]*>Anmelden<\/button>/);
  const hp = tag(/<input[^>]*name="hp"[^>]*>/);
  for (const a of ['aria-hidden="true"', 'tabindex="-1"', 'autocomplete="off"']) assert.ok(hp.includes(a), `honeypot misses ${a}`);
  assert.match(html, /<noscript>[\s\S]*Die Anmeldung braucht JavaScript[\s\S]*<\/noscript>/);
  assert.match(html, /aria-live="polite"/);
  assert.match(html, /Erst nach deiner Bestätigung tragen wir dich ein\.[\s\S]*href="\/datenschutz\.html"/);
  assert.doesNotMatch(html, /Mail ist auf Englisch/);
});

test('index: sign-up block sits between hero and game shelf', () => {
  const html = read('index.html');
  const at = (s) => html.indexOf(s);
  assert.ok(at('</header>') < at('class="news"') && at('class="news"') < at('class="shelf"'));
});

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
  for (const part of [/GmbH/, /Vertreten durch/, /HRB \d+/, /mailto:/, /href="tel:\+49/]) assert.match(html, part);
});

// Hub page (Task 1)
const PLAY = 'https://play.blorbix.games';

test('index: links Snooze and One More Bag', () => {
  const html = read('index.html');
  assert.ok(html.includes(`href="${PLAY}/snooze/"`), 'index misses link to /snooze/');
  assert.ok(html.includes(`href="${PLAY}/one-more-bag/"`), 'index misses link to /one-more-bag/');
});

test('index: game cards show age label; both released games "Gratis spielen"', () => {
  const cards = read('index.html').match(/<article class="card[^>]*>[\s\S]*?<\/article>/g) ?? [];
  assert.ok(cards.length >= 3, 'two games and one placeholder card expected');
  for (const card of cards) {
    if (/card-soon/.test(card)) continue; // placeholder: no game yet
    assert.match(card, /Ab 0 Jahren/);
  }
  const bag = cards.find((c) => /card-bag/.test(c)) ?? '';
  assert.match(bag, /<a class="stretch" href="https:\/\/play\.blorbix\.games\/one-more-bag\/">One More Bag – Weihnachtsedition<\/a>/);
  assert.match(bag, /src="\/img\/one-more-bag-christmas\.webp"/, 'Christmas card shows the Christmas bus');
  assert.equal(cards.filter((c) => /Gratis spielen/.test(c)).length, 2);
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

// Company editions page (/firmen/)
const firmen = () => read('firmen/index.html');

test('firmen: indexable, headline, free for the next N, then 990 €, counter', () => {
  const html = firmen();
  assert.doesNotMatch(html, /noindex/);
  assert.match(html, /<link rel="canonical" href="https:\/\/blorbix\.games\/firmen\/">/);
  assert.match(html, /<meta name="description" content="[^"]{50,}">/);
  assert.match(html, /<h1>[\s\S]*Eure Firma als Spiel[\s\S]*<\/h1>/);
  assert.match(html, /nächsten \d+ Firmen/);
  assert.doesNotMatch(html, /ersten 10|von 10/);
  assert.match(html, /990\s*€ zzgl\. USt\./);
  assert.doesNotMatch(html, /50 Firmen|von 50|490/);
  for (const m of html.replace(/<[^>]+>/g, "").matchAll(/990\s*€.{0,12}/g)) assert.match(m[0], /zzgl\. USt\./, `price without VAT note: ${m[0]}`);
  assert.match(html, /Nur noch <strong id="frei">\d+<\/strong> kostenlose Plätze/);
});

test('firmen: three steps, demo edition, no unapproved club', () => {
  const html = firmen();
  const steps = html.match(/<ol class="steps">[\s\S]*?<\/ol>/)?.[0] ?? '';
  assert.equal((steps.match(/<li>/g) ?? []).length, 3);
  assert.ok(html.includes(`href="${PLAY}/firmen-demo/"`), 'demo link missing');
  assert.match(html, /<img src="\/img\/firmen-demo\.webp" alt="[^"]+"/);
  assert.doesNotMatch(html, /wild\s*wings|ww-preview/i);
});

test('firmen: Basis vs Individuell table with price', () => {
  const table = firmen().match(/<table[\s\S]*?<\/table>/)?.[0] ?? '';
  for (const part of [/Basis/, /Individuell/, /kostenlos/, /990\s*€/, /Logo/, /Vorschaubild/, /eigene Teile/i]) assert.match(table, part);
});

test('firmen: request form with name, company, email, website, optional message', () => {
  const html = firmen();
  const form = html.match(/<form[\s\S]*?<\/form>/)?.[0] ?? '';
  const field = (name) => form.match(new RegExp(`<(?:input|textarea)[^>]*name="${name}"[^>]*>`))?.[0] ?? '';
  for (const name of ['name', 'firma', 'email', 'website']) assert.match(field(name), /required/, `${name} required`);
  assert.match(field('email'), /type="email"/);
  assert.match(field('nachricht'), /<textarea/);
  assert.doesNotMatch(field('nachricht'), /required/);
  const hp = field('hp');
  for (const a of ['aria-hidden="true"', 'tabindex="-1"', 'autocomplete="off"']) assert.ok(hp.includes(a), `honeypot misses ${a}`);
  assert.match(form, /<button[^>]*>[^<]+<\/button>/);
  assert.match(html, /<noscript>[\s\S]*JavaScript[\s\S]*<\/noscript>/);
  assert.match(html, /aria-live="polite"/);
  assert.match(html, /Bestätigungslink[\s\S]*href="\/datenschutz\.html"/);
});

test('firmen: FAQ answers price, what we need, what is measured', () => {
  const html = firmen();
  for (const q of [/Was kostet es später\?/, /Was braucht ihr von uns\?/, /Was wird gemessen\?/]) assert.match(html, q);
  assert.match(html, /keine Cookies/i);
  assert.match(html, /PNG|SVG/);
});

test('firmen: script cleans free text so Launch Kit\'s link rule accepts it', () => {
  // Launch Kit rejects attribute values with domains, "://", line breaks or invisible characters.
  const js = scriptsOf(firmen())[0][2];
  const src = js.match(/function clean\([\s\S]*?\n {4}\}/)?.[0];
  assert.ok(src, 'function clean missing');
  const clean = new Function(`${src}; return clean;`)();
  assert.equal(clean('https://www.kistenwerk.de/about'), 'www[.]kistenwerk[.]de/about');
  assert.equal(clean('Kistenwerk.de GmbH'), 'Kistenwerk[.]de GmbH');
  assert.equal(clean('Hallo,\nseht euch ftp://ab.cd an. Dr. Müller'), 'Hallo, seht euch ftp:/[/]ab[.]cd an. Dr. Müller');
  // Launch Kit only rejects a dot before two letters: initials and "e.K." stay as typed.
  assert.equal(clean('J.R. Smith, Bäcker e.K.'), 'J.R. Smith, Bäcker e.K.');
  assert.equal(clean('www.1und1.de'), 'www[.]1und1[.]de');
  assert.equal(clean('https://www.3m.com'), 'www[.]3m[.]com');
  assert.equal(clean('A.A\u0308rzte'), 'A[.]\u00c4rzte');
  assert.equal(clean('Team \u{1F468}\u200d\u{1F373}'), 'Team \u{1F468}\u200d\u{1F373}');
  assert.equal(clean('a\u200bb\u202ec'), 'abc');
  assert.equal(clean('\\\\server\\share'), 'server\\share');
  assert.equal(clean('x'.repeat(600)).length, 500);
  assert.equal(clean('a\u2061b\u{E0067}c\u2028d'), 'abc d');
  assert.equal(clean('evil\u2024com x\ufe52yz'), 'evil[.]com x[.]yz');
});

test('index: links the company editions page with the same offer', () => {
  assert.match(read('index.html'), /href="\/firmen\/"/);
  assert.match(read('index.html'), /nächsten \d+ Firmen kostenlos, danach 990\s*€/);
});

test('firmen: table marks have text for screen readers', () => {
  const table = firmen().match(/<tbody[\s\S]*?<\/tbody>/)?.[0] ?? '';
  for (const [cell] of table.matchAll(/<td>(?:✓|–)<\/td>/g)) assert.fail(`bare mark: ${cell}`);
  assert.match(table, /<span class="sr">ja<\/span>/);
  assert.match(table, /<span class="sr">nein<\/span>/);
});

test('firmen/bestaetigt: own confirmation page, noindex, token from fragment only', () => {
  const html = read('firmen/bestaetigt/index.html');
  assert.match(html, /noindex/);
  const js = scriptsOf(html)[0][2];
  assert.match(js, /location\.hash/);
  assert.doesNotMatch(js, /location\.search/);
  assert.match(js, /history\.replaceState/, 'token must leave the address bar');
  // Mail scanners open links and run scripts: confirm only on a click.
  assert.match(html, /<button[^>]*id="go"[^>]*>Anfrage bestätigen<\/button>/);
  assert.match(js, /addEventListener\('click'[\s\S]*fetch\(/);
  assert.doesNotMatch(js, /decodeURIComponent/, 'tokens are base64url; a stray % must not throw');
  for (const text of [/Anfrage ist bestätigt/, /nicht mehr gültig/]) assert.match(html, text);
  assert.doesNotMatch(html, /E-Mails erhalten|Newsletter/);
});

test('firmen: demo shows the original next to the company edition and names what changed', () => {
  const demo = firmen().match(/<section class="demo"[\s\S]*?<\/section>/)?.[0] ?? '';
  const figs = demo.match(/<figure[\s\S]*?<\/figure>/g) ?? [];
  assert.equal(figs.length, 2, 'original and edition side by side');
  assert.match(figs[0], /<figcaption>[^<]*Original/);
  assert.match(figs[1], /<figcaption>[^<]*Kistenwerk/);
  for (const [tag] of demo.matchAll(/<img[^>]*>/g)) {
    assert.match(tag, /alt="[^"]+"/);
    assert.ok(existsSync(new URL(tag.match(/src="\/([^"]+)"/)[1], root)), `missing ${tag}`);
  }
  const changes = demo.match(/<ul class="custom">[\s\S]*?<\/ul>/)?.[0] ?? '';
  assert.ok((changes.match(/<li>/g) ?? []).length >= 4, 'list the customized parts');
  for (const part of [/Farbe/, /Logo/, /Pakete/, /Vorschaubild/]) assert.match(changes, part);
});

// Purchase terms: ExtCharge's Checkout links both pages in the withdrawal waiver (consent text).
test('every page links AGB and Widerrufsbelehrung in the footer', () => {
  for (const page of pages) {
    const footer = read(page).match(/<footer>[\s\S]*?<\/footer>/)?.[0] ?? '';
    assert.match(footer, /href="\/agb\.html"/, page);
    assert.match(footer, /href="\/widerruf\.html"/, page);
    assert.match(footer, /href="https:\/\/pay\.extcharge\.com\/extension\/[^"]+\/withdraw"( lang="de")?>Vertrag widerrufen</, page);
  }
});

test('widerruf: statutory model text for digital content, early expiry, model form', () => {
  const html = read('widerruf.html');
  for (const part of [/binnen vierzehn Tagen ohne Angabe von Gründen/, /ab dem Tag des Vertragsabschlusses/,
    /Solytics GmbH/, /Hörsteiner Str\. 20a/, /mailto:/, /§ 356 Abs\. 5 BGB/, /ausdrücklich zugestimmt/,
    /Muster-Widerrufsformular/, /Bestellt am/, /Bestätigung gemäß § 312f BGB/, /oder E-Mail\)/,
    /das beigefügte\s+Muster-Widerrufsformular/, /einschließlich der Lieferkosten/, /href="tel:\+49/,
    /Ende der Widerrufsbelehrung/, /senden Ihnen dabei die Bestätigung/,
    /Sie können Ihr Widerrufsrecht\s+auch online unter <a href="https:\/\/pay\.extcharge\.com\/extension\/[^"]+\/withdraw"/,
    /Datum und der Uhrzeit\s+ihres Eingangs/]) assert.match(html, part);
  // Statutory text verbatim; only the goods-return clauses (Gestaltungshinweis 5) stay out.
  assert.doesNotMatch(html, /Rücksendung|zurückzusenden/);
});

test('agb: seller, contract, gross prices, Stripe, delivery, minors, withdrawal link', () => {
  const html = read('agb.html');
  for (const part of [/Solytics GmbH/, /Vertragsschluss/, /inklusive Umsatzsteuer/, /Stripe/,
    /sofort nach der Zahlung/, /Minderjährige/, /href="\/widerruf\.html"/, /Stand:/,
    /Vertragstext/, /korrigieren/, /href="tel:\+49/, /§ 110 BGB/, /Browser/, /Kopierschutz/]) assert.match(html, part);
  // The expiry has four conditions; the AGB point to the notice instead of shortening them.
  assert.doesNotMatch(html, /Widerrufsrecht erlischt, wenn/);
  assert.doesNotMatch(html, /ec\.europa\.eu\/consumers\/odr/, 'the EU ODR platform closed on 20.07.2025');
});

test('datenschutz: purchases name Stripe, ExtCharge, browser storage, mail and retention', () => {
  const html = read('datenschutz.html');
  for (const part of [/Käufe in Spielen/, /Stripe Payments Europe/, /ExtCharge/, /localStorage/,
    /§ 25 Abs\. 2 Nr\. 2 TDDDG/, /Amazon Simple Email Service/, /Art\. 6 Abs\. 1 lit\. b DSGVO/, /§ 147 AO/, /acht Jahre/, /Datenübertragbarkeit/]) assert.match(html, part);
});

test('datenschutz: mail via Amazon SES names the transfer to the USA and its basis, for newsletter and purchases', () => {
  const html = read('datenschutz.html');
  for (const h of ['Newsletter', 'Käufe in Spielen']) {
    const sec = html.split(`<h2>${h}</h2>`)[1].split('<h2>')[0];
    assert.match(sec, /Rechenzentren in den USA/, h);
    assert.match(sec, /EU-US Data Privacy Framework/, h);
    assert.match(sec, /Standardvertragsklauseln/, h);
  }
});

// English homepage (/en/): same hub, English text, linked to the German one for search engines.
const HOME = { de: 'https://blorbix.games/', en: 'https://blorbix.games/en/' };

for (const [page, self] of [['index.html', HOME.de], ['en/index.html', HOME.en]]) {
  test(`${page}: hreflang de/en/x-default and a self canonical`, () => {
    const head = read(page).match(/<head>[\s\S]*?<\/head>/)[0];
    assert.ok(head.includes(`<link rel="alternate" hreflang="de" href="${HOME.de}">`), 'hreflang de');
    assert.ok(head.includes(`<link rel="alternate" hreflang="en" href="${HOME.en}">`), 'hreflang en');
    assert.ok(head.includes(`<link rel="alternate" hreflang="x-default" href="${HOME.de}">`), 'x-default');
    assert.ok(head.includes(`<link rel="canonical" href="${self}">`), 'canonical');
  });
}

test('language links: German page links English, English page links Deutsch', () => {
  assert.match(read('index.html'), /<a [^>]*href="\/en\/"[^>]*hreflang="en"[^>]*>English<\/a>/);
  assert.match(read('en/index.html'), /<a [^>]*href="\/"[^>]*hreflang="de"[^>]*>Deutsch<\/a>/);
});

test('en: English sign-up form, games, German age label, legal pages marked German', () => {
  const html = read('en/index.html');
  const form = html.match(/<form[\s\S]*?<\/form>/)?.[0] ?? '';
  assert.match(form, /I am at least 16 years old/);
  assert.match(form, /<button[^>]*>Sign up<\/button>/);
  assert.match(form, /<input[^>]*name="hp"[^>]*aria-hidden="true"/);
  assert.match(html, /<noscript>[\s\S]*JavaScript[\s\S]*<\/noscript>/);
  assert.ok(html.includes(`href="${PLAY}/one-more-bag/"`) && html.includes(`href="${PLAY}/snooze/"`));
  const cards = html.match(/<article class="card[^>]*>[\s\S]*?<\/article>/g) ?? [];
  assert.equal(cards.length, 3);
  for (const c of cards) if (!/card-soon/.test(c)) assert.match(c, /Ab 0 Jahren/);
  assert.match(html, /href="\/en\/firmen\/"/);
  for (const f of ['impressum', 'datenschutz', 'agb', 'widerruf']) assert.match(html, new RegExp(`href="/${f}\\.html"[^>]*hreflang="de"`));
  assert.doesNotMatch(html, /Anmelden|Unsere Spiele|Gratis/);
});

// English company page (/en/firmen/): same offer and form, own segment with an English confirm mail.
const firmenEn = () => read('en/firmen/index.html');
const FIRMEN = { de: 'https://blorbix.games/firmen/', en: 'https://blorbix.games/en/firmen/' };

for (const [page, self] of [['firmen/index.html', FIRMEN.de], ['en/firmen/index.html', FIRMEN.en]]) {
  test(`${page}: hreflang de/en/x-default and a self canonical`, () => {
    const head = read(page).match(/<head>[\s\S]*?<\/head>/)[0];
    for (const [lang, href] of [['de', FIRMEN.de], ['en', FIRMEN.en], ['x-default', FIRMEN.de]]) {
      assert.ok(head.includes(`<link rel="alternate" hreflang="${lang}" href="${href}">`), `hreflang ${lang}`);
    }
    assert.ok(head.includes(`<link rel="canonical" href="${self}">`), 'canonical');
  });
}

test('firmen language links both ways', () => {
  assert.match(firmen(), /<a [^>]*href="\/en\/firmen\/"[^>]*hreflang="en"[^>]*>English<\/a>/);
  assert.match(firmenEn(), /<a [^>]*href="\/firmen\/"[^>]*hreflang="de"[^>]*>Deutsch<\/a>/);
});

test('en/firmen: English offer, same price and counter as the German page', () => {
  const html = firmenEn();
  assert.doesNotMatch(html, /noindex/);
  assert.match(html, /<h1>[\s\S]*Your company as a game[\s\S]*<\/h1>/);
  assert.match(html, /next \d+ companies/);
  assert.doesNotMatch(html, /first 10|of 10/);
  for (const m of html.replace(/<[^>]+>/g, '').matchAll(/€990.{0,10}/g)) assert.match(m[0], /excl\. VAT/, `price without VAT note: ${m[0]}`);
  const frei = (h) => h.match(/<strong id="frei">(\d+)<\/strong>/)?.[1];
  assert.equal(frei(html), frei(firmen()), 'counter differs from the German page');
  assert.match(html, /Only <strong id="frei">\d+<\/strong> free spots left/);
  assert.ok(html.includes(`href="${PLAY}/firmen-demo/"`));
  assert.match(html, /demo[^.]*German/i, 'say the demo game is German');
  const steps = html.match(/<ol class="steps">[\s\S]*?<\/ol>/)?.[0] ?? '';
  assert.equal((steps.match(/<li>/g) ?? []).length, 3);
  assert.match(html, /<span class="sr">yes<\/span>/);
  assert.match(html, /<span class="sr">no<\/span>/);
  assert.doesNotMatch(html, /Eure|Anfrage|kostenlos|zzgl/);
});

test('en/firmen: form fields and clean() match the German page', () => {
  const html = firmenEn();
  const form = html.match(/<form[\s\S]*?<\/form>/)?.[0] ?? '';
  const field = (name) => form.match(new RegExp(`<(?:input|textarea)[^>]*name="${name}"[^>]*>`))?.[0] ?? '';
  for (const name of ['name', 'firma', 'email', 'website']) assert.match(field(name), /required/, `${name} required`);
  assert.doesNotMatch(field('nachricht'), /required/);
  assert.match(field('hp'), /aria-hidden="true"/);
  const cleanOf = (h) => scriptsOf(h)[0][2].match(/function clean\([\s\S]*?\n {4}\}/)?.[0];
  assert.equal(cleanOf(html), cleanOf(firmen()), 'clean() must stay identical');
  assert.match(html, /confirmation link[\s\S]*href="\/datenschutz\.html"/);
});

test('en/firmen/confirmed: English confirm page, noindex, click to confirm, fragment token', () => {
  const html = read('en/firmen/confirmed/index.html');
  assert.match(html, /noindex/);
  assert.match(html, /no-referrer/);
  const js = scriptsOf(html)[0][2];
  assert.match(js, /location\.hash/);
  assert.doesNotMatch(js, /location\.search|decodeURIComponent/);
  assert.match(js, /history\.replaceState/);
  assert.match(js, /addEventListener\('click'[\s\S]*fetch\(/);
  assert.match(html, /<button[^>]*id="go"[^>]*>Confirm request<\/button>/);
  for (const text of [/request is confirmed/, /no longer valid/]) assert.match(html, text);
  assert.match(html, /href="\/en\/firmen\/"/);
});

// Sitemap for Search Console (domain property sc-domain:blorbix.games covers play.blorbix.games).
test('robots.txt allows crawling and names the sitemap', () => {
  const robots = read('robots.txt');
  assert.match(robots, /^User-agent: \*$/m);
  assert.doesNotMatch(robots, /^Disallow: \/\s*$/m);
  assert.match(robots, /^Sitemap: https:\/\/blorbix\.games\/sitemap\.xml$/m);
});

test('sitemap lists every indexable page, each file exists, hreflang pairs included', () => {
  const xml = read('sitemap.xml');
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  for (const page of ['', 'en/', 'firmen/', 'en/firmen/']) {
    assert.ok(locs.includes(`https://blorbix.games/${page}`), `sitemap misses /${page}`);
  }
  assert.ok(locs.includes('https://play.blorbix.games/one-more-bag/'), 'sitemap misses the game');
  for (const loc of locs.filter((l) => l.startsWith('https://blorbix.games/'))) {
    const path = loc.slice('https://blorbix.games/'.length);
    assert.ok(existsSync(new URL(path === '' || path.endsWith('/') ? `${path}index.html` : path, root)), `missing file for ${loc}`);
    assert.doesNotMatch(read(path === '' || path.endsWith('/') ? `${path}index.html` : path), /noindex/, `${loc} is noindex`);
  }
  assert.doesNotMatch(xml, /bestaetigt|confirmed/, 'confirm pages are noindex');
  assert.match(xml, /<xhtml:link rel="alternate" hreflang="en" href="https:\/\/blorbix\.games\/en\/firmen\/"\/>/);
});

test('English pages mark German link text with lang="de"', () => {
  for (const page of ['en/index.html', 'en/firmen/index.html', 'en/firmen/confirmed/index.html']) {
    assert.match(read(page), /<a href="https:\/\/pay\.extcharge\.com\/[^"]+\/withdraw" lang="de">Vertrag widerrufen<\/a>/, page);
  }
});

test('datenschutz: names the English company form too', () => {
  assert.match(read('datenschutz.html'), /href="\/en\/firmen\/"/);
});

// Partner code (?ref=…): runs a company page's real inline script against a stub page and returns the sent body.
import vm from 'node:vm';
async function submitWith(page, search, langLink = { href: '/x/' }) {
  const field = (value) => ({ value });
  let onSubmit, sent;
  const form = {
    hidden: true, firma: field('Kistenwerk'), website: field('kistenwerk.example'), nachricht: field(''),
    email: field('a@example.com'), name: field('Anna'), hp: field(''),
    querySelector: () => ({ disabled: false }), reportValidity: () => true,
    addEventListener: (_, fn) => { onSubmit = fn; },
  };
  const ctx = {
    document: { getElementById: (id) => (id === 'request' ? form : { textContent: '' }), querySelector: () => langLink },
    location: { search },
    URLSearchParams,
    AbortSignal: {},
    fetch: (_, opts) => { sent = JSON.parse(opts.body); return new Promise(() => {}); },
  };
  vm.runInNewContext(scriptsOf(read(page))[0][2], ctx);
  onSubmit({ preventDefault() {} });
  return sent;
}

for (const page of ['firmen/index.html', 'en/firmen/index.html']) {
  test(`${page}: a valid ?ref= partner code travels with the request`, async () => {
    assert.equal((await submitWith(page, '?ref=max-1')).attributes.ref, 'max-1');
  });

  test(`${page}: capitals are folded, and switching language keeps the code`, async () => {
    const lang = { href: '/x/' };
    assert.equal((await submitWith(page, '?ref=Max-1', lang)).attributes.ref, 'max-1');
    assert.equal(lang.href, '/x/?ref=max-1');
    const plain = { href: '/x/' };
    await submitWith(page, '?ref=bad%20code', plain);
    assert.equal(plain.href, '/x/');
  });

  test(`${page}: an invalid or missing partner code is left out, the request still goes`, async () => {
    for (const search of ['', '?ref=max%20%3Cx%3E', '?ref=' + 'a'.repeat(41), '?ref=']) {
      const body = await submitWith(page, search);
      assert.ok(body, `no request for ${search}`);
      assert.deepEqual(Object.keys(body.attributes), ['firma', 'website'], search);
    }
  });
}

test('datenschutz: names the partner code, its purpose and how long it is kept', () => {
  assert.match(read('datenschutz.html'), /Partnercode[^<]*Provision[^<]*bis die Provision abgerechnet ist/);
});

test('free spots: every "next N companies" on hub and company pages matches the #frei counter', () => {
  const frei = firmen().match(/<strong id="frei">(\d+)<\/strong>/)[1];
  for (const page of ['index.html', 'en/index.html', 'firmen/index.html', 'en/firmen/index.html']) {
    const ns = [...read(page).matchAll(/(?:nächsten|next) (\d+) (?:Firmen|companies)/g)].map((m) => m[1]);
    assert.ok(ns.length, `${page}: no "next N companies"`);
    for (const n of ns) assert.equal(n, frei, `${page} says ${n}, counter says ${frei}`);
  }
});
