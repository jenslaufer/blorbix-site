# blorbix.games

Details: [README.md](README.md).

## Commands

- Test: `npm test` (no dependencies)
- Preview: `npm run serve` → http://localhost:8080

## Rules

- Plain static HTML in `docs/`. No build step, no JS framework. Why: GitHub Pages serves `/docs` directly; every URL answers 200.
- No scripts, cookies, trackers, or third-party resources (fonts, CDNs). `npm test` enforces this. Why: the privacy page promises it.
- No personal data of team members beyond the Impressum: no names, photos, places, school. Why: a minor is on the team.
- Impressum names Solytics GmbH and its managing director, nobody else. Why: the company is the legal provider; its data is public already.
- DNS: only via `toolkit:namecheap` (`namecheap-domain.sh github-pages blorbix.games` or `namecheap-add-host.sh`), never raw `setHosts`. Why: setHosts replaces the whole zone.
