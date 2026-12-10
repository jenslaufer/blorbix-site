# blorbix.games

Placeholder site for **Blorbix Games**, a small family game-dev team building Roblox and web games.

## Structure

| Path | Purpose |
|------|---------|
| `docs/index.html` | Landing page |
| `docs/impressum.html` | Legal notice (§ 5 DDG) |
| `docs/datenschutz.html` | Privacy notice (GitHub Pages hosting, no tracking) |
| `docs/style.css` | Design: night blue `#15122e`, yellow `#ffe14d`, red `#ff4d5e` |
| `docs/fonts/` | Rubik (variable, latin subset), self-hosted with its OFL licence |
| `docs/CNAME` | Custom domain for GitHub Pages |
| `test/site.test.mjs` | Checks: German, no scripts/cookies, no external resources, self-hosted font, links resolve, Impressum filled |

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

No cookies, no analytics, no third-party requests. No names, photos or locations of team members. Only GitHub's server logs see visitor IPs; the privacy page says so.

## Legal

Solytics GmbH is the provider named in the Impressum and the controller on the privacy page.
