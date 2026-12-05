# nexar.games

Placeholder site for **NEXAR Studios**, a game-dev team of young teens building Roblox and web games.

## Structure

| Path | Purpose |
|------|---------|
| `docs/index.html` | Landing page |
| `docs/impressum.html` | Legal notice (§ 5 DDG) |
| `docs/datenschutz.html` | Privacy notice (GitHub Pages hosting, no tracking) |
| `docs/CNAME` | Custom domain for GitHub Pages |
| `test/site.test.mjs` | Checks: German, no scripts/cookies, no external resources, links resolve, Impressum filled |

## Develop

```sh
npm test         # node:test, no install needed
npm run serve    # preview at http://localhost:8080
```

## Deploy

1. GitHub repo → Settings → Pages → Deploy from branch `main`, folder `/docs`.
2. Verify `nexar.games` under the account's Pages settings (Settings → Pages → Verified domains) to block domain takeover.
3. DNS: `namecheap-domain.sh github-pages nexar.games` (toolkit:namecheap).
4. Once the certificate is issued: enable "Enforce HTTPS".

## Privacy

No cookies, no analytics, no third-party requests. No names, photos or locations of team members. Only GitHub's server logs see visitor IPs; the privacy page says so.

## Open

- Impressum: fill in the responsible adult (name, postal address, e-mail). `npm test` lists it as TODO until then.
