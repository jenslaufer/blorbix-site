# nexar.games

Details: [README.md](README.md).

## Commands

- Test: `npm test` (no dependencies)
- Preview: `npm run serve` → http://localhost:8080

## Rules

- Plain static HTML in `docs/`. No build step, no JS framework. Why: GitHub Pages serves `/docs` directly; every URL answers 200.
- No scripts, cookies, trackers, or third-party resources (fonts, CDNs). `npm test` enforces this. Why: the team is kids; the privacy page promises it.
- No personal data of the kids: no names, photos, places, school. Why: they are about 13.
- Impressum names an adult only.
- DNS: only via `toolkit:namecheap` (`namecheap-domain.sh github-pages nexar.games` or `namecheap-add-host.sh`), never raw `setHosts`. Why: setHosts replaces the whole zone.
