# Dossier: Spiele – Design, Psychologie, Markt, Recht

Stand: 09.12.2026. Recherche mit `toolkit:research --critic` (vier parallele Research-Actors, danach Critic-Prüfung). Ziel: praktisch verwertbare Erkenntnisse für die eigenen Roblox- und Webspiele von Blorbix Games. Keine Rechtsberatung.

Jeder Abschnitt endet mit **„Für eigene Spiele:“** und einer Quellenliste. Konfidenz steht bei den Kernaussagen (hoch / mittel / niedrig). Nicht verifizierte Punkte sind als **[nicht verifiziert]** markiert und in den Anhängen gesammelt.

## Inhalt

| Teil | Themen |
|------|--------|
| [Teil A](teil-a-genres-mechaniken-sucht-motivation.md) | 1 Genres und Taxonomie · 2 Mechaniken · 3 Sucht und Bindung · 4 Spielertypen und Motivation |
| [Teil B](teil-b-flow-ethik-loops-feel-gamification.md) | 5 Flow und Schwierigkeit · 6 Ethik und Dark Patterns · 7 Core Loop, Meta Loop, Idle · 8 Game Feel / Juice · 9 Gamification |
| [Teil C](teil-c-monetarisierung-retention-plattformen-distribution.md) | 10 Monetarisierung · 11 Retention-Kennzahlen · 12 Plattformen · 13 Distribution |
| [Teil D](teil-d-markt-recht-scope.md) | 14 Markt · 15 Recht · 16 Scope für Solo-Entwickler mit KI |
| [Teil E1](teil-e1-plattformen-ugc-web-social.md) | Plattformen: 28 UGC-, Web- und Social-Plattformen mit Nutzerzahlen, Umsatzanteil, Einstieg, Fit |
| [Teil E2](teil-e2-plattformen-stores-konsole-mobile.md) | Plattformen: 16 Stores, Konsolen, Mobile, VR, Cloud mit Nutzerzahlen, Umsatzanteil, Einstieg, Fit |
| [Kurzfassung](kurzfassung-game-design.md) | Lesefassung für das ganze Team: Loops, Motivation, Flow, Juice, Dark Patterns, Roblox-Zahlen, Scope, Checkliste |

## Kernaussage

Baut kleine, kurze Koop-Spiele, die Freunde morgen wieder zusammen spielen wollen. Testet sie schnell gegen harte Retention-Schwellen und monetarisiert sie nur über feste, nicht zufällige Angebote. Roblox' Ranking, die Motivationsforschung, die Regulierung und das Budget eines Kleinteams zeigen in dieselbe Richtung.

## Die 10 wichtigsten Erkenntnisse für Jens

Konfidenz in Klammern: hoch, mittel oder niedrig.

1. **Roblox belohnt Wiederkommen, nicht Festhalten** (hoch, Roblox-Primärquelle). Seit 15.06.2026 rankt „Recommended For You“ nach D1-, D2–7- und D8–28-Retention, nach Co-Play-Tagen mit Freunden und nach schnellem Absprung. Spielzeit zählt nur bis 60 Minuten pro Nutzer, Spiel und Tag. Folge: Designe für „morgen wieder mit Freunden“, nicht für Marathon-Sessions. Das ist ethisch und algorithmisch dieselbe Richtung. → Teil A §3, Teil C §11–13

2. **Retention ist brutal, plane dafür** (hoch für die Benchmarks, mittel für die Schwellen). Roblox-Median (Spiele > 1 Mio. MAU, 2025/26): D1 10,3 %, D7 1,6 %, D30 0,5 %. Mobile-Median: D1 ~22 %, D7 < 4 %. Sessions ab 19 Minuten bringen auf Roblox 2–3× bessere Retention. Miss D1 vom ersten Playtest an. Zielwerte für Roblox: D1 ≥ 12 %, D7 ≥ 3 %. Ein Prototyp, der deutlich unter dem Median von 10 % bleibt, ist ein Kill-Kandidat. Kleine Spiele liegen meist unter den veröffentlichten Medianen, weil die Benchmarks nur große Spiele erfassen. → Teil C §11

3. **Format vor Genre: kurze soziale Koop-Sessions für 2–4 Spieler** (mittel für den Nachfragetrend, niedrig–mittel für eine echte Angebotslücke im Browser). Die Nachfrage ist belegt, die Lücke nicht direkt. Die sechs erfolgreichsten Steam-Neuheiten 2025 waren Multiplayer („Friendslop“: Peak, REPO), 54 % der Poki-Spieler spielen oft mit Freunden oder Familie, und Discord Activities funktionieren nur in Gruppen. Gesättigt sind dagegen Cozy-Puzzle, Plattformer und Klone von Roblox-Simulator- und Brainrot-Hits. → Teil C §12–13, Teil D §14

4. **Clip-Momente sind der Marketingkanal** (mittel; Fallbeispiele, kein k-Faktor-Benchmark). Virale Hits 2025/26 hatten emergentes Chaos (Proximity-Chat, Physik, Scheitern ist lustig) oder wöchentliche Updates plus TikTok (Grow a Garden: 1,3 Mio. TikTok-Videos). Prüfe jedes Konzept mit einer Frage: Entsteht in den ersten fünf Minuten ein Moment, den man teilen will? → Teil C §13

5. **Ein Mechanik-Kern, tief statt breit, mit hartem Zeitlimit** (niedrig–mittel; Heuristik). Spielbarer Kern in 48 Stunden, Prototyp maximal 2 Wochen, erster öffentlicher Release nach 6–8 Wochen. Kill-Kriterien legst du vor dem Bauen fest. Grow a Garden entstand in wenigen Tagen und wurde erst nach Traktion skaliert. Diese Schwellen sind Heuristiken aus den Fällen, keine Studienwerte. → Teil D §16

6. **KI für Code und Prototyp, nicht für Release-Assets** (mittel). 36 % der Entwickler nutzen generative KI (GDC 2026), 52 % sehen sie negativ. Clair Obscur verlor zwei Awards wegen KI-Platzhaltertexturen, die fünf Tage im Spiel waren. Steam verlangt seit 01/2026 eine Offenlegung für KI-Inhalte im ausgelieferten Spiel. Faustregel: KI baut, Menschen gestalten den sichtbaren Stil. → Teil D §16

7. **Keine bezahlten Zufallsitems, kein Pay-to-Progress, keine Fake-Dringlichkeit** (hoch für die Regeln, mittel für den Kausalzusammenhang). Das ist die rote Linie aus Forschung und Regeln zugleich. Bezahlte Zufallsbelohnungen sind das am besten belegte Risiko (Zendle & Cairns 2018: Zusammenhang mit Problemspielen). PEGI stuft sie seit 06/2026 auf mindestens 16, Brasilien verbietet sie für Minderjährige, und der DFA-Entwurf (11/2026) will sie samt Pay-to-Progress für Minderjährige verbieten. Roblox verbietet Countdown-Druck bereits. Monetarisiere über Kosmetik, Game Passes mit festem Inhalt und Rewarded Ads nur für Spieler ab 13. → Teil A §3, Teil B §6, Teil D §15

8. **Spielzeit ist nicht das Problem, Bedürfnisfrustration schon** (mittel; die Studien betreffen Erwachsene). Telemetrie-Studien (Vuorre et al. 2022, n = 38.935) finden kaum einen Zusammenhang zwischen Spielstunden und Wohlbefinden. Spieler, deren Bedürfnisse nach Kompetenz, Autonomie und Zugehörigkeit (SDT) erfüllt werden, haben Spaß ohne zwanghaftes Spielen. Gestalte Kompetenz (lesbares Feedback), Autonomie (echte Wahl) und Zugehörigkeit (Koop) statt Bartle-Typen. Die Bartle-Typen sind nie validiert worden. → Teil A §3–4

9. **Juice wirkt, mit Maß und an Erfolg gekoppelt** (mittel). Mittlere Juice-Stufen schlagen keine und extreme (Kao 2020, n = 3.018). Feedback auf Spielerleistung steigert die Motivation, bloße Verstärkung senkt sie (Kao et al. CHI 2024, präregistriert). Tutorials helfen nur bei komplexen Spielen (Andersen et al. 2012). Einfache Spiele lernen Spieler durch Ausprobieren. → Teil B §5, §8

10. **Recht zuerst klären, dann veröffentlichen** (mittel; keine Rechtsberatung). (a) Seit 01.06.2026 brauchen online angebotene Spiele in Deutschland eine sichtbare Alterskennzeichnung (Selbsteinstufung zulässig). Das betrifft alles, was direkt auf blorbix.games läuft. (b) Veröffentliche Spiele unter einer Roblox-Gruppe des Erwachsenen bzw. der Firma, und DevEx läuft über diesen Account. (c) Die Monetarisierung ist dünn: Von 1 US-$ Spielerausgabe kommen bei Roblox rund 21–27 Cent an. Der Median-DevEx-Creator verdiente 2024 1.575 US-$. → Teil C §10, Teil D §15

## Plattform-Leiter (aus Teil E1/E2)

| Stufe | Plattformen | Warum |
|---|---|---|
| 1 – jetzt | Roblox; Poki oder CrazyGames | größte Reichweite pro Aufwand, kostenlose Retention-Daten (Poki Web Fit Test, CrazyGames Basic Launch) |
| 2 – günstige Tests | Microsoft Store (PWA, Konto kostenlos, 88/12), Google Play (TWA, 25 $), Discord Activities, Reddit Devvit | bestehende Web-Builds ohne Port in Store-Discovery bringen |
| 3 – mit bewiesenem Konzept | Steam, Epic (100 % bis 1 Mio. $) | Premium-Umsatz, aber 27.000+ Releases 2026 und Marketing nötig |
| 4 – später | Switch 2, PlayStation, Xbox, Quest | Dev-Kits, Zertifizierung, Godot/Unity statt Web-Build |
| meiden | Telegram (Krypto), Facebook Instant Games (läuft aus), Rec Room (eingestellt), UEFN vor 18 Jahren | Schließungsrisiko, Altersgrenze oder falsches Publikum |

Konten und Verträge laufen über die Solytics GmbH: Viele Plattformen verlangen einen Erwachsenen oder eine Firma (UEFN-Publishing ab 18, Nintendo, Steamworks).

## Annahmen

- Die Befunde aus Telemetrie und Motivationsforschung stammen überwiegend von Jugendlichen und Erwachsenen. Dass sie auf Roblox-Kinder unter 13 übertragbar sind, ist angenommen, nicht belegt.
- Benchmark-Mediane erfassen große Spiele. Ein Kleinteam startet meist darunter.
- Roblox-Regeln und -Algorithmus haben den Stand vom 09.12.2026 und ändern sich oft (2025/26 mehrfach).
- Der DFA-Entwurf ist noch kein Gesetz. Die Empfehlungen folgen ihm vorsorglich.

## Widersprüche zwischen den Teilen

- **Monetarisierung und Login-Rewards:** Teil C empfahl ursprünglich Glücksrad-Spins, Skip-Käufe und tägliche Login-Rewards, im Widerspruch zu den roten Linien in Teil A §3, Teil B §6 und Teil D §15. Teil C §10 und §11 sind jetzt angeglichen: Developer Products nur mit festem Inhalt, kein Bezahl-Skip, Login-Rewards ohne Verlustdruck.

- **Steam-Releases 2025:** 19.008–21.185 (SteamDB, je nach Abrufstand) bzw. 20.008–20.558 (vier Tracker). Größenordnung 19–21 Tsd.; 2026 bis 18.11.: 27.286.
- **Digital Fairness Act:** Inhalt nur aus Kanzleianalysen, Kommissionstext nicht gelesen. Der Entwurf ist noch kein Gesetz.

## Größte Lücken

- Kaum Forschung zu Wohlbefinden und Motivation bei Kindern unter 13. Keine peer-reviewte Roblox-spezifische Studie gefunden.
- Umsatzbeteiligungen der Webportale (CrazyGames, GameDistribution) sind nicht öffentlich.
- Erlöse aus Roblox Rewarded Ads und Retention nach Genre auf Roblox sind nicht veröffentlicht.
