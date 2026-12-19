# blorbix.games

Details: [README.md](README.md).

## Commands

- Test: `npm test` (no dependencies)
- Preview: `npm run serve` → http://localhost:8080

## Rules

- Plain static HTML in `docs/`. No build step, no JS framework. Why: GitHub Pages serves `/docs` directly; every URL answers 200.
- No external scripts, no trackers, no third-party resources, no cookies. Exceptions: the inline scripts in `index.html` (newsletter), `firmen/index.html` (company requests) and `firmen/bestaetigt/index.html` (their opt-in confirmation). They only talk to our own Launch Kit endpoint. `npm test` enforces this. Why: the privacy page promises it; signing up must not need a second page.
- No personal data of team members beyond the Impressum: no names, photos, places, school. Why: a minor is on the team.
- Impressum names Solytics GmbH and its managing director, nobody else. Why: the company is the legal provider; its data is public already.
- Exception: the managing director may appear by first and last name as founder on the company, partner and legal pages (DE and EN), never with photo, place or other team members. Why: partners and companies deal with him in person (2026-12-19, Jens).
- DNS: only via `toolkit:namecheap` (`namecheap-domain.sh github-pages blorbix.games` or `namecheap-add-host.sh`), never raw `setHosts`. Why: setHosts replaces the whole zone.
