# Teil C: Monetarisierung, Retention, Plattformen, Distribution

Stand: 2026-12-09. Alle Zahlen tragen Datum und Quelle. Konfidenz: **hoch** (Primärquelle oder ≥2 unabhängige Quellen), **mittel** (eine seriöse Quelle oder konsistente Sekundärquellen), **niedrig** (Vendor-Blog, Schätzung, widersprüchlich), **spekulativ** (eigene Ableitung).

**Forschungsfrage:** Welche Monetarisierungsmodelle, Retention-Benchmarks, Plattformen und Distributionswege eignen sich belegt für ein kleines Team (Erwachsener + Minderjähriger, KI-gestützte Entwicklung), das Roblox- und Web-Spiele baut? Wie sehen die Zahlen Ende 2026 aus? Nicht im Fokus: Konsolen, AAA-Ökonomie, Rechtsberatung.

**BLUF (Kernergebnis):** Für Blorbix ist Roblox der Kanal mit dem besten Verhältnis von Reichweite zu Aufwand. Er verlangt aber Retention statt Klicks: Seit dem 15.06.2026 bewertet der Empfehlungsalgorithmus D1-, D2–7- und D8–28-Retention sowie Co-Play-Tage. Ein Thumbnail allein trägt nicht mehr. Die Monetarisierung auf Roblox ist dünn: Von 1 US-$ Spielerausgabe kommen beim Creator rund 21–27 Cent an, bei US-Spielern ab 18 in R15-Spielen bis zu rund 38 Cent. Web-Portale (Poki, CrazyGames) bringen kostenlose Reichweite, aber nur kleine Werbeerlöse, intransparente Konditionen und harte Kuratierung. Steam ist 2026 mit über 27.000 Releases überfüllt; die Next Fest im Februar 2027 ist abgesagt. Wiederholt viral gingen kurze, chaotische Koop-Spiele mit Clip-Momenten ("Friendslop") und auf Roblox wöchentlich aktualisierte Sammel- und Klau-Loops ("Grow a Garden", "Steal a Brainrot").

---

## 10. Monetarisierung

### 10.1 Modelle im Überblick

| Modell | Wo es funktioniert | Typische Mechanik | Eignung für Blorbix |
|---|---|---|---|
| Premium (Einmalkauf) | Steam, itch.io | 5–20 US-$; Friendslop-Hits bei ca. 8–20 US-$ | mittel (nur Steam/itch) |
| F2P + IAP | Mobile, Roblox, Discord, teils Web | Verbrauchsgüter, Boosts, Währung, Bundles | hoch (Roblox: Developer Products) |
| Rewarded Ads | Mobile, Web-Portale, Roblox (seit 2025) | Spieler wählt Video gegen Belohnung | hoch (Web + Roblox) |
| Interstitial/Midgame Ads | Mobile, Web-Portale | Pflichtvideo an Levelübergängen | mittel (nur Web; frequenzbegrenzt) |
| Battle Pass/Season Pass | Live-Service-Spiele aller Plattformen | Zeitlich begrenzte Belohnungsstufen | mittel, erst ab stabiler Retention |
| Kosmetik | Roblox, PC, Mobile | Skins, Effekte, Emotes, Pets | hoch (Roblox: sozial sichtbar) |
| Abos | Roblox Experience Subscriptions, Discord, Mobile | Monatliche Vorteile (VIP, tägliche Währung) | mittel |
| Game Pass (dauerhaft) | Roblox | Einmalig: 2x-Geld, VIP-Bereich, Extra-Slot | hoch |

Für Battle-Pass-Umsatzanteile fand ich keine verlässlichen öffentlichen Zahlen. Sensor Tower nennt Battle Pässe nur qualitativ als Live-Ops-Spendtreiber (Sensor Tower, *State of Mobile Gaming 2025*, über investgame.net). **Konfidenz: niedrig.**

### 10.2 Zahlerquote, Wal-Konzentration, ARPDAU/ARPPU

**Zahlerquote (payer conversion).** Die oft zitierten "1–5 %" stimmen grob. Sie hängen aber stark von Zeitfenster, Genre und Akquisekanal ab.

| Kontext | Wert | Datum / Quelle | Konfidenz |
|---|---|---|---|
| Mobile, bezahlt akquirierte Nutzer, Kauf innerhalb 30 Tagen (US iOS) | Puzzle 2,4 %, Action 1,2 %, Simulation 5,4 %, Match 4,9 %, Strategy 6,1 %, RPG 8,8 %, Casino 8,0 % | Q3 2026, AppsFlyer *Gaming app market benchmarks* | mittel-hoch |
| Mobile, tägliche Zahlerquote Top-15 % F2P | 0,8–1,2 % (RPG ca. 3 %) | GameAnalytics laut Playio-Blog (Datum unklar) | niedrig |
| Roblox, Spiele >1 Mio. MAU: Anteil Spieler, die im Jahr irgendetwas ausgaben | 3,8 % (vor zwei Jahren 4,2 %) | Aug 2025–Jul 2026, GameAnalytics *Roblox Report 2026* (via GameDev Reports, 25.09.2026) | mittel |
| Roblox plattformweit, tägliche Kaufkonversion DAU | ca. 1,25 % | Q2 2025, Newzoo (via GameDev Reports, 23.10.2025) | mittel |
| Roblox plattformweit, monatliche zahlende Nutzer | 30 Mio. (−16 % YoY) bei 138 Mio. DAU | Q3 2026, Roblox-Quartalszahlen (GamesBeat, gaming.net) | hoch |

**Wal-Konzentration.** Moloco untersuchte 2025 55 neue Mobile-Launches. Nach 10 Monaten brachten die Top-5 % der Zahler 81 % des Umsatzes in "Whale-Driven"-Titeln und 54 % in "Volume-Driven"-Titeln. Über alle Titel lagen die Top-5 % bei 48 % und die Top-10 % bei 64 % des IAP-Umsatzes (Moloco 2025, via GameDev Reports). Business of Apps nennt 70–85 % des IAP-Umsatzes durch die Top-10 % der Zahler. Belastbare Zahlen zu den Top-1 % liefert nur die akademische Studie "Many Faces of Mobile Gaming Monetization" (ACM Games, 2023): In "Hyper-Pareto"-Spielen bringen die Top-1 % über 38 % des Umsatzes. **Konfidenz: mittel.**

Roblox zeigt dieselbe Kurve, nur auf viel kleinerem Niveau. Jahresausgaben pro zahlendem Spieler liegen im Median bei 0,81 US-$, bei den Top-10 % bei 8,88 US-$ und bei den Top-1 % bei 86,36 US-$ (GameAnalytics Roblox Report 2026, Aug 2025–Jul 2026). Die Mehrheit zahlt Kleinstbeträge; wenige zahlen viel. **Konfidenz: mittel.**

**ARPDAU / ARPPU.**
- Roblox plattformweit: Bookings pro DAU 12,29 US-$ pro Quartal in Q3 2026 (−3 % YoY), also rund 0,13 US-$ pro DAU und Tag (Roblox Q3 2026 via gaming.net/GamesBeat). Newzoo maß für Q2 2025 0,14 US-$ "Daily Bookings per User". Beide Quellen passen zusammen. **Konfidenz: hoch.** Achtung: Das ist Spielerumsatz vor Plattformanteil, nicht Creator-Erlös.
- Roblox pro Spiel (GameAnalytics 2025, nur Spiele >1 Mio. MAU): ARPPU pro Tag im Median 0,72 US-$, P90 9,91 US-$. Längere Sessions gehen mit höherem ARPPU einher: Median 0,48 US-$ bei Sessions von 0–3 Minuten, 1,71 US-$ bei 19–24 Minuten. **Konfidenz: mittel** (Korrelation, kein Kausalnachweis).
- Mobile, Genre-ARPDAU: Es gibt keine verlässliche, öffentliche Genre-Tabelle von 2025/26. Vendor-Blogs nennen Hypercasual mit 0,03–0,08 US-$, Hybrid-Casual mit 0,15–0,50 US-$ und Midcore mit 0,50–2 US-$. Diese Werte widersprechen sich teils. **Konfidenz: niedrig.**
- Mobile ARPPU D90 (IAP): Casino 11,40 US-$, Midcore 9,80 US-$, Casual 7,26 US-$ (AppsFlyer *App Monetization 2026*, via Playio/GameDev Reports). **Konfidenz: mittel.**

### 10.3 Werbung: Rewarded vs. Interstitial, eCPM

| Format | eCPM US iOS | eCPM US Android | Quelle / Datum | Konfidenz |
|---|---|---|---|---|
| Rewarded Video | ca. 13,6–19,6 US-$ | ca. 9,0–16,5 US-$ | Appodeal Q4 2024, je nach Zusammenfassung (MAF, Playio) | niedrig-mittel |
| Interstitial | ca. 9,6–14,3 US-$ | ca. 9,6–14,1 US-$ | Appodeal Q4 2024 / Udonis | niedrig |
| Banner | ca. 0,4 US-$ | ca. 0,5 US-$ | Appodeal Q4 2024 (Zusammenfassung) | niedrig |
| Global (Mischwerte) | Rewarded ca. 8–18 US-$, Interstitial ca. 2,5–5 US-$ | | Playwire/MonetizeMore 2026 | niedrig |

Die Quellen bestätigen drei Muster: Rewarded hat das höchste eCPM, Interstitials liegen darunter, Banner sind fast wertlos. Tier-1-Länder (USA) liefern ein Vielfaches von Indien oder Südostasien. Eine aktuelle Q4-2025-Ausgabe des Appodeal-Reports fand ich nicht. **Gesamtkonfidenz: niedrig** (Vendor-Daten, uneinheitliche Methoden).

Web-Portale geben keine eCPMs heraus. CrazyGames erlaubt höchstens ein Midgame-Video alle 3 Minuten, maximal 2 Banner pro Screen, und Rewarded nie auf aktiven Gameplay-Screens. Vor "einer angemessenen Menge Gameplay" sind keine Ads erlaubt (CrazyGames Docs, *Ads requirements*, abgerufen 12/2026). **Konfidenz: hoch.**

### 10.4 Roblox im Detail

**Umsatzaufteilung (Creator Hub, *Earning on Roblox*, abgerufen 12/2026). Konfidenz: hoch.**

| Einnahmequelle | Creator-Anteil |
|---|---|
| Verkäufe in Robux im eigenen Spiel (Game Passes, Developer Products, Private Server, In-Experience-Items) | "generell 70 %" |
| Avatar-Items im Marketplace | 30 % |
| Echtgeld-Verkäufe (Paid Access in Landeswährung, Plugins) | "bis zu 90 %" |
| Creator Store (Modelle/Plugins) | 100 % der Nettoerlöse (die Seite widerspricht sich hier selbst) |

**DevEx-Kurs (Robux → US-$). Konfidenz: hoch.**

| Zeitraum | Kurs | Quelle |
|---|---|---|
| bis 04.09.2025 | 0,0035 US-$/Robux | PocketGamer.biz, BusinessWire (09/2025) |
| ab 05.09.2025 (+8,5 %) | **0,0038 US-$/Robux** (10.000 R$ = 38 US-$) | Roblox Creator Hub; BusinessWire 05.09.2025 |
| ab 08.06.2026, nur qualifizierte Ausgaben verifizierter US-Spieler ab 18 | **0,0054 US-$/Robux** (+42 %) | Roblox Newsroom 30.04.2026; Creator Hub *U.S. 18+ exchange rate* |

Bedingungen für den 18+-Kurs: Die Spielfiguren müssen 100 % der aktiven Spielzeit R15-Avatare (oder zulässige Custom-Rigs) sein, und R6 ist ausgeschlossen. Der Käufer muss per Gesichtsschätzung oder Ausweis als 18+ verifiziert sein. Es zählen nur Developer Products, Passes, Abos und Private Server. Roblox prüft die Spiele laufend (Creator Hub). DevEx verlangt mindestens 30.000 Earned Robux (≈114 US-$) und ein Mindestalter von 13 Jahren (Creator Hub).

**Was beim Creator ankommt (eigene Rechnung, spekulativ bis mittel):**

| Szenario | Robux für 9,99 US-$ | an Creator (70 %) | Auszahlung | Anteil am Spieler-Dollar |
|---|---|---|---|---|
| Kauf im Web/Gift Card, Standardkurs | 1.000 | 700 | 2,66 US-$ | ca. 27 % |
| Kauf in iOS/Android-App, Standardkurs | 800 | 560 | 2,13 US-$ | ca. 21 % |
| Web-Kauf, US 18+, qualifiziertes Spiel | 1.000 | 700 | 3,78 US-$ | ca. 38 % |

Grundlage: 1.000 R$ für 9,99 US-$ im Web und 800 R$ in den Mobile-Apps (Heise 12/2024; Progameguides 2026). Laut Roblox-Wiki stiegen die Preise am 06.09.2025 erneut; die aktuellen Paketgrößen konnte ich nicht primär verifizieren.

**Weitere Einnahmewege:**
- **Creator Rewards** (seit 24.07.2025) ersetzt die Engagement-Based Payouts ("Premium Payouts") und das Creator-Affiliate-Programm. *Daily Engagement Reward*: 5 R$ für jeden "Active Spender" (≥9,99 US-$ Ausgaben in 60 Tagen), der an einem Tag ≥10 Minuten im Spiel verbringt. Es zählen nur die ersten drei Spiele, die der Nutzer an dem Tag startet. *Audience Expansion Reward*: 35 % auf die ersten 100 US-$ Robux-Käufe neuer oder zurückkehrender Nutzer (≥60 Tage inaktiv), die per direktem Link oder Namenssuche kommen. Dafür braucht das Spiel im Schnitt 100 DAU. Auszahlung nach 60 Tagen Haltefrist (DevForum, *Introducing Creator Rewards*, 24.06.2025). **Konfidenz: hoch.**
- **Rewarded Video Ads**: Start im April 2025 mit Google, seit 11.11.2025 für alle berechtigten Creator. Voraussetzungen: Creator ab 13 mit ID-Verifizierung und 2FA, öffentliches Spiel mit >2.000 monatlichen Unique Visitors, ausgefüllter Maturity-Fragebogen. Nutzer unter 13 sehen keine Ads. Die Belohnung muss ein Developer Product sein, keine Robux. Ad-Erlöse fließen nicht in den Home-Algorithmus ein. Roblox empfiehlt, wahrscheinliche Zahler von Ads auszunehmen, damit Ads keine Käufe verdrängen (DevForum 11.11.2025, Update 18.02.2026). Roblox veröffentlicht keine EPM-Werte. Eine Sekundärquelle nennt anfangs "bis zu 3 % der Einnahmen". **Konfidenz: hoch** für die Regeln, **niedrig** für die Ertragshöhe.
- **Regionale Preise / Price Optimization**: Eingeführt im April 2025. Bei Creators mit Preistest stiegen die Einnahmen im Median um 4 % (Roblox-Angabe). Price Optimization setzt ≥60.000 Transaktionen in 30 Tagen voraus. Regionale Preise liegen zwischen 30 % und 100 % des Standardpreises (Roblox Newsroom 04/2025; Creator Hub *Managed pricing*). **Konfidenz: mittel** (nur Roblox-Angaben).

**Auszahlungsvolumen und Verteilung.** Über 1 Mrd. US-$ DevEx von März 2024 bis März 2025 (+31 %). Über 24.500 Creator nahmen an DevEx teil; der Median-Teilnehmer erhielt 1.575 US-$ in den 12 Monaten bis Ende 2024 (Roblox *Annual Economic Impact Report*, 09/2025). Im Kalenderjahr 2025 waren es über 1,5 Mrd. US-$ (Roblox Newsroom 30.04.2026; Tubefilter 03.09.2026). Die Top-10-Creator verdienten im Schnitt 33,9 Mio. US-$ (Sekundärquelle Outlook Respawn; nicht primär verifiziert). **Konfidenz: hoch** für die Gesamtsummen, **mittel** für die Verteilung.

**Fallbeispiel Steal a Brainrot.** Tracker schätzen die Entwicklererlöse auf ca. 11 Mio. US-$ pro Monat (August 2025) und auf 1,4–4,4 Mio. US-$ pro Monat (Oktober 2026). Die gleichzeitigen Spieler fielen um über 99 % vom Peak (Greyjournal unter Berufung auf RoWatcher/Profitable.app). Offizielle Zahlen gibt es nicht. **Konfidenz: niedrig.** Daraus folgt: Auch Megahits auf Roblox klingen schnell ab.

### 10.5 Web-Spiele: Portale, Werbung, Shops

| Portal / Weg | Konditionen | Quelle / Datum | Konfidenz |
|---|---|---|---|
| **Poki** | Standard ist ein Web-exklusiver Deal (Browser, Discord, YouTube Playables; nicht Steam oder Mobile-Stores), Laufzeit standardmäßig 5 Jahre. Umsatzbeteiligung auf "Poki-Traffic"; Erlöse aus eigenem Traffic (Suche, Bookmarks, Social, Community) behält der Entwickler. Nicht-exklusiv: einmalige Lizenzgebühr ohne Umsatzbeteiligung. Alle Werte "indikativ". | developers.poki.com *Revenue deal types* (abgerufen 12/2026) | hoch |
| Poki, Anteil auf Poki-Traffic | 50 % laut Poki SDK-/Bonus-Seite; die Bonusseite nennt 7 Jahre Exklusivität (Widerspruch zu 5 Jahren) | sdk.poki.com (Suche 12/2026) | mittel |
| **CrazyGames** | Standard nicht-exklusiv; Exklusivität gegen höhere Vergütung. Revenue Share auf SDK-Ads, Satz nicht öffentlich. In der Basic-Launch-Phase gibt es keine Ads und keinen Umsatz. IAP über Xsolla nur auf Einladung, nur für eingeloggte Nutzer. | CrazyGames Developer Terms 18.08.2025; Docs (12/2026) | hoch |
| CrazyGames, konkrete Sätze | 60 % Ads / 70 % IAP, aber nur in den Bedingungen eines GameMaker-Web-Jams 2026 | Cinevva-Guide 2026 | niedrig |
| **GameDistribution** | Satz nicht veröffentlicht; ältere Angabe: Entwickler erhält 33 % | Playgama-Blog; Medium/GameArter (undatiert) | niedrig |
| **itch.io** | "Open Revenue Sharing": Plattformanteil frei wählbar 0–100 %, Standard 10 %; Payment-Gebühren kommen hinzu | itch.io Updates (2015), itch.io Docs | hoch |
| **YouTube Playables** | Revenue Share nur als Pilot mit ausgewählten Entwicklern; Einreichung per Formular mit Warteschlange | Google Developers *Playables* (Stand 08/2025) | mittel |
| **Playgama** (Aggregator, >15 Plattformen) | Eigene Angabe: Entwickler behalten 50–90 % | PocketGamer.biz 2026 | niedrig |

**Ertragsrealität.** Ein Guide schätzt erste Web-Spiele auf 500–3.000 US-$ pro Monat, mit einem Median "nahe null" (Cinevva 2026). **Konfidenz: niedrig.** Poki hat 2025 nur 227 neue Spiele veröffentlicht (Poki *Year in Review*, 03.12.2025). Die Kuratierung ist also hart.

**Web-Shops / D2C (vor allem relevant für Mobile).** Seit der einstweiligen Verfügung im Fall Epic v. Apple (April 2025) darf Apple in den USA keine Provision auf externe Kauflinks erheben. Der Ninth Circuit hielt das vollständige Verbot im Dezember 2025 für zu weitreichend und verwies die Frage einer "angemessenen" Gebühr zurück. Google erlaubt in den USA seit 29.10.2025 Link-outs und hat eine Gebühr von bis zu ca. 20 % angekündigt (Unity-Blog, Xsolla-Blog, 2Checkout 2026). **Konfidenz: mittel**; das Verfahren läuft noch. Die Gebühr von Xsolla selbst ist nicht öffentlich.

### 10.6 Steam

- **Plattformanteil:** 30 % bis 10 Mio. US-$ Umsatz pro Spiel, 25 % von 10 bis 50 Mio. US-$, 20 % darüber. Die Stufen gelten marginal und pro Titel und seit 01.10.2018 (Wccftech/Dice 2018; Steam Page Analyzer 2026; Finalboss). Eine Änderung bis 2026 fand ich nicht. **Konfidenz: hoch.** GameDiscoverCo errechnete einen effektiven Steam-Anteil von "24 %" für 2025 (Newsletter, Paywall).
- **Preise:** Der Medianpreis der 50 meistverkauften Neuerscheinungen pro Monat (nach Stückzahl) sank von 19,50 US-$ (Feb. 2023) auf 15,64 US-$ (Okt. 2025). Nach Umsatz gereiht sank er von 23,70 auf 20,35 US-$. Treiber sind populäre Titel im Bereich 5–15 US-$ (GameDiscoverCo, 11/2025). **Konfidenz: mittel-hoch.**
- **Wishlist-Konversion:** Spiele mit ≥25.000 Wishlists bei Launch (Sept. 2024–Aug. 2025) verkauften in Woche 1 im Median das 0,15-fache der Wishlist-Zahl (inkl. organischer Käufer). Spiele über 10 US-$ kamen nur auf das 0,10-fache (GameDiscoverCo 2025, via GameDev Reports). Mehr in Abschnitt 13.

### 10.7 Discord Activities (Monetarisierung)

Über das Embedded App SDK sind Abos (pro Nutzer oder Server) sowie einmalige Käufe (dauerhaft oder verbrauchbar) möglich (Discord Docs *App Monetization*, *Implementing IAP for Activities*). Die Plattformgebühr beträgt **15 % auf die ersten 1 Mio. US-$ kumulierten Bruttoumsatz** eines Teams, danach 30 %. Das gilt seit 06.06.2024 (Discord Blog *Feast your moniteyes*; Discord Developer Support). Hinzu kommen Zahlungsgebühren, laut Sekundärquelle 6 % auf Desktop und Web (Cinevva 2026). **Konfidenz: hoch** für die 15/30 %, **niedrig** für die 6 %.

**Für eigene Spiele:**
1. **Roblox-Monetarisierung auf drei Säulen bauen:** dauerhafte Game Passes (2x-Währung, VIP, Extra-Slot), wiederholbare Developer Products mit festem Inhalt (Boosts, Kosmetik, Extra-Leben). Keine bezahlten Zufallsitems und kein Bezahlen fürs Überspringen künstlicher Wartezeiten, siehe rote Linien in Teil B §6 und Teil D §15 und ab 2.000 monatlichen Besuchern Rewarded Video. Die Ad-Belohnung muss ein Developer Product sein. Wahrscheinliche Zahler per API von Ads ausnehmen.
2. **Mit realistischen Zahlen kalkulieren:** Rund 21–27 Cent pro Spieler-Dollar, Median-Spieler zahlen unter 1 US-$ pro Jahr, etwa 4 % zahlen überhaupt. Ein Spiel mit 1.000 DAU bei 0,13 US-$ Plattform-Bookings pro DAU und Tag ergibt grob 130 US-$ Spielerumsatz pro Tag, davon etwa 27–35 US-$ beim Creator (spekulativ; der Plattformschnitt ist durch Top-Spiele verzerrt).
3. **Avatare von Anfang an auf R15 stellen** ("R15 Only" in den Avatar-Einstellungen). Das kostet nichts und hält den 42-%-Aufschlag für verifizierte US-Spieler ab 18 offen.
4. **Creator Rewards aktiv nutzen:** Eigene Share-Links in Discord, YouTube und TikTok verteilen. Neue Spieler, die über direkten Link oder Namenssuche kommen, bringen 35 % Bonus auf ihre ersten Käufe, sobald das Spiel 100 DAU erreicht.
5. **Web-Spiele zuerst nicht-exklusiv bei CrazyGames testen** (Basic Launch liefert kostenlose Retention-Daten). Poki-Exklusivität (5 Jahre, Web inkl. Discord/YouTube Playables) nur für einen Titel eingehen, der Web-first bleiben soll.
6. **Ads im Web nur an natürlichen Pausen zeigen** (Level-Ende, Tod) und Rewarded-Angebote nie mit einem Midgame-Ad koppeln. Portale lehnen sonst ab, und Spieler springen ab.

### Quellen

- Roblox Creator Hub, *Turn your creativity into income on Roblox* (Umsatzanteile, DevEx 0,0038, Mindestwerte), https://create.roblox.com/docs/production/earning-on-roblox (abgerufen 12/2026). Primärquelle.
- Roblox Creator Hub, *U.S. 18+ exchange rate* (0,0054, Bedingungen), https://create.roblox.com/docs/production/monetization/18-plus-devex-rate (abgerufen 12/2026). Primärquelle.
- Roblox Newsroom, Vlad Loktev, *Roblox fuels high-fidelity games for over-18 players, increases qualifying DevEx rate 42%*, 30.04.2026, https://about.roblox.com/newsroom/2026/04/roblox-fuels-high-fidelity-games-over-18-players-increases-qualifying-devex-rate-42. Primärquelle; nennt 1,5 Mrd. US-$ DevEx 2025.
- Tubefilter, *Roblox hikes developer earnings by 42%…*, 01.05.2026, https://www.tubefilter.com/2026/05/01/roblox-hikes-developer-earnings-by-42-but-only-if-they-make-games-aimed-at-adults/. Fachpresse; Kurs 0,005396.
- PocketGamer.biz, *Roblox creators will now earn 8.5% more from Developer Exchange* (09/2025), https://www.pocketgamer.biz/roblox-creators-will-now-earn-85-more-from-developer-exchange; BusinessWire 05.09.2025, https://www.businesswire.com/news/home/20250905587466/en. DevEx-Erhöhung auf 0,0038.
- Roblox DevForum, *Introducing Creator Rewards*, 24.06.2025, https://devforum.roblox.com/t/introducing-creator-rewards-earn-more-by-growing-the-community/3777628. Primärquelle.
- Roblox DevForum, *Rewarded Video ads are now available to all ads eligible creators*, 11.11.2025 (Update 18.02.2026), https://devforum.roblox.com/t/rewarded-video-ads-are-now-available-to-all-ads-eligible-creators/4063278. Primärquelle.
- Roblox Newsroom, *Roblox launches regional pricing for in-experience items*, 04/2025, https://about.roblox.com/newsroom/2025/04/roblox-launches-regional-pricing-for-in-experience-items; Creator Hub *Managed pricing*, https://create.roblox.com/docs/production/monetization/managed-pricing.
- Roblox Newsroom, *Annual Roblox Economic Impact Report*, 09/2025, https://about.roblox.com/newsroom/2025/09/roblox-annual-economic-impact-report. Primärquelle (DevEx-Median 1.575 US-$).
- Tubefilter, *Roblox paid creators $1.5 billion in 2025*, 03.09.2026, https://tubefilter.com/2026/09/03/roblox-creator-earnings-2025-usa-gdp-game-item-sales.
- GamesBeat, *Roblox grows revenues in Q3 by 16%…*, 10/2026, https://gamesbeat.com/roblox-grows-revenues-in-q3-by-16-but-stock-falls-in-after-hours-trading/; gaming.net, *Roblox Q3 revenue rises 16% as bookings fall 12%*, https://gaming.net/roblox-q3-revenue-rises-16-as-bookings-fall-12-to-1-7-billion. Q3-2026-Kennzahlen.
- GameDev Reports (Dmitriy Byshonkov), *Newzoo: Roblox as a Platform in 2025*, 23.10.2025, https://gamedevreports.substack.com/p/newzoo-roblox-as-a-platform-in-2025. Newzoo-Daten (DBPU 0,14 US-$, Konversion 1,25 %).
- GameDev Reports, *GameAnalytics: Key Roblox… (2026 Roblox report)*, 25.09.2026, https://gamedevreports.substack.com/p/gameanalytics-key-roblox-and-roblox; GameAnalytics, *2025 Roblox Report*, https://www.gameanalytics.com/cn/reports/2025-roblox-report. Branchenanalytics (SDK-Daten, Spiele >1 Mio. MAU).
- AppsFlyer, *Gaming app market benchmarks for Q3 2026*, https://www.appsflyer.com/?p=549948. Attributionsanbieter; CPI, Retention, IAP-Konversion.
- GameDev Reports, *Moloco: Mobile Games in 2025*, https://gamedevreports.substack.com/p/moloco-mobile-games-in-2025. Wal-Konzentration.
- ACM Games, *The Many Faces of Mobile Gaming Monetization* (2023), https://games.acm.org/the-many-faces-of-mobile-gaming-monetization. Akademisch; Top-1 % >38 %.
- Business of Apps, *70–85% of IAP revenue… top 10% of paying players*, https://businessofapps.com/?p=98620.
- Appodeal, *Quarterly Mobile eCPM Report Q4 2024*, https://appodeal.com/wp-content/uploads/2025/03/Quarterly_Mobile_eCPM_Report_-_Q4_2024.pdf; Zusammenfassungen MAF https://maf.ad/en/blog/mobile-ads-ecpm/, Playio https://blog.playio.co/mobile-game-ecpm-benchmarks-2026. Vendor-Daten.
- Playio, *ARPDAU benchmarks* und *ARPPU mobile games*, https://blog.playio.co/arpdau-benchmarks-mobile-games, https://blog.playio.co/arppu-mobile-games. Vendor-Blog, niedrig.
- CrazyGames Docs, *Ads requirements*, https://docs.crazygames.com/requirements/ads/; *In-game purchases*, https://docs.crazygames.com/sdk/in-game-purchases/; Developer Terms 18.08.2025, https://files.crazygames.com/documents/developer_terms_20250818.pdf. Primärquellen.
- Poki for Developers, *Revenue deal types*, https://developers.poki.com/guide/revenue-deal-types (abgerufen 12/2026); Poki SDK, https://sdk.poki.com/bonus. Primärquellen.
- Playgama, *Poki vs CrazyGames vs GameDistribution: revenue share compared*, https://playgama.com/blog/business-faqs/poki-vs-crazygames-vs-gamedistribution-revenue-share/. Wettbewerber-Blog, niedrig.
- Cinevva, *Web game monetization* und *Publish on CrazyGames* (2026), https://app.cinevva.com/guides/web-game-monetization. Guide, niedrig.
- itch.io, *Introducing open revenue sharing* (2015), https://itch.io/updates/introducing-open-revenue-sharing. Primärquelle.
- Google Developers, *YouTube Playables monetization*, https://developers.google.com/youtube/gaming/playables/reference/monetization. Primärquelle.
- Unity Blog, *Why go D2C now: the mobile game webshop business case*, https://unity.com/blog/mobile-game-webshop-business-case; Xsolla Blog, *Epic v Apple update*, https://xsolla.com/blog/epic-v-apple-update. Interessengeleitet (Anbieter).
- Wccftech, *Valve updates revenue share tiers* (2018), https://wccftech.com/valve-updates-revenue-share-tiers/; Steam Page Analyzer, *Steam revenue share explained* (2026), https://www.steampageanalyzer.com/blog/steam-revenue-share-explained.
- GameDiscoverCo, *Are Steam game prices dropping?* (11/2025), https://newsletter.gamediscover.co/p/are-steam-game-prices-dropping-and. Marktanalyst.
- Discord Blog, *Feast your moniteyes on today's exciting developer updates* (06/2024), https://discord.com/blog/feast-your-moniteyes-on-todays-exciting-developer-updates; Discord Docs, *App monetization*, https://docs.discord.com/developers/platform/app-monetization. Primärquellen.
- Heise, *Roblox verteuert In-App-Käufe* (12/2024), https://heise.de/-10186385; Progameguides, *How much do Robux cost? 2026*. Robux-Pakete.
- Greyjournal, *How much does Steal a Brainrot make*, https://greyjournal.net/how-much-does-steal-a-brainrot-make/. Schätzung, niedrig.

---

## 11. Retention-Metriken

### 11.1 Definitionen (wichtig für Vergleichbarkeit)

- **D1/D7/D30 (klassisch):** Anteil einer Install- bzw. Erstspiel-Kohorte, der *genau* an Tag 1, 7 oder 30 wieder spielt. GameAnalytics nutzt diese "classic retention". **Rolling Retention** (an Tag N *oder später* aktiv) ergibt höhere Werte. Zahlen aus beiden Methoden nicht mischen.
- **Kohortenquelle:** AppsFlyer misst *bezahlt akquirierte* Nutzer. GameAnalytics misst alle Nutzer von SDK-Spielen, beim Roblox-Report nur Spiele mit >1 Mio. MAU. Roblox-Benchmarks vergleichen mit "ähnlichen Experiences" ab 100 DAU. Kleinere Spiele liegen also meist *unter* den veröffentlichten Medianen.
- **Stickiness:** DAU/MAU. Werte über 20 % gelten als Faustregel für "gesund". Belegt ist das nur für PC (siehe unten).
- **D28 vs. D30:** GameAnalytics nutzte 2025 D28 und 2026 D30. Roblox' Algorithmus misst seit 06/2026 D1, D2–7 und D8–28.

### 11.2 Benchmarks nach Plattform

**Mobile (alle Genres).**

| Metrik | Median | Top 25 % | Top 10 % | Quelle / Daten | Konfidenz |
|---|---|---|---|---|---|
| D1 | ca. 22 % | knapp >30 % | ca. 40 % | GameAnalytics 2026 Report (Daten 2025), via GameDev Reports 04.06.2026 und Mixpanel | mittel |
| D7 | knapp <4 % (3,4–3,9 %) | 6–7 % | 11–12 % | dito | mittel |
| D30 | 0,69–0,79 % | 1,6–1,8 % | – (Top 1 %: 13–15 %) | dito | mittel |
| D1 (2024) | – | 26,5–27,7 % (iOS 31–33 %, Android 25–27 %) | – | GameAnalytics 2025 Report (Daten 2024) | mittel |
| D1 alle Genres | Ø 27 % | – | Top-Spiele 40–50 % | Adjust *Gaming App Insights 2026* (Daten 2025) | mittel |

Der D1-Median von ca. 22 % passt schlecht zum Top-Quartil von "knapp über 30 %" bei einem D7-Median unter 4 %. Das deutet auf eine sehr breite Verteilung und viele Hobby-Titel im SDK-Sample hin. Retention sank 2025 erneut (GameAnalytics).

**Mobile nach Genre (bezahlte Nutzer, USA, Q3 2026, AppsFlyer).**

| Genre | D1 iOS | D1 Android | D7 iOS | D7 Android |
|---|---|---|---|---|
| Puzzle | 34,1 % | 29,2 % | 14,1 % | 11,1 % |
| Match | 33,3 % | 29,9 % | 14,0 % | 11,6 % |
| Sports | 33,5 % | 26,3 % | 13,7 % | 9,8 % |
| RPG | 33,3 % | 29,3 % | 12,1 % | 10,1 % |
| Action | 32,8 % | 23,5 % | 9,5 % | 5,8 % |
| Simulation | 32,0 % | 23,2 % | 9,9 % | 5,9 % |
| Strategy | 29,2 % | 25,8 % | 10,0 % | 8,4 % |
| Casino | 28,7 % | 24,8 % | 11,3 % | 9,0 % |
| Hypercasual | 28,2 % | 22,7 % | 6,5 % | 5,0 % |

Die Werte liegen höher als die GameAnalytics-Mediane. Grund: Das AppsFlyer-Sample besteht aus kommerziell skalierten Titeln mit UA-Budget. Durchgängig gilt: iOS liegt über Android, und Puzzle/Match halten D7 am besten. Arcade-Spiele führen bei D1, fallen aber langfristig ab; Board-, Card-, Puzzle- und Casino-Spiele halten mittel- und langfristig am besten (GameAnalytics 2025, qualitativ). **Konfidenz: mittel-hoch.**

**PC (GameAnalytics 2026 Report, Daten 2025, 3.582 Spiele mit ≥100 MAU).** D1 Top 25 %: 15–16 %. D30 Top 10 %: ca. 2,5 %; Top 1 %: ca. 10 %. Stickiness DAU/MAU: Median 4–5 %, Top 10 % 13–15 %, Top 1 % knapp unter 40 %. **Konfidenz: mittel.**

**Roblox (GameAnalytics Roblox Report 2026, Aug 2025–Jul 2026, 500+ Spiele mit >1 Mio. MAU).**

| Metrik | Median | Top 1 % |
|---|---|---|
| D1 | 10,3 % | 22,2 % |
| D7 | 1,6 % | 9,1 % |
| D30 | 0,5 % | 4,7 % |

Ältere Werte aus dem GameAnalytics Roblox Report 2025 (Daten 2025) zeigen einen Zusammenhang zwischen Session-Länge und Retention:

| Ø Session-Länge | D1 (Median) | D7 | D30 | ARPPU (Median) |
|---|---|---|---|---|
| 0–3 min | 4,3 % | 0,41 % | 0,13 % | 0,48 US-$ |
| 7–12 min | 7,9 % | 0,90 % | 0,24 % | 0,77 US-$ |
| 19–24 min | 11,5 % | 1,61 % | 0,46 % | 1,71 US-$ |
| 25+ min | 10,8 % | 1,82 % | 0,50 % | 2,12 US-$ |

Spiele, die Spieler über die ersten Minuten hinaus halten, haben 2–3-mal bessere Retention und höhere Zahlungsbereitschaft. Das ist eine Korrelation; auch das Genre spielt hinein. **Konfidenz: mittel.**

Roblox' eigenes Analytics-Beispiel zeigt einen D1-Benchmark von 12,4 % (50. Perzentil) bis 24,1 % (90. Perzentil) für ähnliche Experiences. Es ist ausdrücklich ein Beispiel, kein Zielwert (Creator Hub, *Retention analytics*). Roblox veröffentlicht keine Genre-Benchmarks; im Dashboard sieht man sie erst ab 100 DAU. **Konfidenz: hoch** (für die Methode).

Roblox-Retention liegt deutlich unter Mobile. Das ist plausibel: Wechselkosten sind null, und die Plattform liefert ständig neue Spiele. Ein Roblox-Spiel mit 15 % D1 ist überdurchschnittlich; dasselbe Spiel auf Mobile wäre schwach.

**Web-Portale.** CrazyGames nennt als "Erfolg" in der Basic Launch eine durchschnittliche Spielzeit von 10+ Minuten, D1 von 10–15 % und 80 %+ Konversion (Klick → Spielstart). Dazu gehören Ladezeiten unter 10 s und Builds unter 20 MB. Ab 23.11.2026 kommt die CTR hinzu; "stark" heißt Top 20 % der Kategorie (CrazyGames Docs, *Basic Launch metrics*). **Konfidenz: hoch.**

### 11.3 Session-Länge, Sessions pro Tag, Spielzeit

| Plattform | Session-Länge | Sessions/Tag | Spielzeit/Tag | Quelle / Datum |
|---|---|---|---|---|
| Mobile (2024) | Median 5–6 min, Top 25 % 8–9 min | Ø 4 (Midcore 6–7) | Median 22 min | GameAnalytics 2025 Report |
| Mobile (2025) | Top 25 % ca. 5,2 min, Top 10 % ca. 8 min | Top 25 % 5,3–5,7 | Top 25 % 22–24 min | GameAnalytics 2026 Report |
| PC (2025) | Median 18 min | Median 1,65–1,7 | Median 32–33 min | GameAnalytics 2026 Report |
| Roblox, pro Spiel | Median 9,8 min (Top 1 %: 21,1 min) | Median 1,56 Öffnungen | Median-Spieler 22,4 min (plattformweit) | GameAnalytics Roblox 2026 |
| Web (Umfrage) | 11–20 min pro Sitzung, 2–3 Spiele je Sitzung | 37 % spielen mehrmals täglich | – | Poki *State of Web Gaming 2026* (n=2.000 US/UK, Mai 2026) |
| Web (CrazyGames) | US-Browser-Sitzung Ø 30 min (über mehrere Spiele) | Werktags 22 % mehr Traffic als am Wochenende | – | CrazyGames-Studie, Mai 2025–Mai 2026 (Outlook Respawn 23.05.2026) |

Die Mobile-Zahlen 2024 und 2025 widersprechen sich bei der Session-Länge: Der Median 2024 liegt über dem Top-Quartil 2025. Vermutlich änderte sich die Methode. **Konfidenz: niedrig** für den Jahresvergleich.

**Stickiness (DAU/MAU).** Belegt ist nur PC (Median 4–5 %). Für Mobile nennen Guides 10–25 %, für Casual 10–15 % und "über 20 % gesund", jeweils ohne Primärdaten. **Konfidenz: niedrig.** Eine allgemeine App-Benchmark nennt 14,1 % Median und 20,1 % Top-Quartil (MWM-Glossar). Für Roblox fand ich keine öffentliche Stickiness pro Spiel.

### 11.4 Warum Retention auf Roblox gleichzeitig Distribution ist

Seit 15.06.2026 bewertet "Recommended For You" ein 28-Tage-Fenster statt 7 Tagen. Die Signale sind Spielzeit, Spieltage, qualifizierte Sessions, **intentionale Co-Play-Tage**, Kauftage und ausgegebene Robux, jeweils für D1, D2–7 und D8–28. Die "Qualified Play-Through Rate" entfiel; neu sind Play-Through-Rate und First-Play-Bounce-Rate (DevForum, 15.06.2026; Roblox Newsroom, John Ciancutti, 15.06.2026). Es zählen nur Nutzer, die organisch über "Recommended For You" kamen. Erstbesuche über Ads zählen nicht (Creator Hub, *Discovery FAQ*). **Konfidenz: hoch.**

**Für eigene Spiele:**
1. **Ziele für Roblox realistisch setzen:** D1 ≥12 % (über Median), D7 ≥3 %, Ziel-Session ≥15 Minuten. Ab 100 DAU die Similar-Experience-Benchmarks im Dashboard nutzen statt Mobile-Zahlen.
2. **Die ersten 60 Sekunden optimieren** (First-Play-Bounce-Rate ist ein Ranking-Signal): kein langes Laden, sofort sichtbares Ziel, erster Reward in unter einer Minute, kein Menü vor dem Spielen.
3. **D2–7- und D8–28-Schleifen einbauen:** Wachstums- und Timer-Mechaniken (Pflanzen, Eier, Brutzeiten) ohne Bezahl-Skip, wöchentliche Updates und Events zu festen Zeiten. Login-Rewards nur ohne Verlust bei verpasstem Tag (kein Streak-Bruch-Druck) und abschaltbar, wie es der DFA-Entwurf für Spiele mit Minderjährigen vorsieht (Teil B §6, §9). Belohnt wird "morgen zurückkommen", bestraft wird "nicht zurückkommen" nie.
4. **Gemeinsames Spielen messbar belohnen** ("intentional co-play days" ist ein Signal): Freunde-Boni, Koop-Aufgaben, gemeinsame Basen, Handel. Bei Kindern mit eingeschränktem Chat über Emotes, Pings und Gesten lösen.
5. **Web-Spiele auf die CrazyGames-Basic-Launch-Ziele bauen:** Build unter 20 MB, Laden unter 10 s, 10+ Minuten Spielzeit, D1 10–15 %. Fällt ein Prototyp deutlich darunter, iterieren oder verwerfen.
6. **Retention mit einem Tool selbst messen**, das klassische D1/D7/D30 liefert (Roblox Analytics, GameAnalytics), und Zahlen immer mit Methode und Datum dokumentieren.

### Quellen

- GameDev Reports, *GameAnalytics: Mobile and PC Game Benchmarks in 2026*, 04.06.2026, https://gamedevreports.substack.com/p/gameanalytics-mobile-and-pc-game; Original-PDF https://investgame.net/wp-content/uploads/2026/01/2026-01-27-2026-mobile-pc-benchmarks_compressed.pdf. Branchenanalytics (16.262 Mobile- und 3.582 PC-Spiele).
- GameDev Reports, *GameAnalytics: Mobile gaming benchmarks in 2025*, 17.02.2025, https://gamedevreports.substack.com/p/gameanalytics-mobile-gaming-benchmarks. 11.600 Apps, Daten 2024.
- Mixpanel, *Mobile gaming benchmarks 2026*, https://mixpanel.com/blog/mobile-gaming-benchmarks-2026/. Sekundär; D1-Median 22 %.
- AppsFlyer, *Gaming app market benchmarks Q3 2026*, https://www.appsflyer.com/?p=549948. Primärdaten eines Attributionsanbieters.
- Adjust, *Gaming App Insights 2026*, https://www.adjust.com/blog/gaming-app-insights-2026/; via GameDev Reports https://gamedevreports.substack.com/p/adjust-gaming-app-insights-report. Attributionsanbieter.
- GameDev Reports, *GameAnalytics Roblox Report 2026*, 25.09.2026, https://gamedevreports.substack.com/p/gameanalytics-key-roblox-and-roblox; GameAnalytics, *2025 Roblox Report*, https://www.gameanalytics.com/cn/reports/2025-roblox-report.
- Roblox Creator Hub, *Retention analytics*, https://create.roblox.com/docs/production/analytics/retention; DevForum *Analytics: Similar experience benchmarks*, https://devforum.roblox.com/t/analytics-similar-experience-benchmarks-broader-access/2210285. Primärquellen.
- Roblox DevForum, *Recommended For You Algorithm Improvements That Better Value Long-Term Retention*, 15.06.2026, https://devforum.roblox.com/t/recommended-for-you-algorithm-improvements-that-better-value-long-term-retention/4684575. Primärquelle.
- Roblox Newsroom, *Optimizing discovery so great games reach millions of players*, 15.06.2026, https://about.roblox.com/newsroom/2026/06/optimizing-discovery-great-games-reach-millions-players-roblox. Primärquelle.
- Roblox Creator Hub, *Discovery FAQ*, https://create.roblox.com/docs/en-us/discovery-faq. Primärquelle.
- CrazyGames Docs, *Basic Launch metrics*, https://docs.crazygames.com/resources/basic-launch-metrics/. Primärquelle.
- Poki, *The 2026 State of Web Gaming Report* (Will Freeman, Atomik Research), 25.06.2026, https://poki.com/blog/state-of-web-gaming-report-2026. Von Poki beauftragt, interessengeleitet.
- Outlook Respawn, *Hypercasual and puzzle titles dominate 99% of web browser gaming*, 23.05.2026, https://respawn.outlookindia.com/gaming/gaming-news/hypercasual-and-puzzle-titles-dominate-99-of-web-browser-gaming. Sekundär, CrazyGames-Daten.
- MWM, *DAU/MAU glossary*, https://mwm.ai/glossary/dau-mau; Playio, *DAU/MAU ratio*, https://blog.playio.co/what-is-mau-dau-mau-ratio-mobile-games. Niedrig.

---

## 12. Plattformen

### 12.1 Überblick: Welcher Spieltyp passt wohin

| Plattform | Größe / Lage (datiert) | Was funktioniert | Einstiegshürde | Monetarisierung | Eignung Blorbix |
|---|---|---|---|---|---|
| **Roblox** | 138 Mio. DAU (Q3 2026, −9 % YoY); Peak 151 Mio. (Q3 2025) | Social/Roleplay, Simulatoren/Tycoons, Sammel- und Klau-Loops, Survival-Horror, Obbys, Koop | niedrig (gratis, Luau, Assets) | Robux-IAP, Ads, Creator Rewards; Creator-Anteil ca. 21–38 % | **sehr hoch** |
| **Web-Portale** (Poki, CrazyGames) | Poki >100 Mio. MAU (Eigenangabe 2026); CrazyGames 50–60 Mio. (Eigenangabe) bzw. ca. 35 Mio. (Semrush) | Hypercasual, Puzzle, .io-Multiplayer, Dress-up, kurze Sessions, sofort spielbar | mittel (Kuratierung, SDK, QA) | Ad-Revenue-Share, selten IAP | **hoch** |
| **itch.io** | Nische, Jam- und Indie-Community | Experimente, Jams, Demos | sehr niedrig | Pay-what-you-want, 0–100 % Plattformanteil | mittel (Testfeld) |
| **Discord Activities** | Apps/Activities von >25 % der Discord-MAU genutzt (Discord GDC 2026, sekundär) | Party-, Zeichen-, Quiz- und Koop-Spiele für 3+ Freunde | mittel (SDK, CSP-Proxy, eigener Server) | IAP/Abos, 15 % Gebühr bis 1 Mio. US-$ | mittel |
| **Mobile** (iOS/Android) | 2025: ca. 190.000 neue Spiele, nur ca. 2.500 mit >500.000 Downloads | Puzzle/Match, Hybrid-Casual, Strategy, RPG | hoch (UA-Kosten, Store-Policies) | IAP + Ads | niedrig (ohne UA-Budget) |
| **Steam** | 2026 bis 18.11.: 27.286 Releases (SteamDB) | Koop/Friendslop, Sim/Management, Roguelikes, Horror | mittel (100 US-$ Gebühr, Marketing) | Premium, 30 % Plattformanteil | mittel (später) |

### 12.2 Roblox im Detail

**Größe und Trend.**
- DAU: 151 Mio. (Q3 2025, Rekord) → 144 Mio. (Q4 2025) → 132 Mio. (Q1 2026) → 138 Mio. (Q3 2026, −9 % YoY). Stunden 34 Mrd. (−15 % YoY), Bookings 1,697 Mrd. US-$ (−12 % YoY), Umsatz 1,572 Mrd. US-$ (+16 %). Prognose Q4 2026: Bookings −10 bis −15 % (GamesBeat, gaming.net, Securities.io; 29.10.2026). **Konfidenz: hoch.**
- Interpretation (**spekulativ**): Der Rückgang 2026 folgt aus der Normalisierung nach dem Hype-Sommer 2025 und der Altersprüfungs-Pflicht für Chat seit Januar 2026.
- Rekord-CCU: 47,3 Mio. gleichzeitig während des "Admin War" am 23.08.2025 (Tubefilter, PocketGamer.biz). Steal a Brainrot erreichte am 07.10.2025 25,4 Mio. CCU, der Rekord für ein Einzelspiel (PocketGamer.biz). Grow a Garden lag im Juni und August 2025 bei ca. 21–22 Mio. **Konfidenz: hoch.**

**Altersstruktur.** Die Daten sind schwer vergleichbar, weil Roblox 2026 von Selbstauskunft auf Altersprüfung umstellte.

| Zeitpunkt | Unter 13 | 13–17 | 18+ | Basis | Quelle |
|---|---|---|---|---|---|
| Q2 2025 | ca. 36 % | 13+: ca. 64 % | | Selbstauskunft, alle DAU | Statista/Roblox-Berichte (sekundär) |
| Feb. 2026 | 35 % | 38 % | 27 % | nur altersgeprüfte DAU | Roblox Newsroom, *Moving beyond self-reported age*, 02/2026 |
| Q3 2026 | – | – | 29 % global, 37 % USA | nur altersgeprüfte DAU (64 % aller DAU geprüft) | Q3-2026-Shareholder-Letter, via Securities.io |

Rund zwei Drittel der geprüften Nutzer sind also 13+. Die Altersgruppe 13–17 ist die größte Einzelgruppe. Roblox treibt aktiv Inhalte für Ältere voran (18+-DevEx, "Standout Games", High-Fidelity). **Konfidenz: mittel** (Prüf-Sample nicht repräsentativ).

**Altersprüfung und Chat.** Seit Januar 2026 ist eine Altersprüfung weltweit Pflicht für Chat. Es gibt sechs Altersgruppen (unter 9, 9–12, 13–15, 16–17, 18–20, 21+); Chat ist nur innerhalb der eigenen oder angrenzender Gruppen möglich. Ab 13 lässt sich das per "Trusted Connections" erweitern (Roblox Newsroom 01/2026; DevForum). Creator berichteten anekdotisch von Traffic-Einbußen. **Konfidenz: hoch** (Regel), **niedrig** (Effekt).

**Genres.** Newzoo zählte tägliche Besuche (Q1 2021–Q2 2025): Roleplay & Avatar Sim 116 Mio., Simulation 110 Mio., Platformer (Obbys) 70 Mio., Survival 70 Mio., Action 59 Mio. (Newzoo via GameDev Reports, 10/2025). 80 % der Nutzer spielen auch auf Mobile. **Konfidenz: mittel.**

Hits 2025/26:
- **Grow a Garden** (2025): Von einem 16-Jährigen in wenigen Tagen gebaut, dann von Splitting Point mit wöchentlichen Updates betrieben. Laut GamesBeat-Interview gab es 1,3 Mio. TikTok-Videos mit #growagarden. Am schnellsten bis 1 Mrd. Besuche. Ein Analyst (TD Cowen) äußerte Bot-Verdacht; Roblox widersprach (Fortune 30.07.2025; GamesBeat).
- **Steal a Brainrot** (2025): Sammeln plus Stehlen von Meme-Figuren ("Italian Brainrot"), Basis verteidigen, Geld-Loop. CCU-Rekord, später über 99 % Rückgang (Schätzungen, siehe 10.4).
- **99 Nights in the Forest** (Koop-Survival-Horror), **RIVALS** (Shooter), **Fish It!**, 2026 **Grow a Garden 2**, **Animal Hospital**, **Kick a Lucky Block** (Roblox-Angabe zu Aufsteigern; Rangfolgen aus Blogs, **niedrig**).

Muster der Hits (Interpretation, **mittel**): einfacher Kern-Loop (sammeln → wachsen lassen → verkaufen/stehlen), soziale Sichtbarkeit (anderer Spieler' Basis sehen und plündern), Seltenheitsstufen mit Meme-Faktor, Timer-Mechaniken für Wiederkehr, wöchentliche Updates und Live-Events.

**Konzentration und Chancen für neue Spiele.** Laut Roblox (Q2-2026-Letter) halten die Top-10-Spiele ca. 20 % der Stunden, vor drei Jahren waren es 30 %. Spiele außerhalb der Top 10 wuchsen um 25 % YoY. Im August 2026 waren 28 % der Top 100 (nach Stunden) jünger als 90 Tage. Gegenposition: Laut Newzoo/GEEIQ dominieren 2026 vor allem langlebige Live-Service-Spiele. Ein Tracker zählte im Mai/Juni 2026 47,7 % der Spieler in den Top 100 (ROLearn). **Konfidenz: mittel** (Firmenangaben vs. Dritte).

**Discovery-Algorithmus.** Siehe 11.4 und 13.5. Kern: Retention über 28 Tage, PTR und Bounce nach dem Klick, Co-Play. Ad-Traffic zählt nicht für RFY. Seit 2026 gibt es die Home-Sektion "Standout Games" für "neuartige" Spiele (Roblox Newsroom 30.04.2026).

### 12.3 Web (Browser, Portale, itch.io)

- **Poki:** 625 Mio. Spieler 2025, 100 Mio. pro Monat, 11,1 Mrd. Gameplays, 1.018 Spiele mit >1 Mio. Plays, 227 neue Releases, 65 Mitarbeitende (Poki *2025 Year in Review*, 03.12.2025). Selbstauskunft, **mittel**.
- **CrazyGames:** zweistufig. *Basic Launch* läuft 7–21 Tage ohne Ads und braucht mindestens 500 Plays. Danach entscheidet CrazyGames über den *Full Launch* mit Monetarisierung (Docs). Laut eigener Studie entfielen 78,8 % der Spielzeit auf Hypercasual und 20,6 % auf Puzzle (Mai 2025–Mai 2026). Die Genre-Zuordnung ist unklar; .io- und Multiplayer-Spiele sind vermutlich eingerechnet (**niedrig**).
- **Friktion tötet:** 46 % der Web-Spieler haben ein Mobile-Spiel wegen langer Ladezeit abgebrochen, 28 % wegen der Downloadgröße (Poki-Umfrage 2026). 62 % kauften oder luden später ein Spiel, das sie im Web entdeckt hatten. Das stützt Web als Trichter für andere Plattformen.
- **itch.io:** Gut für Game Jams, Prototypen und Community-Feedback. Die Reichweite ist klein, die Kosten sind null.
- **YouTube Playables:** noch Pilot. Zugang nur per Formular, Revenue Share für Ausgewählte.

### 12.4 Mobile (iOS/Android)

- **UA-Kosten (CPI, Q3 2026, AppsFlyer):** USA iOS: Hypercasual 1,96 US-$, Simulation 4,23 US-$, Action 5,06 US-$, Puzzle 9,48 US-$, Strategy 18,45 US-$, Match 21,63 US-$, Casino 24,45 US-$. Android liegt etwa bei der Hälfte, Indien bei Cent-Beträgen. Adjust nennt für 2025 einen globalen Durchschnitts-CPI von 0,56 US-$ (+30 %) und für Nordamerika 1,68 US-$ (+31 %). **Konfidenz: mittel-hoch** (zwei Anbieter, verschiedene Samples).
- **Markt:** 2025 IAP ca. 82 Mrd. US-$ (+1 %). Die Top 1 % der Publisher erzielten 92,5 % des IAP-Umsatzes (Sensor Tower *State of Gaming 2026*). Von ca. 190.000 neuen Mobile-Spielen 2025 überschritten nur ca. 2.500 die Marke von 500.000 Downloads (PocketGamer.biz 2026). **Konfidenz: mittel-hoch.**
- **Folgerung:** Ohne UA-Budget und LTV > CPI ist Mobile für ein Zwei-Personen-Team ein Lotteriespiel. Roblox-Spiele erreichen Mobile-Nutzer ohnehin: 80 % der Roblox-Nutzer sind mobil (Newzoo).

### 12.5 Steam

- **Releases:** 2023: 14.111; 2024: 18.558; 2025: 19.008–19.112 (SteamDB-Stand 12/2025). Davon hatten 9.327 Spiele weniger als 10 Reviews (PC Gamer, GamingOnLinux 12/2025). Ein späterer SteamDB-Stand (18.11.2026) nennt 21.185 für 2025, vermutlich durch nachgetragene Einträge. **2026 bis 18.11.: 27.286 Releases**, Monatsspitze 3.738 (GamingOnLinux nach SteamDB). Die "~19k+/Jahr" aus der Aufgabenstellung sind damit für 2026 überholt. **Konfidenz: hoch** (Größenordnung), **mittel** (exakte Zahl).
- **Next Fest:** Valve hat die Next Fest im **Februar 2027 abgesagt**. Grund ist ein Rückstau bei Build-Reviews durch die Flut an Einreichungen, die laut Berichten oft KI-generiert sind. Ein Update ist für Anfang 2027 angekündigt; ein neuer Termin steht nicht fest (Game Developer, 01.12.2026). **Konfidenz: hoch.**
- **Wishlist-Mechanik:** siehe 13.4.

### 12.6 Discord Activities

Activities sind Web-Apps im iframe, die per Embedded App SDK in Voice-Kanälen, Text-Kanälen und DMs starten. Seit September 2024 sind sie für alle Entwickler offen (PocketGamer.biz, GamesBeat 2024). Es gibt keinen globalen Activities-Store; Wachstum entsteht über Freundesgruppen, den App Launcher und das App Directory. Beispiele (a16z/Discord, sekundär): "Death by AI" erreichte einen Peak von ca. 700.000 DAU; über 70 % der Sessions hatten 3+ Freunde. "Chef Showdown" hatte >14 Mio. Spieler. Technische Hürden: CSP-Proxy (nur gemappte Domains), eigener Multiplayer-Server, kleine Ladegröße. Für die Monetarisierung siehe 10.7. Discord unterliegt seit 2026 ebenfalls neuen Altersprüfungsregeln (Discord Docs Changelog, 22.09.2026). **Konfidenz: mittel.**

**Für eigene Spiele:**
1. **Roblox als Hauptplattform wählen**, mit Simulator-, Tycoon-, Sammel- oder Koop-Survival-Loops. Das Genre ist bewiesen; das Alleinstellungsmerkmal muss aus Thema, Meme-Faktor und Sozialmechanik kommen.
2. **Für ältere Spieler mitdenken:** 13–17 ist die größte geprüfte Gruppe, und 18+ wächst. Ein Spiel, das Teenagern nicht "zu kindlich" wirkt, erreicht mehr Menschen und kann vom 18+-DevEx profitieren. Kinderfreundlich bleibt es trotzdem.
3. **Web als schneller Testmarkt nutzen:** kleine HTML5-Prototypen (unter 20 MB, Laden unter 10 s) über CrazyGames Basic Launch oder itch.io testen. Was dort hält, kann später nach Roblox oder Discord wandern.
4. **Discord Activity nur für explizite Gruppenspiele** (Party, Quiz, Zeichnen, 3+ Spieler) bauen. Für Solo-Spiele sind Web-Portale besser.
5. **Mobile-Native und Steam vorerst zurückstellen:** Mobile braucht UA-Budget (US-CPI 2–20 US-$), Steam ertrinkt in 27.000+ Releases ohne Next Fest. Steam erst angehen, wenn ein Koop-Konzept auf Roblox oder Web bewiesen hat, dass es Clips erzeugt.
6. **Alle Kommunikation im Spiel ohne Chat lauffähig machen** (Emotes, Pings, Quick-Chat). Altersgruppen trennen den Chat, und ein großer Teil der Spieler darf nicht frei chatten.

### Quellen

- GamesBeat, Roblox Q3 2026 (s. Abschnitt 10); Securities.io, *Roblox Q3 revenue rises 16%…*, https://www.securities.io/roblox-q3-revenue-rises-16-as-bookings-fall-12-to-1-7-billion/. Sekundär zum Shareholder-Letter.
- Roblox Newsroom, *Moving beyond self-reported age*, 02/2026, https://about.roblox.com/newsroom/2026/02/moving-beyond-self-reported-age. Primärquelle.
- Roblox Newsroom, *Roblox age checks required to chat*, 01/2026, https://about.roblox.com/newsroom/2026/01/roblox-age-checks-required-to-chat; DevForum *Age Check Requirement to Chat Now Live Globally*, https://devforum.roblox.com/t/age-check-requirement-to-chat-now-live-globally/4226101.
- PocketGamer.biz, *Roblox's Steal a Brainrot becomes first game to surpass 25m concurrent players* (10/2025), https://www.pocketgamer.biz/robloxs-steal-a-brainrot-becomes-first-game-to-surpass-25m-concurrent-players; *Roblox's peak CCU hits record 47.4m*, https://www.pocketgamer.biz/robloxs-peak-concurrent-user-count-hits-record-474m-as-steal-a-brainrot-and-grow-a-garden-compete. Fachpresse.
- Tubefilter, *Grow a Garden / Steal a Brainrot Admin War record* (25.08.2025), https://www.tubefilter.com/2025/08/25/roblox-grow-garden-steal-brainrot-admin-war-record/amp/.
- GamesBeat, *How Grow a Garden took off on Roblox, Janzen Madsen interview* (2025), https://gamesbeat.com/janzen-madsen-interview/; Fortune, *Roblox video game Grow a Garden viral summer hit*, 30.07.2025, https://fortune.com/2025/07/30/roblox-video-game-grow-a-garden-viral-summer-hit/.
- GameDev Reports, *Newzoo: Roblox as a Platform in 2025*, 23.10.2025 (s. o.).
- Rowatcher, *Half of all Roblox players are in just 100 games*, https://rowatcher.com/news/half-of-all-roblox-players-are-in-just-100-games; ROLearn, *Q2 2026 market trends*, https://rolearn.dev/trend-reports/q2-2026-market-trends/; GameDev Reports, *Newzoo and GEEIQ: The Roblox audience*, https://gamedevreports.substack.com/p/newzoo-and-geeiq-the-roblox-audience. Konzentrationsdaten (Dritte).
- Poki, *2025 at Poki: a year in review*, 03.12.2025, https://poki.com/blog/2025-at-poki-a-year-in-review; Poki, *State of Web Gaming Report 2026*, 25.06.2026 (s. o.).
- Tech-insider.org, *CrazyGames vs Poki vs Coolmath Games 2026*, https://tech-insider.org/crazygames-vs-poki-vs-coolmath-games-2026/. Nutzerzahlen-Vergleich, niedrig.
- CrazyGames Docs, *Requirements intro*, https://docs.crazygames.com/requirements/intro/.
- AppsFlyer Q3 2026 Benchmarks (s. o.); Adjust *Gaming App Insights 2026* (s. o.).
- GameDev Reports, *Sensor Tower: The State of the Mobile Market in 2026*, https://gamedevreports.substack.com/p/sensor-tower-the-state-of-the-mobile.
- PocketGamer.biz, *Only 2,500 of 190,000 mobile games released in 2025 surpassed 500,000 downloads*, https://www.pocketgamer.biz/report-only-2500-of-190000-mobile-games-released-in-2025-surpassed-500000-downloads/.
- GamingOnLinux, *Over 19,000 games have released on Steam in 2025…*, 12.12.2025, https://www.gamingonlinux.com/2025/12/over-19000-games-have-released-on-steam-in-2025-with-nearly-half-seeing-fewer-than-10-reviews; PC Gamer, *More than 19,000 games launched on Steam this year*, https://www.pcgamer.com/uk/gaming-industry/more-than-19-000-games-launched-on-steam-this-year-but-almost-half-have-fewer-than-10-reviews/.
- GamingOnLinux, *Steam is officially drowning in game releases*, 18.11.2026, https://www.gamingonlinux.com/2026/11/steam-is-officially-drowning-in-game-releases/. SteamDB-Daten.
- Game Developer, *Valve cancels February 2027 Steam Next Fest to make improvements*, 01.12.2026, https://www.gamedeveloper.com/pc/valve-cancels-february-2027-steam-next-fest-to-make-improvements. Fachpresse, zitiert Steamworks-Blog.
- PocketGamer.biz, *Discord Activities opens up to all developers* (2024), https://www.pocketgamer.biz/discord-activities-opens-up-to-all-developers-to-make-games-on-the-platform; Discord Blog, *Build where the world plays*, https://discord.com/blog/build-where-the-world-plays.
- Cinevva, *How to publish a game on Discord Activities (2026)*, https://app.cinevva.com/guides/publish-game-discord-activities. Sekundär, bündelt a16z- und Discord-Zahlen.
- Discord Developer Docs, Changelog, https://docs.discord.com/developers/change-log.md.

---

## 13. Distribution

### 13.1 Virale Mechanik: k-Faktor und Loops

- **Definition:** k = Einladungen pro Nutzer (i) × Konversionsrate pro Einladung (c). Ab k > 1 wächst ein Spiel exponentiell ohne Marketing (Tenjin, AppsFlyer Glossar). **Konfidenz: hoch.**
- **Benchmarks:** Es gibt **keinen** verlässlichen öffentlichen k-Benchmark für Spiele. Die kursierenden "0,3–0,7" sind unbelegt (Playio). Ein Fallbeispiel (Jelly Splash) zeigt k = 0,92 im Soft Launch, das mit der Skalierung sinkt. k steigt typisch zum Launch und fällt dann ab (Saxifrage, Playio). **Konfidenz: niedrig** für Zahlen.
- **Praktisch wichtiger als k:** "Organic Uplift". Jeder Spieler bringt über Sichtbarkeit (Clips, Gespräche, gemeinsames Spielen) weitere Spieler, ohne formale Einladung.

**Loop-Typen, die nachweislich trugen:**

| Loop | Mechanik | Beispiel | Beleg |
|---|---|---|---|
| Spielen *braucht* Freunde | Koop/Party mit 3–4 Spielern, Proximity Voice | Lethal Company, R.E.P.O., Peak, Among Us | Presseanalysen 2025 (PC Gamer, GamesRadar) |
| Clip-Moment | Physik-Chaos, Scheitern, Schreckmomente, absurde Momente | Peak (Abstürze), R.E.P.O. (Physik-Tragen), Lethal Company | Aftermath, AppMagic-Blog 2025 |
| Meme-Content | Figuren/Items als geteilte Internet-Memes | Steal a Brainrot (Italian Brainrot) | Presse 2025 |
| Rarität und Status | Seltene Pets, Pflanzen oder Mutationen zum Vorzeigen und Handeln | Grow a Garden | GamesBeat 2025 |
| Live-Event zur festen Zeit | Admin-Abuse-Events, Wetter-Events, Update-Countdowns | Grow a Garden × Steal a Brainrot "Admin War" (47,3 Mio. CCU auf Roblox) | Tubefilter 08/2025 |
| Plattform-Belohnung für Links | Share-Links mit Tracking und LaunchData; Creator Rewards zahlen 35 % auf Neukunden-Käufe über Direktlinks | Roblox Share Links / Invite Prompts | Creator Hub |

### 13.2 Streamer, YouTube, TikTok: Fallstudien

| Spiel | Start | Durchbruch | Zahlen (Quelle, Konfidenz) | Design-Hebel |
|---|---|---|---|---|
| **Among Us** | 2018, InnerSloth (3 Personen) | Sommer 2020, Twitch (Sodapoppin, xQc) | Im ersten Jahr nie über 1.000 CCU; Sept. 2020 ca. 3,5 Mio. CCU; ca. 500 Mio. MAU im Nov. 2020 laut SuperData (CNBC 14.10.2020; Dexerto; GamesRadar nennt teils 1 Mrd., widersprüchlich) – mittel | Soziale Deduktion, Lügen und Streit als Show, Gratis/billig, Crossplay |
| **Lethal Company** | Okt. 2023, Solo (Zeekerss) | Sofort, Twitch/YouTube | 10–15 Mio. verkauft (Schätzung, niedrig) | Proximity Voice, Horror plus Komik, Teamquote |
| **R.E.P.O.** | Feb. 2025 EA, semiwork | Wochen nach Launch, 230.000+ CCU (80.lv) | ca. 13 Mio. Kopien 2025 (Insider Gaming); Alinea schätzt bis Okt. 2026 28,7 Mio. Kopien bzw. 213,5 Mio. US-$ lebenslang; Schätzungen inkonsistent – niedrig | Physikbasiertes Tragen, Monster, Voice |
| **Schedule I** | 24.03.2025, Solo (TVGS) | Wochen nach Launch | Peak 459.000 CCU (Rekord für Solo-Entwickler, TweakTown); ca. 8 Mio. Kopien (Schätzung Gamalytic u. a., niedrig) | Koop-Unternehmenssim, Tabu-Thema, Wachstums-Loop |
| **Peak** | 16./17.06.2025, Aggro Crab + Landfall, aus einem Monat Game Jam | Erste Woche | 1 Mio. in 6 Tagen, 2 Mio. in 9 Tagen, 5 Mio. in unter einem Monat (Entwicklerangaben, PC Gamer, Gamingbolt); 10 Mio. bis ca. Mitte August 2025 (Alinea Analytics/Geoff Keighley) – mittel-hoch | Physik-Klettern zu viert, Scheitern ist komisch, niedriger Preis |

**Gemeinsame Muster ("Friendslop").** Die Spiele sind niedrig budgetiert und billig, für 2–4 Spieler gebaut, mit Proximity Voice, physikgetriebenem Scheitern und kurzen Runden. Jede Runde erzeugt eine erzählbare Geschichte. Die Peak-Entwickler planten das Konzept ausdrücklich als "Friendslop" (80.lv; GamesRadar 2025). PC Gamer nannte 2025 "das Jahr, in dem Friendslop regierte". Kritik: Der Begriff wird pauschal und abwertend benutzt, und viele Nachahmer sind hastig gemacht (AV Club, Aftermath). **Konfidenz: mittel.**

**Wie Spieler entdecken.** GameDiscoverCo befragte 16.152 Steam-Spieler (2025/26): Langform-YouTube 57 %, Steam-Empfehlungen 55,8 %, Mundpropaganda 44,9 %. Peak-Spieler nannten überdurchschnittlich oft Mundpropaganda (56,6 %) und Kurzvideo (48,3 % vs. 37,5 %). Das ist Selbstauskunft und Casual-unterrepräsentiert. **Konfidenz: mittel.** Auf Roblox trug Kurzvideo die 2025er-Hits: 1,3 Mio. TikTok-Videos und 366.000 YouTube-Videos/Shorts zu Grow a Garden (GamesBeat-Interview). Eine Quelle berichtet von einem Einbruch der organischen TikTok-Reichweite für Indie-Entwickler Anfang 2025 (Outlook Respawn, **niedrig**).

### 13.3 Community-Aufbau (Discord)

- Discord meldet Ende 2025 >10.000 Spiele-Communities mit zusammen >80 Mio. Mitgliedern (Discord, GDC 2026, via Cinevva). **Konfidenz: niedrig-mittel.**
- Belastbare Studien zum Effekt eines Discord-Servers auf die Retention fand ich nicht. Die Praxis-Logik: Discord ist ein **Wiederkehr-Kanal** (Update-Ankündigungen, Event-Pings), ein Feedback-Kanal (Bugs, Ideen) und eine Quelle für Share-Links mit Tracking, die auf Roblox Creator Rewards (Audience Expansion) auslösen. **Konfidenz: spekulativ** für den Effekt.
- **Für ein Team mit minderjährigem Mitglied:** Discord-Moderation, Altersregeln (Discord 13+) und Schutz persönlicher Daten müssen beim Erwachsenen liegen. Das deckt sich mit der Projektregel, keine persönlichen Daten des Teams zu veröffentlichen.

### 13.4 Steam: Wishlists und Festivals

- **Konversion:** Median 0,15-fach Erstwochen-Verkäufe pro Launch-Wishlist (Spiele mit ≥25.000 Wishlists, Sept. 2024–Aug. 2025), über 10 US-$ nur 0,10-fach (GameDiscoverCo). Die Erstmonatsverkäufe pro Wishlist halbierten sich von 0,45 (Releases 2020–22) auf 0,22 (2023–25). Als Ursachen gelten "Wishlist-Inflation" durch Hover-Wishlisting und häufige Festivals. Die Vorhersagekraft der Wishlists bleibt laut Inven Global trotzdem gleich. **Konfidenz: mittel.**
- **Next Fest:** In einer Umfrage von Chris Zukowski (Feb. 2026, 182 Entwickler) war der Wishlist-Bestand vor dem Fest der stärkste Prädiktor. Spiele mit unter 1.000 Wishlists gewannen im Median ca. 480, Spiele mit 100.000+ im Median 12.882. GameDiscoverCo schätzt den echten Median über alle Demos auf ca. 200 (How To Market A Game, 13.04.2026). **Die Februar-2027-Ausgabe ist abgesagt** (s. 12.5). **Konfidenz: mittel.**
- **Folgerung:** Festivals verstärken nur, was schon Zug hat. Ohne vorherige Wishlists (Clips, Streamer, Community) bringen sie wenig.

### 13.5 Roblox-Discovery in der Praxis

1. **Klick (Impression → Play):** Thumbnail und Icon. Roblox testet Thumbnail-Personalisierung zusammen mit PTR (DevForum 15.06.2026). Roblox sagt ausdrücklich, dass Thumbnails allein ("a quick click") nicht mehr reichen (Newsroom 15.06.2026).
2. **Nach dem Klick:** Play-Through-Rate und First-Play-Bounce-Rate. Wer sofort wieder geht, schadet dem Ranking.
3. **28 Tage danach:** Spielzeit, Spieltage, Co-Play-Tage und Kauftage in den Fenstern D1, D2–7 und D8–28.
4. **Paid:** Ads Manager (Sponsored Experiences, Search Ads). Roblox nennt durchschnittliche Kosten pro Play unter 0,01 US-$ (DevForum); Creator berichten von Mindestgeboten, die kleine Budgets verteuern (**niedrig**). Ad-Erstbesuche zählen nicht für RFY-Signale. Paid Traffic kann also Daten liefern, aber den Algorithmus nicht direkt "anschieben".
5. **Off-Platform:** Share-Links (unbegrenzt, mit Tracking pro Kanal, LaunchData für Boni) und Invite Prompts im Spiel. Seit Mai 2026 gibt es einen gemeldeten Bug: Per `PromptLinkSharing` erzeugte Links werden nicht für Creator Rewards attribuiert (DevForum-Tag *invite-links-bug*). **Konfidenz: hoch** für Funktionen, **mittel** für den Bug-Status.
6. **Editorial:** "Standout Games" auf Home für neuartige Spiele (Newsroom 30.04.2026); Kriterien sind nicht öffentlich.

### 13.6 Web-Portale als Distribution

- Poki trennt "Poki-Traffic" (Umsatzbeteiligung) von "eigenem Traffic" (Suche, Social, Community: Erlös bleibt beim Entwickler). Eigene Community-Arbeit zahlt sich dort also doppelt aus (Poki Docs).
- CrazyGames bewertet in der Basic Launch Spielzeit, D1, Konversion und ab 23.11.2026 auch die CTR. Das Thumbnail entscheidet dort ebenso wie auf Roblox.
- 62 % der befragten Web-Spieler kauften oder luden später ein Spiel, das sie im Web entdeckt hatten (Poki-Umfrage 2026; interessengeleitet). Web taugt als Trichter in Richtung Roblox, Steam oder Mobile.

**Für eigene Spiele:**
1. **Jedes Konzept auf "Clip-Fähigkeit" prüfen:** Erzeugt eine typische Runde in 30 Sekunden einen Moment zum Lachen, Erschrecken oder Staunen, der als TikTok/Short funktioniert? Physik-Chaos, sichtbares Scheitern und seltene Drops einbauen.
2. **Spiele so bauen, dass Freunde es besser machen:** Koop für 2–4, gemeinsame Basen, Handel, Freunde-Boni. Auf Roblox zahlt das direkt auf das Signal "intentional co-play days" ein; auf Discord ist es Voraussetzung.
3. **Pro Kanal eigene Roblox-Share-Links anlegen** (Discord, YouTube-Beschreibung, TikTok-Bio) und nach engagierten Nutzern auswerten. Die Links lösen Creator Rewards aus (35 % auf Neukunden-Käufe), sobald das Spiel 100 DAU hat.
4. **Feste Event-Zeiten und wöchentliche Updates planen** (Muster Grow a Garden/Splitting Point): Jedes Update ist ein Anlass für Clips, Discord-Pings und Rückkehrer. Mit KI-Agenten ist ein Wochenrhythmus für ein kleines Team realistischer als früher.
5. **Paid Ads auf Roblox nur als Testinstrument nutzen:** kleine Budgets, um PTR, Bounce und D1 eines neuen Spiels zu messen. Ad-Traffic zählt nicht für die Empfehlungen.
6. **Einen schlanken Discord-Server betreiben,** moderiert vom Erwachsenen, ohne persönliche Daten der Teammitglieder. Zweck: Update-Pings, Testerrunden, Link-Verteilung. Für Steam erst Wishlists über Clips und Streamer aufbauen, nicht auf Festivals hoffen.

### Quellen

- Tenjin, *K-factor glossary*, https://tenjin.com/glossary/k-factor/; AppsFlyer, *K-factor glossary*, https://www.appsflyer.com/glossary/k-factor/. Definitionen.
- Playio, *Viral coefficient and organic uplift in mobile games*, https://blog.playio.co/viral-coefficient-organic-uplift-mobile-games; Saxifrage, *K-factor benchmarks*, https://www.saxifrage.xyz/post/k-factor-benchmarks. Niedrig bis mittel.
- CNBC, *How Among Us became a mega hit thanks to Amazon's Twitch*, 14.10.2020, https://www.cnbc.com/2020/10/14/how-among-us-became-a-mega-hit-thanks-to-amazon-twitch.html; Dexerto, *Among Us breaks record… monthly players*, https://www.dexerto.com/among-us/among-us-breaks-record-for-most-popular-game-ever-by-monthly-players-1484295/; GamesRadar, *Among Us gained almost half a billion players in 2020*, https://www.gamesradar.com/among-us-gained-almost-half-a-billion-players-in-2020; Manila Bulletin (CCU-Zahlen), https://mb.com.ph/2020/9/30/what-is-among-us-and-why-is-everybody-playing-it.
- PC Gamer, *Peak has sold 1 million copies in less than a week*, https://www.pcgamer.com/games/im-gonna-crash-out-new-climbing-game-peak-has-sold-1-million-copies-in-less-than-a-week-outperforming-its-developers-most-popular-game; Gamingbolt, *PEAK sells 5 million copies in less than a month*, https://gamingbolt.com/peak-sells-5-million-copies-in-less-than-a-month; Outlook Respawn, *From game jam to 10 million units*, https://respawn.outlookindia.com/gaming/gaming-news/from-game-jam-to-10-million-units-indie-hit-peak-success.
- GamesRadar, *"We proudly wear the friendslop badge"…*, https://www.gamesradar.com/games/co-op/we-proudly-wear-the-friendslop-badge-peak-studio-unpacks-one-of-the-biggest-trends-on-steam-and-beyond-after-studying-games-like-repo-to-find-out-what-makes-them-fun; PC Gamer, *2025 was the year friendslop reigned*, https://www.pcgamer.com/games/2025-was-the-year-friendslop-reigned-and-so-many-low-cost-ways-to-have-fun-with-your-pals-couldnt-have-come-at-a-better-time; 80.lv, *Climbing sim Peak was meant to be friendslop game from the start*, https://80.lv/articles/climbing-sim-peak-was-meant-to-be-friendslop-game-from-the-start; AV Club, *Not every co-op game is friendslop*, https://www.avclub.com/not-every-co-op-game-is-friendslop; Aftermath, https://aftermath.site/friendslop-peak-lethal-company-social-media-discourse.
- Insider Gaming, *REPO is the best-selling Steam game of 2025*, https://insider-gaming.com/repo-is-the-best-selling-steam-game-of-2025/; Otakukart (Alinea-Daten), https://otakukart.com/r-e-p-o-has-sold-6-7-million-copies-on-steam-in-2026-generating-44-7-million-in-revenue/; wnhub (Gamalytic-Schätzung), https://wnhub.io/news/indie/item-47358; 80.lv, *Indie co-op horror goes viral, 230K CCU*, https://80.lv/articles/this-indie-co-op-horror-goes-viral-seeing-over-230k-concurrent-players. Schätzungen, niedrig.
- TweakTown, *Schedule I hits 459K peak players*, https://www.tweaktown.com/news/104474/schedule-i-hits-459k-peak-players-the-most-by-a-solo-developer-in-steam-history/; 80.lv, *Schedule I becomes Steam's most popular indie game of 2025*, https://80.lv/articles/walter-white-simulator-schedule-i-becomes-steam-s-most-popular-indie-game-of-2025; Gamingamigos, *Schedule 1 reportedly sold 8 million copies*, https://www.gamingamigos.com/post/schedule-1-reportedly-sold-8-million-copies.
- GameDev Reports, *GameDiscoverCo: How players of different ages discover games*, https://gamedevreports.substack.com/p/gamediscoverco-how-players-of-different. Umfrage n=16.152.
- GameDev Reports, *GameDiscoverCo: The State of Steam Wishlist Conversions (2024–2025)*, https://gamedevreports.substack.com/p/gamediscoverco-the-state-of-steam; Inven Global, *Steam wishlist inflation*, https://www.invenglobal.com/articles/27273/steam-wishlist-inflation-value-of-1-wishlist-cut-in-half-but-predictive-power-remains-unchanged; How To Market A Game (Chris Zukowski), *Making sense of the February 2026 Steam Next Fest*, 13.04.2026, https://howtomarketagame.com/2026/04/13/making-sense-of-the-february-2026-steam-next-fest/.
- Roblox Creator Hub, *Share links*, https://create.roblox.com/docs/production/promotion/share-links; *Invite prompts*, https://create.roblox.com/docs/production/promotion/invite-prompts; *Friend invite reward system*, https://create.roblox.com/docs/production/promotion/referral-system; DevForum *Introducing the Share Link API*, https://devforum.roblox.com/t/introducing-the-share-link-api-deep-link-players-directly-into-the-action/3972678; DevForum-Tag *invite-links-bug*, https://devforum.roblox.com/tag/invite-links-bug. Primärquellen.
- Roblox DevForum, *Sponsored Experiences moving to Ads Manager*, https://devforum.roblox.com/t/sponsored-experiences-moving-to-ads-manager/2661756; *Ads Manager updates: acquire new users…*, https://devforum.roblox.com/t/ads-manager-updates-acquire-new-users-continuous-campaigns-and-more/3862159. Primärquelle plus Creator-Kommentare.
- Roblox DevForum/Newsroom zum RFY-Algorithmus, 15.06.2026 (s. Abschnitt 11).
- GamesBeat, *Janzen Madsen interview* (Grow a Garden; s. Abschnitt 12).
- Outlook Respawn, *The indie game discovery problem is getting worse*, https://respawn.outlookindia.com/amp/story/gaming/gaming-originals/the-indie-game-discovery-problem-is-getting-worse. Niedrig.
- Poki Docs *Revenue deal types*; CrazyGames Docs *Basic Launch metrics*; Poki *State of Web Gaming 2026* (s. o.).

---

## Anhang C: Gegenpositionen, offene Fragen, Suchprotokoll

### Wo Quellen sich widersprechen

| Thema | Position A | Position B | Einschätzung |
|---|---|---|---|
| Offenheit der Roblox-Charts | Roblox: Top-10-Anteil sinkt (30 % → 20 %), 28 % der Top 100 jünger als 90 Tage (08/2026) | Newzoo/GEEIQ: 2026 dominieren langlebige Live-Service-Spiele; Top 100 halten ca. 48–50 % der Spieler | Beide messen Verschiedenes (Stunden vs. CCU). Chancen für neue Spiele bestehen, aber nur bei Spitzen-Retention. |
| Grow a Garden organisch? | Roblox: echte Popularität | TD Cowen: Bot-Indizien (Kontoanlagen Philippinen/Indonesien) | Ungeklärt; für die Designlehre unerheblich. |
| Wert von Wishlists | Erstmonatsverkäufe pro Wishlist halbiert (0,45 → 0,22) | Vorhersagekraft unverändert | Wishlists sind weiter nützlich, aber billiger geworden. |
| "Friendslop" | Design-Trend: Koop plus Physik plus Voice | Streaming-Ökonomie: Clip-Tauglichkeit, nicht Design | Beides wirkt zusammen; Design *für* Clips ist der Hebel. |
| Web-Erlöse | Poki: 100 Mio. MAU, 1.018 Spiele mit >1 Mio. Plays | Guides: Median-Erlös "nahe null"; 36 % der Entwickler sehen zu wenig Umsatz (Poki-Umfrage) | Reichweite ja, Erlös nur für wenige kuratierte Titel. |
| Steam-Releases 2025 | 19.008–19.112 (SteamDB-Stand 12/2025) | 21.185 (SteamDB-Stand 11/2026) | Nachträge im Datensatz; Größenordnung ca. 19–21 Tsd. |
| Poki-Exklusivität | 5 Jahre (developers.poki.com) | 7 Jahre (sdk.poki.com/bonus) | Vertrag im Einzelfall prüfen. |

### Unbekannte und Lücken

- **Roblox Rewarded-Video-EPM:** nicht öffentlich. Damit lässt sich der Ad-Anteil am Roblox-Erlös für kleine Spiele nicht seriös schätzen.
- **Roblox-Retention nach Genre:** weder Roblox noch GameAnalytics veröffentlichen sie; GameAnalytics segmentiert nach Session-Länge.
- **Revenue Shares von CrazyGames und GameDistribution:** nicht veröffentlicht; nur Jam-Bedingungen bzw. alte Angaben.
- **Aktuelle Robux-Paketpreise nach der Erhöhung vom 06.09.2025:** nicht primär verifiziert. Die Creator-Anteile in 10.4 können um einige Prozentpunkte abweichen.
- **Discord Activities:** keine öffentlichen Umsatz- oder Retention-Benchmarks; die Höhe der Zahlungsgebühr (6 %) stammt aus einer Sekundärquelle.
- **Battle-Pass-Umsatzanteile, Mobile-Stickiness, Genre-ARPDAU 2025/26:** keine belastbaren öffentlichen Daten.
- **Wirkung der Chat-Altersprüfung auf die Roblox-Engagement-Zahlen:** nur Anekdoten; der DAU-Rückgang 2026 kann mehrere Ursachen haben.
- **Was die Schlussfolgerung ändern würde:** Eine Rückkehr der Roblox-DAU-Wachstumsrate (Q4 2026/Q1 2027), eine Ausweitung des 18+-DevEx über die USA hinaus, öffentliche Poki- oder CrazyGames-Erlösdaten, ein neuer Next-Fest-Termin oder ein Revenue Share für YouTube Playables für alle.

### Suchprotokoll

- **Werkzeuge:** WebSearch (Standard-Modus), WebFetch auf Primärseiten. Zeitraum der Suche: 09.12.2026.
- **Roblox:** "Roblox DevEx rate 2025 increase $0.0038"; "Roblox Q3 2026 earnings DAU bookings"; "Q3 2026 shareholder letter age 13+ / 18+"; "creator payouts 2025 DevEx Economic Impact"; "Creator Rewards"; "rewarded video ads creators"; "game pass developer product 70%"; "discovery Home recommendations 2026 retention"; "D1 retention benchmark creator analytics"; "Grow a Garden / Steal a Brainrot CCU"; "top games 2026 genres"; "user age demographics"; "Sponsored Experiences / Ads Manager cost per play"; "Robux prices 2025"; "regional pricing / price optimization"; "age check chat January 2026"; "playtime concentration top 100"; "share links invite prompts"; "DevEx 18+ June 2026". Abgerufen: Creator Hub (Earning, 18+-Rate), Newsroom (04/2026, 06/2026), DevForum (Creator Rewards, Rewarded Video, RFY 06/2026), GameAnalytics Roblox Reports 2025/2026, Newzoo-Zusammenfassung.
- **Retention/Monetarisierung:** "GameAnalytics 2025 mobile benchmarks D1 median top 25%"; "AppsFlyer state of gaming retention D30"; "Liftoff 2026 CPI D1" (lieferte Adjust/Sensor Tower statt Liftoff); "retention by genre D1 D7 D30 2025"; "rewarded video eCPM interstitial 2025"; "Appodeal eCPM Q4 2025" (nur Q4 2024 gefunden); "whale concentration top 1% payers"; "ARPDAU by genre"; "payer rate ARPPU 2025"; "DAU/MAU stickiness 2025"; "battle pass revenue share Sensor Tower" (ohne Ergebnis). Abgerufen: AppsFlyer Q3 2026, GameDev-Reports-Zusammenfassungen 2025/2026.
- **Web:** "Poki revenue share 50% exclusive"; "CrazyGames revenue share basic/full launch"; "GameDistribution revenue share"; "Poki monthly players 2026"; "CrazyGames monthly users"; "CrazyGames Xsolla IAP"; "itch.io open revenue sharing"; "YouTube Playables revenue share 2026". Abgerufen: Poki Deal Types, Poki State of Web Gaming 2026, Poki Year in Review 2025, CrazyGames Basic Launch Metrics und Ads Requirements.
- **Steam:** "games released 2025 SteamDB"; "2026 games released so far"; "wishlist conversion 2025 Next Fest"; "revenue share tiers 2026"; "indie pricing median GameDiscoverCo"; "Next Fest 2026 changes". Abgerufen: GamingOnLinux 18.11.2026, Game Developer 01.12.2026.
- **Discord:** "Activities Embedded App SDK monetization 2026"; "monetization terms 15% $1 million"; "Activities 2026 GDC". Abgerufen: Discord Docs App Monetization, Cinevva-Guide.
- **Distribution:** "friendslop Peak REPO Lethal Company"; "Peak sales 10 million"; "REPO / Schedule I copies sold"; "Among Us 2020 Twitch"; "k-factor benchmark"; "Grow a Garden viral TikTok YouTube"; "streamer influence Steam discovery GameDiscoverCo"; "web shop D2C Epic v Apple".
- **Ausgeschlossen bzw. abgewertet:** SEO-Listicles mit Spiele-Rankings (exitlag, lootbar, cuboldgaming) nur als Indiz verwendet; Konsolen; AAA-Ökonomie; Paywall-Inhalte (GameDiscoverCo Pro, Sensor Tower Volltexte, gated GameAnalytics-PDFs) nur über Sekundärzusammenfassungen.
