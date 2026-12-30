# blorbix.games

Hub site for **Blorbix Games**, a small game-dev team building web games. It links the games on `play.blorbix.games` and the newsletter sign-up.

## Structure

| Path | Purpose |
|------|---------|
| `docs/index.html` | Hub: Sprout, game shelf (One More Bag Christmas edition, linked to the game; One More Bag Desert Road; One More Lap, a prototype and noindex, so not in the sitemap; Snooze; placeholder), newsletter sign-up form (segment `blorbix-news-de`), teaser for `/firmen/` |
| `docs/en/index.html` | English copy of the hub (segment `blorbix-news`). Both hubs link each other via hreflang and a language link; company and legal pages stay German, linked as such. Edit both hubs together |
| `docs/firmen/index.html` | Company page "Erst spielen eure Kunden. Dann schreiben sie euch.": own One More Bag version with a contact button, demo "Sonnhaus Immobilien" (`play.blorbix.games/demo-makler/`, text link), request form (tenant `blorbix-firmen`, segment `firmen-edition`, double opt-in, `?via=` partner as attribute `partner`, `?ref=` content source as attribute `ref`). Pricing: pilot places (counter `#frei`, now 6, edited by hand), otherwise 990 € zzgl. USt. Open points for Jens render as `<span class="todo">[JENS: …]</span>` (test-enforced) |
| `docs/partner/index.html`, `docs/en/partner/index.html` | Partner pages: €300 per paid One More Bag order, €1,500 per brand-new game; each further order within 12 months of the company's first payment earns again, paid monthly at the earliest 30 days after each payment. Sign-up and links live in the affiliate service (`partner.blorbix.games/p/one-more-bag-firmen`, repo `affiliate`); this site has no partner form. |
| `docs/firmen/bestaetigt/index.html` | Own double opt-in page: the confirmation mail links here with `#t=<token>`, the page posts it to Launch Kit. Launch Kit's hosted page would say "you now get our emails" |
| `docs/en/firmen/index.html`, `docs/en/firmen/confirmed/index.html` | English copies of the company page (same invented demo "Sonnhaus Immobilien" in English, `/demo-makler-en/`) and its confirm page: segment `firmen-edition-en` in tenant `blorbix-firmen` (English confirm mail `firmen-confirm-en`, confirm_page_url → `/en/firmen/confirmed/`). Keep the `#frei` counter equal on both pages (a test checks it) |
| `docs/sitemap.xml`, `docs/robots.txt` | Sitemap for Search Console (property `sc-domain:blorbix.games`, verified by DNS TXT, also covers play.blorbix.games). Add new indexable pages there; a test checks every listed file exists and is not noindex |
| `docs/img/` | Hand-drawn SVG art: `sprout.svg` (mascot), key art per game; `firmen-demo-makler{,-en}-{end,play}.webp` (screenshots of the Sonnhaus demo in German and English on the company and partner pages); `firmen-demo.webp`, `one-more-bag-original.webp` (old Kistenwerk comparison, no longer linked) |
| `docs/impressum.html` | Legal notice (§ 5 DDG) |
| `docs/agb.html` | Terms for in-game purchases (Solytics GmbH sells, Stripe pays, ExtCharge unlocks). Linked from the withdrawal waiver in ExtCharge's Checkout |
| `docs/widerruf.html` | Withdrawal notice: statutory model text (Anlage 1 EGBGB) for digital content, early expiry under § 356 (5) BGB, model form |
| `docs/datenschutz.html` | Privacy notice (GitHub Pages hosting, newsletter, company edition requests, One More Bag event counter) |
| `docs/style.css` | Design: night blue `#15122e`, yellow `#ffe14d`, red `#ff4d5e` |
| `docs/fonts/` | Rubik (body) and Fredoka (headings, by the Fredoka Project Authors, OFL 1.1): variable woff2, latin subset, self-hosted, licences `OFL.txt` and `OFL-Fredoka.txt` |
| `docs/CNAME` | Custom domain for GitHub Pages |
| `test/site.test.mjs` | Checks: German, one inline sign-up script only, no cookies, no external resources, self-hosted font, links resolve, Impressum filled |

## Develop

```sh
npm test         # node:test, no install needed
npm run serve    # preview at http://localhost:8080
```

## Deploy

1. GitHub repo → Settings → Pages → Deploy from branch `main`, folder `/docs`.
2. Verify `blorbix.games` under the account's Pages settings (Settings → Pages → Verified domains) to block domain takeover.
3. DNS: `namecheap-domain.sh github-pages blorbix.games` (toolkit:namecheap).
4. Once the certificate is issued: enable "Enforce HTTPS".

The old name `nexar.games` (registered until 2027-12-05, no auto-renew) redirects through Namecheap URL redirect records: `nexar.games` and `www` answer with a 301 to `https://blorbix.games`, `play` to `https://play.blorbix.games` (repo `nexar-play`). The redirects work over http only (Namecheap's redirect server has no HTTPS) and drop the path.

## Privacy

No cookies, no analytics, no third-party requests. The request form defangs free text (`clean()`), because Launch Kit rejects names and attributes that look like links. No names, photos or locations of team members. Only GitHub's server logs see visitor IPs; the privacy page says so.

## Company requests

Requests sit in their own Launch Kit tenant `blorbix-firmen`. Launch Kit keeps one contact per address and tenant; in the newsletter tenant a subscriber's request would lose its company data. The privacy page promises deletion once a request is done: delete the contact in `blorbix-firmen` by hand then.

## Legal

Solytics GmbH is the provider named in the Impressum and the controller on the privacy page.
