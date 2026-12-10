# Game-Design-Dossier, Teil B: Flow, Ethik, Loops, Game Feel, Gamification

Stand: 2026-12-09. Recherche per Web-Suche und Primärquellen-Abruf. Zielgruppe: kleines Familien-Team (Roblox- und Web-Spiele, ein minderjähriges Teammitglied, Spieler oft Kinder).

**Forschungsfrage.** Welche belegten Erkenntnisse zu (5) Flow und Schwierigkeit, (6) Ethik und Dark Patterns, (7) Core-/Meta-Loops und Idle-Mathematik, (8) Game Feel und (9) Gamification lassen sich in konkrete Regeln für kleine Roblox- und Web-Spiele übersetzen? Außerhalb des Scopes: Engine-spezifischer Code, Marketing, Rechtsberatung im Einzelfall.

**Konfidenz-Legende.** [hoch] = mehrere unabhängige Primärquellen oder Policy-Text direkt geprüft. [mittel] = eine gute Primärquelle oder konsistente Sekundärquellen. [niedrig] = Einzelstudie, kleine Stichprobe oder nur Sekundärquelle. [Praxiswissen] = Entwickler-Heuristik ohne empirischen Beleg.

**Wichtigste Querverbindung.** Der EU-Vorschlag für den Digital Fairness Act (11.11.2026) berührt fast jedes Kapitel: Er nennt Login-Belohnungen in festen Intervallen als "addictive design" (Streaks!), verbietet Pay-to-Progress mit "künstlichen Schwierigkeitsbarrieren" für Minderjährige (Schwierigkeitskurve!) und verlangt Echtgeld-Preise neben virtueller Währung (Loops!). Wer heute für Kinder baut, sollte diese Regeln als Designvorgabe behandeln, nicht erst als Pflicht nach Inkrafttreten.

---

## 5. Flow und Schwierigkeitskurve

### 5.1 Was Flow braucht (und was nicht belegt ist)

**Bedingungen nach Csikszentmihalyi.** Nakamura & Csikszentmihalyi (2002, "The Concept of Flow", in: Handbook of Positive Psychology) nennen drei Vorbedingungen: (1) wahrgenommene Herausforderungen, die vorhandene Fähigkeiten *dehnen*, ohne sie zu über- oder unterfordern; (2) klare, nahe Ziele ("clear proximal goals"); (3) unmittelbares Feedback über den Fortschritt. Davon getrennt beschreiben sie den Zustand selbst (Absorption, Kontrollgefühl, verzerrtes Zeitempfinden, autotelisches Erleben). [hoch] Die Frontiers-Übersicht von Abuhamdeh (2020, "Investigating the Flow Experience: Key Conceptual and Operational Issues", https://www.frontiersin.org/articles/10.3389/fpsyg.2020.00158/full) betont genau diese Trennung von Zustand und Bedingungen.

**Wie stark ist der Effekt "Challenge-Skill-Balance"?** Die Meta-Analyse von Fong, Zaleski & Leach (Journal of Positive Psychology, online 2014, oft als 2015 zitiert; 28 Studien) findet einen *moderaten* Zusammenhang zwischen Challenge-Skill-Balance und Flow, einen kleineren mit intrinsischer Motivation. Klare Ziele und Kontrollgefühl tragen ähnlich robust bei (https://www.instituteofcoaching.org/resources/challenge%E2%80%93skill-balance-and-antecedents-flow-meta-analytic-investigation). [mittel] Folgerung: Balance allein erzeugt keinen Flow. Ziele und Kontrolle sind gleichrangige Hebel.

**Kritik.** Das populäre "Flow-Kanal"-Diagramm sagt nichts darüber, ob es einen Unterschied macht, wenn Skill die Challenge übersteigt oder umgekehrt; Balance führt nicht zwangsläufig zu Flow (Zusammenfassung u. a. in PMC9022035). Peifer & Engeser (2021) bündeln Flow in drei Meta-Komponenten: Absorption, wahrgenommene Demand-Skill-Balance, Freude. [mittel]

**Übertragung auf Spiele.** Sweetser & Wyeth (2005, "GameFlow: A Model for Evaluating Player Enjoyment in Games", ACM Computers in Entertainment 3(3)) übersetzen Flow in acht Elemente: Konzentration, Herausforderung, Fähigkeiten, Kontrolle, klare Ziele, Feedback, Immersion, soziale Interaktion. Das Modell unterschied in Experten-Reviews ein gut und ein schlecht bewertetes Echtzeit-Strategiespiel. [mittel; Validierung schmal: zwei Spiele, Experten statt Spieler]

**Chen (2007).** Jenova Chen, "Flow in Games (and Everything Else)", Communications of the ACM 50(4):31–34, DOI 10.1145/1232743.1232769 (https://khoury.northeastern.edu/~lieber/courses/csu670/f08/materials/p31-chen-flow-in-games.pdf). Kernthese: Spieler haben *individuelle* Flow-Zonen. Ein statisches Schwierigkeitsprofil hält den Durchschnittsspieler, verliert aber Hardcore- und Anfänger-Spieler. Chen plädiert dafür, Spielern eingebettete Wahlmöglichkeiten zu geben, mit denen sie ihre Schwierigkeit selbst steuern, ohne dass das wie ein Menü wirkt. Beispiel: sein Thesis-Spiel *flOw* (2006), in dem man selbst entscheidet, wann man tiefer taucht. Chen warnt zugleich, dass bloßes Hinzufügen von Optionen nicht reicht. [hoch für die Aussage; Chens Lösung selbst ist Designargument, kein Experiment]

### 5.2 Dynamic Difficulty Adjustment (DDA)

| Quelle | Design | Befund | Konfidenz |
|---|---|---|---|
| Hunicke & Chapman (2004), "AI for Dynamic Difficulty Adjustment in Games", Hamlet-System auf Half-Life-Engine (https://users.cs.northwestern.edu/~hunicke/pubs/Hamlet.pdf) | Konzept + Implementierung; Inventory Theory schätzt, ob der Spieler bald scheitert, und steuert Angebot (Health, Munition) und Nachfrage (Gegner) | Paper selbst enthält *keine* Evaluation, nur eine geplante Studie ("keep them alive longer" bei gleicher Erregung). Hamlet soll iterativ eingreifen und Anpassungen verbergen | hoch (Inhalt), Effekt: n/a |
| Hunicke (2005), "The Case for Dynamic Difficulty Adjustment in Games", ACM ACE 2005, DOI 10.1145/1178477.1178573 | Folgestudie mit Hamlet | Ergebnisse konnte ich nicht im Volltext prüfen | nicht verifiziert |
| Denisova & Cairns (2015), CHI PLAY, "Adaptation in Digital Games: The Effect of Challenge Adjustment on Player Performance and Experience" (https://www-users.york.ac.uk/~pc530/pubs/Denisova_CHIPLAY15.pdf) | Verdeckte Timer-Anpassung nach Leistung | Experimentalgruppe erlebte das Spiel als immersiver | niedrig–mittel (kleine Laborstudie) |
| Denisova & Cairns (2019), Entertainment Computing (https://eprints.whiterose.ac.uk/139704) | Spielern wird *gesagt*, das Spiel passe sich an, mit oder ohne echte Anpassung | Mehr Immersion, wenn Spieler an Anpassung glauben, egal ob sie stattfand: Placebo-Effekt | mittel |
| Constant & Levieux (2019), CHI, "Dynamic Difficulty Adjustment Impact on Players' Confidence" (https://hal.archives-ouvertes.fr/hal-02141897v1) | Drei Spiele (logisch, motorisch, sensorisch), Selbstvertrauen über In-Game-Wetten gemessen | DDA verändert, wie sicher Spieler ihren Erfolg einschätzen; Richtung und Größe nicht im Volltext geprüft | niedrig |
| Systematic Review "Closing the Loop" (2025, arXiv 2505.01351) | 23 Studien 2015–2025 | Vollständige Schleifen (Spielerdaten → Modell → Anpassung) sind selten; Evidenz heterogen | mittel |

**Synthese.** Es gibt keine Meta-Analyse mit gepoolter Effektstärke für DDA auf Spielerlebnis (Suche ohne Treffer, Stand Dezember 2026). Einzelstudien zeigen kleine positive Effekte auf Immersion. Der Placebo-Befund ist der praktisch wichtigste: Ein Teil des Nutzens entsteht aus dem *Gefühl* fairer Herausforderung, nicht aus der Mechanik. [mittel]

**Spannungsfeld Transparenz.** Hamlet und viele kommerzielle Systeme (Rubber-Banding in Rennspielen) verbergen DDA. Verborgene Anpassung kann Spieler um echte Meisterschaft betrügen. Wird sie entdeckt, untergräbt sie Vertrauen (Denisova & Cairns 2015 nennen das Risiko eines "watered down experience"). Chen und Celeste setzen dagegen auf *spielergesteuerte*, sichtbare Anpassung. [Interpretation]

### 5.3 Sägezahn-Kurve, Interest Curve

Die Sägezahn-Kurve ist eine Praktiker-Heuristik: Die Schwierigkeit steigt innerhalb einer Einheit (Level, Welt, Run) an, fällt nach einem Höhepunkt (Boss, neue Mechanik) ab und steigt dann von einem höheren Sockel erneut. Neue Mechaniken werden *unter* dem aktuellen Können eingeführt, damit Spieler sie gefahrlos lernen (Beispiele und Begründung u. a.: "Reflections on Difficulty Pacing in Puzzledorf", https://www.gamedeveloper.com/game-platforms/reflections-on-difficulty-pacing-in-i-puzzledorf-i-; "Understanding the Flow Channel in Game Design", https://gamedeveloper.com/design/understanding-the-flow-channel-in-game-design). Verwandt: Jesse Schells "Interest Curve". [Praxiswissen; konsistent mit Flow-Theorie, aber kein kontrolliertes Experiment gefunden]

Die Kurve verbindet zwei Flow-Bedingungen: Die Spitze liefert die Dehnung, das Tal liefert das Kompetenzerleben und Zeit, die neue Fähigkeit anzuwenden. Rogue-likes legen zwei Kurven übereinander: eine pro Run, eine über Meta-Progression (siehe Kapitel 7).

### 5.4 Onboarding und First-Time User Experience (FTUE)

**Stärkster Befund: Tutorials helfen nur bei komplexen Spielen.** Andersen, O'Rourke, Liu, Snider, Lowdermilk, Truong, Cooper & Popović (2012), "The Impact of Tutorials on Games of Varying Complexity", CHI 2012 (https://grail.cs.washington.edu/projects/game-abtesting/chi2012/). A/B-Test mit über 45.000 Spielern, acht Tutorial-Varianten, drei Spiele (Refraction, Hello Worlds, Foldit). Im komplexesten Spiel (Foldit) steigerten Tutorials die Spielzeit um bis zu 29 %. In den zwei einfacheren Spielen gab es keinen signifikanten Effekt. Spieler lernten dort mehr durch Ausprobieren als durch Text. [hoch: große Stichprobe, echtes Feld-Experiment; Einschränkung: Lern-/Puzzlespiele, 2012, Web-Flash-Kontext]

**Roblox-Plattformwissen.** Roblox Creator Docs (abgerufen 2026-12-09):
- FTUE-Erfolg = Day-1-Retention plus Onboarding-Ziele; Spieler "decide their interest in a game within minutes"; Ziel: Spaß "ideally in 5 minutes or less" (https://create.roblox.com/docs/production/game-design/onboarding, https://create.roblox.com/docs/production/analytics/retention).
- Funnel-Schritte messen, Abbruchstellen per Experiments A/B-testen; frühe XP-Schwellen niedrig halten; Starter-Items dosiert; Onboarding mit einem bewusst gestalteten "moment of joy" beenden; kurz-, mittel- und langfristige Ziele sichtbar machen.
- Techniken: visuelle Hinweise (Pfeile, leuchtende Pfade), kontextuelle Tutorials (ausgelöst durch neue Zone oder Waffe), zeitgesteuerte Hinweise nur für Spieler, die hängen bleiben (https://create.roblox.com/docs/production/game-design/onboarding-techniques).
- Retention-Zuordnung: D1 ↔ Core Loop, FTUE, Performance; D7 ↔ Progressionssystem; D30 ↔ Endgame und soziale Systeme. Keine Benchmark-Prozentwerte angegeben. [hoch für den Doku-Inhalt; die Zuordnung selbst ist Plattform-Heuristik]

### 5.5 Scheitern, Retry, Assist Mode

**Fehlertoleranz in der Steuerung.** Maddy Thorson (Celeste) beschrieb 2020 die versteckten Hilfen: Coyote Time (Sprung zählt kurz nach Verlassen der Kante noch), Jump Buffering (zu früh gedrückter Sprung wird beim Landen ausgeführt), Corner Correction bei Sprung und Dash ("Celeste & Forgiveness", https://maddymakesgames.com/articles/celeste_and_forgiveness/). Thorson betont, diese Techniken nicht erfunden zu haben. [hoch für die Beschreibung; Wirkung auf Spieler: Praxiswissen]

**Celeste Assist Mode (2018).** Optionen: Spielgeschwindigkeit, unendliche Ausdauer, zusätzliche Air-Dashes, Unverwundbarkeit. Ursprünglich "Cheat Mode" genannt; Thorson fand den Namen "judgmental". Ziel: "a fluid experience where players are safe to float around between loosely-defined difficulty levels ... without judgement" (Vice, 07.02.2018, https://www.vice.com/en/article/celeste-difficulty-assist-mode). Der ursprüngliche Hinweistext ("We recommend playing without Assist Mode your first time") wurde nach Kritik aus der Accessibility-Community überarbeitet zu "Assist Mode allows you to modify the game's rules to fit your specific needs" (https://www.vice.com/en/article/celeste-assist-mode-change-and-accessibility). Thorson selbst: "Assist Mode breaks the game", bot ihn trotzdem an. [hoch]

**Lehre.** Assist-Optionen funktionieren, wenn sie (a) granular sind, (b) ohne Bestrafung oder Spott angeboten werden und (c) der Standardmodus die Designabsicht trägt.

### Für eigene Spiele:

1. **Erste 5 Minuten messen, nicht raten.** Funnel-Events pro FTUE-Schritt loggen (Roblox: Funnel-Analytics, Experiments). Ziel: Spaß in unter 5 Minuten, D1 als Leitmetrik.
2. **Tutorial nur bei Komplexität.** Für einfache Roblox-Spiele: kein Text-Tutorial, sondern ein sicherer Raum zum Ausprobieren, visuelle Hinweise und zeitgesteuerte Tipps nur für Hängenbleibende (Andersen et al. 2012).
3. **Sägezahn pro Welt.** Neue Mechanik leicht einführen → steigern → Höhepunkt → Ruhephase mit Belohnung → nächste Mechanik. Nie zwei neue Mechaniken gleichzeitig.
4. **Spielergesteuerte Schwierigkeit statt versteckter DDA.** Sichtbare Wahl (optionale Bonus-Wege, Assist-Schalter, "Leichter Weg / Schwerer Weg") passt zu Chen und Celeste und ist ehrlicher gegenüber Kindern. Verdeckte DDA nur dezent (z. B. etwas mehr Health-Drops nach drei Toden).
5. **Fehlertoleranz einbauen.** Coyote Time, Input Buffer, großzügige Hitboxen zugunsten des Spielers, sofortiger Respawn nahe am Fehlerort. Kinder scheitern öfter an der Steuerung als am Konzept.
6. **Assist-Optionen wertfrei benennen.** Kein "Easy (für Babys)", kein Achievement-Entzug, keine Bezahl-Abkürzung als Ersatz für Assist (siehe Kapitel 6: Pay-to-Skip).

### Quellen

- Nakamura, J. & Csikszentmihalyi, M. (2002): The Concept of Flow. In: Handbook of Positive Psychology. Oxford UP. Autorität: Begründer des Flow-Konzepts. Beitrag: drei Vorbedingungen.
- Abuhamdeh, S. (2020): Investigating the Flow Experience: Key Conceptual and Operational Issues. Frontiers in Psychology 11:158. https://www.frontiersin.org/articles/10.3389/fpsyg.2020.00158/full. Peer-reviewed. Beitrag: Trennung Zustand vs. Bedingungen.
- Fong, C. J., Zaleski, D. J. & Leach, J. K. (2014/2015): The challenge–skill balance and antecedents of flow: A meta-analytic investigation. Journal of Positive Psychology. https://www.instituteofcoaching.org/resources/challenge%E2%80%93skill-balance-and-antecedents-flow-meta-analytic-investigation. Meta-Analyse. Beitrag: Effektgröße "moderat", Ziele und Kontrolle gleich wichtig.
- Sweetser, P. & Wyeth, P. (2005): GameFlow. ACM Computers in Entertainment 3(3). https://core.ac.uk/download/10916682.pdf. Beitrag: acht Elemente.
- Chen, J. (2007): Flow in Games (and Everything Else). CACM 50(4):31–34. https://khoury.northeastern.edu/~lieber/courses/csu670/f08/materials/p31-chen-flow-in-games.pdf. Designer (flOw, Journey). Beitrag: individuelle Flow-Zonen, spielergesteuerte Anpassung.
- Hunicke, R. & Chapman, V. (2004): AI for Dynamic Difficulty Adjustment in Games. https://users.cs.northwestern.edu/~hunicke/pubs/Hamlet.pdf. Beitrag: Hamlet-Architektur (Volltext geprüft).
- Hunicke, R. (2005): The Case for Dynamic Difficulty Adjustment in Games. ACE 2005. DOI 10.1145/1178477.1178573. Nur Metadaten geprüft.
- Denisova, A. & Cairns, P. (2015): Adaptation in Digital Games. CHI PLAY. https://www-users.york.ac.uk/~pc530/pubs/Denisova_CHIPLAY15.pdf. Beitrag: verdeckte Timer-DDA → mehr Immersion.
- Denisova, A. & Cairns, P. (2019): Player experience and deceptive expectations of difficulty adaptation in digital games. Entertainment Computing. https://eprints.whiterose.ac.uk/139704. Beitrag: Placebo-Effekt.
- Constant, T. & Levieux, G. (2019): Dynamic Difficulty Adjustment Impact on Players' Confidence. CHI 2019. https://hal.archives-ouvertes.fr/hal-02141897v1. Nur Abstract.
- Closing the Loop: A Systematic Review of Experience-Driven Game Adaptation (2025). https://arxiv.org/html/2505.01351v2. Preprint. Beitrag: Evidenzlage heterogen.
- Andersen, E. et al. (2012): The Impact of Tutorials on Games of Varying Complexity. CHI 2012. https://grail.cs.washington.edu/projects/game-abtesting/chi2012/. Beitrag: 45.000-Spieler-Experiment.
- Roblox Creator Docs: Onboarding; Onboarding techniques; Retention. https://create.roblox.com/docs/production/game-design/onboarding, https://create.roblox.com/docs/production/game-design/onboarding-techniques, https://create.roblox.com/docs/production/analytics/retention. Plattformbetreiber; abgerufen 2026-12-09.
- Thorson, M. (2020): Celeste & Forgiveness. https://maddymakesgames.com/articles/celeste_and_forgiveness/. Entwicklerin. Beitrag: Fehlertoleranz-Techniken.
- Vice (2018): Celeste difficulty / Assist Mode. https://www.vice.com/en/article/celeste-difficulty-assist-mode; https://www.vice.com/en/article/celeste-assist-mode-change-and-accessibility. Fachjournalismus mit Entwicklerzitaten.
- Gamedeveloper.com: Puzzledorf-Pacing; Flow Channel. Praktiker-Blogs; Beitrag: Sägezahn-Heuristik.

---

## 6. Ethik und Dark Patterns

### 6.1 Begriff und Taxonomie

**Definition.** Zagal, Björk & Lewis (2013), "Dark Patterns in the Design of Games", Foundations of Digital Games (FDG) 2013, S. 39–46 (Volltext: http://gup.ub.gu.se/records/fulltext/177148/177148.pdf). Finale Definition (wörtlich): *"A dark game design pattern is a pattern used intentionally by a game creator to cause negative experiences for players which are against their best interests and likely to happen without their consent."* [hoch, Volltext geprüft]

| Kategorie | Pattern (Zagal et al. 2013) | Kern |
|---|---|---|
| Temporal | Grinding | Repetitive Arbeit streckt Spielzeit künstlich |
| Temporal | Playing by Appointment | Spieler muss zu vom Spiel diktierten Zeiten spielen; problematisch erst durch Strafen wie "withering" (Ernte verdirbt, FarmVille) |
| Monetär | Pay to Skip | Bezahlen, um Grind oder Wartezeit zu überspringen |
| Monetär | Pre-Delivered Content | Bereits ausgelieferte Inhalte nur gegen Aufpreis freigeschaltet |
| Monetär | Monetized Rivalries ("Pay to Win") | Wettbewerb (Bestenliste) wird nur durch Kauf von Vorteilen erreichbar |
| Sozial | Social Pyramid Schemes | Fortschritt hängt vom Anwerben von Freunden ab |
| Sozial | Impersonation | Spiel sendet Nachrichten im Namen von Freunden ("Betty sent you a gift") |
| Offen diskutiert | Psychological Tricks | Künstliche Verknappung ("One Time Offer! You will NEVER see this offer again!"), Anti-soziales Verhalten fördern |

Die Seite darkpattern.games ergänzt "psychologisch" als vierte Kategorie und dient als Datenbasis für Studien zu ca. 1.500 Mobile-Spielen ("Level Up or Game Over", arXiv 2412.05039, https://arxiv.org/abs/2412.05039). [mittel]

**Gegenposition.** Deterding, Stenros & Montola (2020), "Against 'Dark Game Design Patterns'", DiGRA 2020 Abstract Proceedings (https://eprints.whiterose.ac.uk/156460): "Dunkelheit" sei kontextabhängig, Zagal et al. erklärten dennoch konkrete Patterns pauschal für dunkel. Grinding etwa ist in vielen RPGs gewollt. [mittel; nur Einleitung/Gliederung gelesen] Praktische Konsequenz: nicht die Mechanik ist schuld, sondern ihre Verbindung mit Absicht, Schaden und fehlender Einwilligung. Genau dort setzen Regulierer an.

### 6.2 Predatory Monetization (King & Delfabbro)

- King, D. L. & Delfabbro, P. H. (2018): "Predatory monetization schemes in video games (e.g. 'loot boxes') and internet gaming disorder", Editorial in *Addiction* 113(11):1967–1969, DOI 10.1111/add.14286 (https://researchnow.flinders.edu.au/en/publications/predatory-monetization-schemes-in-video-games-eg-loot-boxes-and-i/). These: Kaufsysteme verschleiern oder verzögern die Langzeitkosten, bis Spieler finanziell und psychologisch investiert sind. Taktiken: begrenzte Produkt-Offenlegung, unvermeidliche Kaufaufforderungen, manipulierte Belohnungsausgänge, Ausnutzung von Spielerdaten. [hoch für Inhalt; Editorial = Argument, keine Studie]
- King & Delfabbro (2019): "Video Game Monetization (e.g., 'Loot Boxes'): a Blueprint for Practical Social Responsibility Measures", International Journal of Mental Health and Addiction 17(1):166–179, DOI 10.1007/s11469-018-0009-3. Vorschläge zu Spieldesign, Transparenz und Genauigkeit der Monetarisierung. Xiao & Henderson (IJMHA 19:177–192, DOI 10.1007/s11469-019-00164-4) halten die Vorschläge für ohne Regulierung kaum durchsetzbar. [mittel]
- **Evidenz Loot Box ↔ Problemglücksspiel.** Spicer et al. (2022), New Media & Society 24(4):1001–1022 (https://www.open-access.bcu.ac.uk/14466): 12 von 13 Publikationen positiv, mittlerer Zusammenhang r = .27; Kausalrichtung ungeklärt; Finanzierung durch GambleAware. [mittel: Korrelation, keine Kausalität]

### 6.3 Verbraucherschutz und EU-Regulierung (chronologisch)

| Datum | Akteur | Inhalt | Status |
|---|---|---|---|
| 31.05.2022 | Forbrukerrådet (Norwegen), "Insert Coin" (https://www.forbrukerradet.no/report-on-loot-boxes-insert-coin; PDF https://storage02.forbrukerradet.no/media/2022/05/2022-05-31-insert-coin-publish.pdf) | Sechs Forderungen: (1) Verbot manipulativen Designs, (2) Preise in Echtgeld, (3) keine bezahlten Loot Boxes und kein Pay-to-Win in Spielen, die Minderjährige nutzen, (4) Transparenz für Forschung und Behörden, Opt-out aus algorithmischer Beeinflussung, (5) stärkere Durchsetzung, (6) Totalverbot bezahlter Loot Boxes als letztes Mittel. Unterstützt von ca. 20 Verbraucherverbänden aus 18 Ländern (laut BEUC/Presse) | Forderungspapier |
| 12.09.2024 | BEUC + 22 Mitgliedsorganisationen aus 17 Ländern (https://beuc.eu/game-over) | Beschwerde bei EU-Kommission und CPC-Netzwerk: In-Game-Währungen verschleiern Kosten, Bundle-Größen erzwingen Überkauf; Forderung: Preise immer in Echtgeld; Kinder geben in Europa im Schnitt 39 € pro Monat für In-Game-Käufe aus (BEUC-Angabe) | Beschwerde |
| 21.03.2025 | CPC-Netzwerk (EU-Verbraucherbehörden) | "Key Principles on In-game Virtual Currencies": klare Echtgeldpreise, kein erzwungener Überkauf von Währung, Widerrufsrecht; gelten für Währung, die mit Echtgeld kaufbar ist; laut Dokument "no guarantee for compliance" (https://www.twobirds.com/en/insights/2025/global/regulatory-spotlight-virtual-currency-vs-consumer-law-part-2) | Behördliche Leitlinie |
| Okt. 2026 | CPC-Netzwerk | Koordinierte Aktion gegen neun (laut PocketGamer zehn genannte) Spielefirmen, u. a. King, Supercell, Mojang, Riot, Ubisoft (https://www.lewissilkin.com/insights/2026/10/15/eu-consumer-protection-network-launches-action-involving-nine-video-games-compani-102o5do; https://pocketgamer.biz/europes-cpc-targets-king-supercell-mojang-and-others-over-virtual-currencies) | Durchsetzung läuft |
| 11.11.2026 | EU-Kommission, Vorschlag Digital Fairness Act (DFA) | Siehe unten | Vorschlag, nicht in Kraft |

**DFA-Vorschlag (11.11.2026), spieleseitig** (nach Pinsent Masons, https://www.pinsentmasons.com/out-law/analysis/digital-fairness-act-proposal-puts-video-game-monetisation-models-in-focus, und Lewis Silkin, https://www.lewissilkin.com/insights/2026/11/12/come-on-now-play-fair-what-the-digital-fairness-act-means-for-video-games-102o9e6; Primärtext nicht selbst geprüft) [mittel]:
- **Art. 10 + Annex I:** Verbot von Interfaces, die "likely to deceive or manipulate consumers" sind; per-se-verboten u. a. dauerhafte Verknappungsbotschaften und das Ablehnen eines Angebots als "falsche Wahl" darzustellen (Confirmshaming).
- **Art. 14:** Für Items, die mit bezahlter virtueller Währung gekauft werden, muss der Echtgeldwert (ggf. geschätzt, ohne Mengenrabatte) angezeigt werden.
- **Art. 15:** Bezahlte "variable reward systems" (Loot Boxes, Glücksräder, Kartenpacks): Inhalte und Wahrscheinlichkeiten offenlegen; Spieler müssen sie leicht abschalten können; für Minderjährige verboten bzw. deaktiviert.
- **Art. 16 + Erwägungsgrund 65:** Pay-to-Win und Pay-to-Progress für Minderjährige verboten; genannt werden "artificial difficulty barriers" und Fortschrittstempo, das den kostenlosen Weg illusorisch macht.
- **Art. 17:** Recht, suchtfördernde Features abzuschalten, ausdrücklich genannt: Autoplay, Benachrichtigungen ohne Bezug zur Spieleraktivität, **Belohnungen für Logins in regelmäßigen Abständen**.
- **Minderjährige:** Bezahlte virtuelle Währung standardmäßig aus, nur mit Elternfreigabe. Als "an Minderjährige gerichtet" gilt laut Erwägungsgrund 62 jedes Spiel mit PEGI-Einstufung unter 18. Die Branche (game, Video Games Europe, EGDF) kritisiert genau diesen Punkt scharf.
- Impact Assessment: Loot Boxes in 46 % der untersuchten Spiele, davon 78 % mit virtuellen Währungen.

### 6.4 Plattformregeln (Stand des Abrufs 2026-12-09)

**Apple App Store Review Guidelines** (https://developer.apple.com/app-store/review/guidelines/):
- 3.1.1: *"Apps offering 'loot boxes' or other mechanisms that provide randomized virtual items for purchase must disclose the odds of receiving each type of item to customers prior to purchase."* (eingeführt 2017)
- 1.3 Kids Category: keine Links nach außen, keine Kaufmöglichkeiten oder Ablenkungen für Kinder außer hinter einem Parental Gate; grundsätzlich keine Third-Party-Analytics und -Werbung (eng begrenzte Ausnahmen). [hoch]

**Google Play** (https://support.google.com/googleplay/android-developer/answer/9858738; Families: https://support.google.com/googleplay/android-developer/answer/9893335):
- Seit Mai 2019: Apps mit zufälligen virtuellen Items "must clearly disclose the odds of receiving those items" vor dem Kauf und zeitnah zum Kauf.
- Families Policy: kein Interstitial direkt beim App-Start; Werbung, die das Spiel unterbricht, auch Rewarded/Opt-in, muss nach 5 Sekunden schließbar sein; verboten sind "shocking or emotionally manipulative tactics to encourage ads viewing or in-app purchases" und fehlende Unterscheidung zwischen virtuellen Münzen und Echtgeld; keine personalisierte Werbung für Kinder. [hoch]

**Roblox** (Creator Hub, abgerufen 2026-12-09):
- **Paid Random Items Policy** (https://create.roblox.com/docs/production/monetization/paid-random-items): alle möglichen Ergebnisse und echte numerische Quoten vor dem Kauf anzeigen; Prozente summieren sich auf exakt 100 %; gilt auch für indirekte Käufe (mit Robux gekaufte Spielwährung) und für Odds-Booster (Luck-Boosts, Pity-Systeme), deren veränderte Quoten live angezeigt werden müssen. `PolicyService:GetPolicyInfoForPlayerAsync()` liefert `ArePaidRandomItemsRestricted`; ist es `true`, darf der Spieler keine bezahlten Zufallsgeneratoren nutzen (Alternativen: verdienbarer Gratis-Weg, feste vorab offengelegte Reihenfolge, Direktkauf, Entfernen). Bei `IsPaidItemTradingAllowed = false` darf er Ergebnisse nicht handeln. [hoch]
- **Monetarisierungs-Leitfaden** (https://create.roblox.com/docs/production/monetization): *"Users must never be misled, confused, or pressured into purchases in ways they did not intend"*; "avoid using pushy or urgent messages when interacting with minors"; keine falsche Verknappung, keine ungenauen oder sich neu startenden Countdowns, keine Dauer-"Rabatte"; "GET IT NOW" → "View Item". [hoch]
- **Werbung** (DevForum "New Advertising Policies & Standards", 20.03.2026, Updates bis 04.12.2026, https://devforum.roblox.com/t/new-advertising-policies-standards/4527365): Seit 04.05.2026 dürfen altersgerechte Werbeformate allen Altersgruppen gezeigt werden (18+, 13–17, unter 13). *"Any rewarded advertising formats are not permitted for U13 users"*, einschließlich Avatar-Items oder Developer Products als Belohnung. Eigene Rewarded-Video-Implementierungen sind seit 04.05.2026 verboten, nur noch das native Format. Bestimmte Branchen (Lebensmittel, Kosmetik, Pharma, Finanzen) nicht für U13. [hoch; ältere Quellen mit "keine Werbung unter 13" sind überholt]
- **Content Maturity Labels** (https://create.roblox.com/docs/production/promotion/content-maturity): Minimal/Mild → Roblox Kids (5–8) und Roblox Select (9–15); Moderate → Select (9–15) und Standard (16+); "Content May Vary" → altersgeprüft 16+; Restricted → altersverifiziert 18+. Ohne Fragebogen wird ein Spiel wie "Moderate" behandelt. Spielbares Glücksspiel, auch simuliertes, ist verboten; nicht spielbare Glücksspiel-Optik nur ab 13. Bezahlte Zufallsitems werden im Fragebogen unter Käufen abgefragt, nicht unter Glücksspiel. Hinweis: Kids-/Select-Spiele ohne IARC-Rating bis 26.01.2027 können in Australien aus dem Katalog fallen. [hoch; "Experience Guidelines" heißen inzwischen "Content Maturity"]

### 6.5 Präzedenzfall: FTC v. Epic Games (19.12.2022)

Quelle: FTC-Pressemitteilung (https://www.ftc.gov/news-events/news/press-releases/2022/12/fortnite-video-game-maker-epic-games-pay-more-half-billion-dollars-over-ftc-allegations); Bestätigung durch NPR, CNBC, Orrick. [hoch]
- **275 Mio. USD** Zivilstrafe wegen COPPA, damals die höchste Strafe für einen Verstoß gegen eine FTC-Regel. Vorwürfe: Daten von unter 13-Jährigen ohne Elterneinwilligung; Voice- und Text-Chat standardmäßig an; Mitarbeiter hatten schon 2017 Opt-in gefordert; Löschanfragen von Eltern erschwert.
- **245 Mio. USD** Rückerstattung wegen Dark Patterns: verwirrende Tastenbelegung löste Käufe mit einem Tastendruck aus (z. B. beim Aufwecken aus dem Sleep-Modus, während Ladebildschirmen); Kinder kauften bis 2018 V-Bucks ohne Zustimmung; Konten von Kunden, die Abbuchungen anfochten, wurden gesperrt; Storno- und Erstattungsfunktionen "purposefully obscured" nach interner Testung.
- Auflagen: keine Dark Patterns zum Belasten, keine Belastung ohne ausdrückliche Zustimmung; Chat für Kinder und Teens nur per Opt-in. Vergleich ohne Schuldeingeständnis.

### 6.6 Abgeleitete rote Linien

| Rote Linie | Begründung (Quelle) |
|---|---|
| Keine bezahlten Zufallsbelohnungen (Loot Boxes, Gacha, Glücksräder gegen Robux oder gekaufte Währung) | DFA Art. 15 für Minderjährige; Insert Coin; Spicer et al. 2022; Roblox-Spieler sind überwiegend jung |
| Kein Pay-to-Win, kein Pay-to-Progress, keine künstlichen Schwierigkeitsmauern, die Kauf nahelegen | DFA Art. 16; Zagal: Monetized Rivalries, Pay to Skip |
| Jeder Preis sichtbar in Echtgeld bzw. Robux, keine Zwischenwährung, deren Bundles Restguthaben erzwingen | DFA Art. 14; CPC Key Principles 2025; BEUC 2024 |
| Keine falsche Dringlichkeit: keine Fake-Countdowns, kein "nur heute", keine Dauer-Rabatte, kein Confirmshaming ("Nein, ich will schwach bleiben") | Roblox Monetization Guide; DFA Annex I |
| Kein Kauf mit einem Tastendruck, kein Kauf-Button neben Spielaktions-Buttons, immer Bestätigungsschritt | FTC v. Epic |
| Kein Rewarded Ad für unter 13; keine eigene Werbe-Integration an Roblox vorbei | Roblox Advertising Standards 2026 |
| Keine Bestrafung für Pausen (Verderben, Streak-Verlust ohne Reparatur, "Freunde warten auf dich"-Push) | Zagal: Playing by Appointment; DFA Art. 17 |
| Kein Fortschritt, der Einladungen von Freunden erfordert; keine Nachrichten im Namen von Freunden | Zagal: Social Pyramid Schemes, Impersonation |
| Chat und Datenerhebung für Kinder standardmäßig aus; keine personenbezogenen Daten, die nicht nötig sind | FTC v. Epic (COPPA); Google Families; Apple 1.3 |
| Simuliertes Glücksspiel (Slots, Würfel um Einsätze) überhaupt nicht | Roblox Community Standards via Content-Maturity-Doku |

### Für eigene Spiele:

1. **"Würde ich das meinem Kind erklären wollen?"-Test** als festen Review-Schritt vor jedem Monetarisierungs-Feature. Das minderjährige Teammitglied darf ein Veto einlegen; es ist die Zielgruppe.
2. **Monetarisierung nur kosmetisch oder als einmaliger Direktkauf mit fester, sichtbarer Gegenleistung** (Gamepass mit klarem Inhalt). Keine Zufallskäufe, auch nicht mit Odds-Anzeige: legal auf Roblox, aber gegen DFA-Richtung und Reputationsrisiko.
3. **Content-Maturity-Fragebogen ehrlich ausfüllen** und auf Minimal/Mild zielen, damit das Spiel Roblox Kids und Select erreicht. Das ist zugleich die Distribution für ein Kinderspiel.
4. **UI-Regel:** Kaufdialoge immer mit zweitem Schritt, nie unter einem Spielaktions-Button, neutrale Texte ("Shop öffnen" statt "JETZT HOLEN!").
5. **Pausen sind erlaubt.** Energie-Systeme, Verderben und Streaks nur ohne Strafcharakter (siehe Kapitel 9). Keine Push-Mechanik außerhalb des Spiels.
6. **Policy-Check halbjährlich.** Roblox-Ad-Regeln haben sich 2026 zweimal geändert, DFA ist im Gesetzgebungsverfahren. Datum der letzten Prüfung im README vermerken.

### Quellen

- Zagal, J. P., Björk, S. & Lewis, C. (2013): Dark Patterns in the Design of Games. FDG 2013. http://gup.ub.gu.se/records/fulltext/177148/177148.pdf. Peer-reviewed, Volltext geprüft. Beitrag: Definition, Taxonomie.
- Deterding, S., Stenros, J. & Montola, M. (2020): Against "Dark Game Design Patterns". DiGRA 2020. https://eprints.whiterose.ac.uk/156460. Beitrag: Gegenposition.
- "Level Up or Game Over: Exploring How Dark Patterns Shape Mobile Games" (2024). https://arxiv.org/abs/2412.05039. Preprint. Beitrag: vierte Kategorie, darkpattern.games.
- King, D. L. & Delfabbro, P. H. (2018): Predatory monetization schemes ... Addiction 113(11). DOI 10.1111/add.14286. Beitrag: Begriff "predatory monetization".
- King, D. L. & Delfabbro, P. H. (2019): Video Game Monetization (e.g., 'Loot Boxes'): a Blueprint for Practical Social Responsibility Measures. IJMHA 17(1). DOI 10.1007/s11469-018-0009-3.
- Xiao, L. Y. & Henderson, L. L. (2021): Towards an Ethical Game Design Solution to Loot Boxes. IJMHA 19. DOI 10.1007/s11469-019-00164-4.
- Spicer, S. G. et al. (2022): Loot boxes, problem gambling and problem video gaming: A systematic review and meta-synthesis. New Media & Society 24(4). https://www.open-access.bcu.ac.uk/14466. Beitrag: r = .27.
- Forbrukerrådet (2022): Insert Coin. https://www.forbrukerradet.no/report-on-loot-boxes-insert-coin. Staatlich finanzierte Verbraucherorganisation. Beitrag: sechs Forderungen.
- BEUC (2024): Game Over / Beschwerde. https://beuc.eu/game-over. EU-Verbraucherdachverband.
- CPC Key Principles (2025), via Bird & Bird: https://www.twobirds.com/en/insights/2025/global/regulatory-spotlight-virtual-currency-vs-consumer-law-part-2.
- CPC-Aktion Okt. 2026: Lewis Silkin, https://www.lewissilkin.com/insights/2026/10/15/eu-consumer-protection-network-launches-action-involving-nine-video-games-compani-102o5do; PocketGamer.biz, https://pocketgamer.biz/europes-cpc-targets-king-supercell-mojang-and-others-over-virtual-currencies.
- DFA-Vorschlag 11.11.2026: Pinsent Masons, https://www.pinsentmasons.com/out-law/analysis/digital-fairness-act-proposal-puts-video-game-monetisation-models-in-focus; Lewis Silkin, https://www.lewissilkin.com/insights/2026/11/12/come-on-now-play-fair-what-the-digital-fairness-act-means-for-video-games-102o9e6; EP Legislative Train, https://www.europarl.europa.eu/legislative-train/theme-protecting-our-democracy-upholding-our-values/file-digital-fairness-act. Kanzlei-Analysen (Sekundärquellen).
- Apple App Store Review Guidelines, 3.1.1 und 1.3. https://developer.apple.com/app-store/review/guidelines/. Abgerufen 2026-12-09.
- Google Play: Payments/Loot-Box-Policy, https://support.google.com/googleplay/android-developer/answer/9858738; Families Policy, https://support.google.com/googleplay/android-developer/answer/9893335. Abgerufen 2026-12-09.
- Roblox: Paid Random Items, https://create.roblox.com/docs/production/monetization/paid-random-items; Monetization, https://create.roblox.com/docs/production/monetization; Content Maturity, https://create.roblox.com/docs/production/promotion/content-maturity; Advertising Standards, https://devforum.roblox.com/t/new-advertising-policies-standards/4527365. Plattformbetreiber.
- FTC (2022): Fortnite Video Game Maker Epic Games to Pay More Than Half a Billion Dollars. https://www.ftc.gov/news-events/news/press-releases/2022/12/fortnite-video-game-maker-epic-games-pay-more-half-billion-dollars-over-ftc-allegations. US-Behörde; Vorwürfe, keine Urteilsfeststellungen.

---

## 7. Core Loop, Meta Loop, Progression und Idle-Mathematik

### 7.1 Begriffe

**Core Loop.** Roblox definiert: *"A game's core loop is the central gameplay through which an entire game is built"*, mit drei Teilen: (1) Minute-to-Minute-Interaktion, (2) die am häufigsten wiederholte Aktionsfolge, (3) eine Progression Engine. *"Without a progression system, a game becomes repetitive, boring, and shallow."* Beispiel Action-RPG: Erkunden → Kämpfen → Upgrade-Baum (https://create.roblox.com/docs/production/game-design/core-loops). [hoch für die Definition]

**Loops vs. Arcs.** Daniel Cook (Lostgarden, "Loops and Arcs", 2012) unterscheidet Loops, die durch Wiederholung Meisterschaft aufbauen, von Arcs, also einmal konsumierten, autorenhaften Inhalten (Story, Emotion). Arcs ermüden bei Wiederholung; Spiele kombinieren beides ("loop-arc sandwich"). [mittel; Originalessay nicht abgerufen, nur Sekundärzusammenfassungen und Cooks Folien]

**Verschachtelte Loops (Arbeitsmodell).** [Praxiswissen, über Quellen hinweg konsistent]

| Ebene | Dauer | Frage des Spielers | Beispiel Vampire Survivors | Beispiel Clash Royale (Stand 2016) |
|---|---|---|---|---|
| Moment-Loop | Sekunden | "Treffe ich?" | Laufen, ausweichen, XP-Edelsteine sammeln | Karte ausspielen, Elixier managen |
| Session-/Run-Loop | 3–30 Min. | "Gewinne ich diese Runde?" | Level-up → Waffe/Passiv wählen → Evolution, Run endet nach max. 30 Min. | Ein 3-Minuten-Match |
| Meta-Loop | Tage/Wochen | "Werde ich stärker / habe ich mehr Optionen?" | Gold aus Runs → PowerUps zwischen Runs (kostenlos rückerstattbar), neue Charaktere und Stages | Truhen → Karten und Gold → Karten-Upgrades → neue Arena mit neuem Kartenpool |

Quellen der Beispiele: Vampire Survivors: Gold als Meta-Währung, PowerUps zwischen Runs, freies Zurücksetzen fördert Experimente (Port University/The Conversation, https://corporate-governance.docstore.port.ac.uk/news-events-and-blogs/blogs/popular-culture/vampire-survivors-how-developers-used-gambling-psychology-to-create-a-bafta-winning-game; "The Secret Sauce of Vampire Survivors", https://jboger.substack.com/p/the-secret-sauce-of-vampire-survivors). Der gleiche Artikel betont: Kein Run fühlt sich verschwendet an, weil immer Gold übrig bleibt. Er weist auch auf glücksspielnahe Elemente hin (Truhen-Animation, variable Belohnung), allerdings ohne Echtgeld. Clash Royale: Deconstructor of Fun (2016), "Clash Royale – Deconstructing Supercell's Next Billion Dollar Game" (https://www.deconstructoroffun.com/blog//2016/02/clash-royale-next-billion-dollar-game.html): Battle-Loop plus Meta-Loop aus Deck-Bau und Upgrades; Truhen-Timer von 3 bis 8 Stunden; Monetarisierung über Gacha-Upgrades und Timer-Beschleunigung. [mittel; Clash Royale hat sein Truhensystem seitdem verändert, der Stand ist 2016]

**Ethik-Querverweis.** Das Clash-Royale-Muster von 2016 ist genau das, was Zagal "Playing by Appointment" und "Pay to Skip" nennt und was DFA Art. 15/16 für Minderjährige einschränkt. Vampire Survivors zeigt, dass ein Meta-Loop ohne Timer und Kauf trägt: Das Spiel kostete beim Launch wenige Euro, der niedrige Preis war laut Entwickler Luca Galante Absicht (GamesRadar, https://www.gamesradar.com/games/roguelike/on-steam-alone-i-probably-have-3-000-hours-nobody-loves-vampire-survivors-more-than-its-creator-who-once-thought-nobody-would-play-it-for-more-than-two-hours-and-ironically-says-short-games-rule).

### 7.2 Progressionssysteme

| Typ | Was wächst | Stärke | Risiko |
|---|---|---|---|
| Vertikal (Power) | Zahlen: Schaden, HP, Produktion | Sofort spürbar, leicht verständlich | Power Creep; macht Inhalte trivial; Einfallstor für Pay-to-Win |
| Horizontal (Optionen) | Neue Charaktere, Waffen, Wege, Kosmetik | Mehr Abwechslung ohne Balanceverlust; Fairness im Multiplayer | Weniger "Zahlenrausch" |
| Mastery (Skill) | Können des Spielers | Intrinsisch, unbegrenzt | Unsichtbar ohne Feedback (Ranglisten, Zeiten, Abzeichen) |
| Unlock (Content) | Zugang zu Welten, Modi | Klare Ziele | Gatekeeping, wenn zu langsam |
| XP/Level | Meta-Zahl als Zusammenfassung | Überall verständlich | Wirkt leer, wenn Level nichts freischaltet |

[Begriffe: Praxiswissen. Bezug zu Evidenz: Klare Ziele und Feedback sind Flow-Bedingungen (Kap. 5); Sailer & Homner zeigen, dass Fiktion und soziale Interaktion Gamification-Effekte verstärken (Kap. 9).]

**Roblox-Retention-Zuordnung** (https://create.roblox.com/docs/production/analytics/retention): D1 ↔ Core Loop und FTUE, D7 ↔ Progression, D30 ↔ Endgame, regelmäßige Inhalte, soziale Mechaniken (Handel, Gilden, Ranglisten). Daraus folgt eine Bau-Reihenfolge: zuerst Moment-Loop, dann Run-Loop, dann Meta-Loop.

### 7.3 Idle-/Incremental-Mathematik

Grundlage: Anthony Pecorella (Kongregate), "The Math of Idle Games", Teil I (13.10.2016, https://www.gamedeveloper.com/design/the-math-of-idle-games-part-i), Teil II (https://gamedeveloper.com/disciplines/the-math-of-idle-games-part-ii), Teil III (01.02.2017, https://www.gamedeveloper.com/design/the-math-of-idle-games-part-iii); Spreadsheets: kon.gg/idle-math-spreadsheets; GDC-Europe-Talk 2016 "Quest for Progress". [hoch, Primärtexte geprüft]

**Kernformeln (Teil I):**

```
cost_next        = cost_base * rate_growth ^ owned
production_total = (production_base * owned) * multipliers
cost_bulk(n)     = b * r^k * (r^n - 1) / (r - 1)          # n kaufen, k besessen
max_affordable   = floor( log( c*(r-1) / (b*r^k) + 1 ) / log(r) )
```

- **Der Motor:** Kosten wachsen exponentiell, Produktion pro Generator linear. Exponentiell schlägt polynomiell immer; ohne Multiplikatoren (Meilensteine, Upgrades) stockt der Fortschritt. Das Design besteht darin, *wann* er stockt.
- **Beispiele:** AdVenture Capitalist, Lemonade Stand: rate = 1.07, Basis ≈ 4, 1.67/s (Pecorella). Cookie Clicker: rate = 1.15 (Cookie Clicker Wiki, https://cookieclicker.wiki.gg/wiki/Buildings; bestätigt in arXiv 1808.07540).
- **Faustzahlen (eigene Rechnung):** Bei r = 1.07 verdoppeln sich die Kosten alle ≈ 10,2 Käufe, das 100. Exemplar kostet ≈ 811× Basis. Bei r = 1.15 verdoppeln sie sich alle ≈ 5 Käufe, das 100. Exemplar kostet ≈ 1 Mio.× Basis. Kleine Änderungen an r verschieben die "Wand" massiv.

**Prestige (Teil III):** Reset gegen Prestige-Währung bzw. dauerhafte Multiplikatoren. Zweck: Gefühl des "Leiter-Kletterns" und Zahlen wieder in handhabbare Bereiche bringen.

| Spiel | Formel | Bedeutung |
|---|---|---|
| AdVenture Capitalist | p = 150 · √(c_Lifetime / 10^15) | Doppelt so viel Prestige braucht ca. 3–4× Erträge |
| Cookie Clicker | p = ∛(c_Lifetime / 10^12) | Verdopplung braucht ca. 8× Erträge |
| Realm Grinder | (√(1 + 8·c_Max/10^12) − 1) / 2 | Reset am gleichen Punkt bringt nichts |
| Egg, Inc. | Δp = (c_Run / 10^6)^0.14 | Verdopplung braucht ca. 128×; dämpft Idle-Zeit; Offline-Fortschritt auf 2 h gedeckelt |

Pecorella betont: Fortschritt soll "bumpy" sein, mit schnellen und langsamen Phasen, nicht glatt. Spieler setzen oft nach einem großen Meilenstein *nicht* sofort zurück, weil der Abschnitt danach schnell läuft.

### 7.4 Session-Design

- **Session-Länge bewusst wählen.** Run-Loops von 5–15 Minuten passen zu Kindern und Roblox-Sessions [Praxiswissen]; Roblox nennt "time to fun" ≤ 5 Minuten.
- **Natürliche Stoppunkte** (Run-Ende, Level-Ende) sind ethisch besser als künstliche Ankerpunkte (Timer, die zum Zurückkommen zwingen). Zagal: Ein Timer ist "not a bad thing per se", problematisch wird erst die Strafe fürs Verpassen.
- **Offline-Fortschritt deckeln** (Egg, Inc.: 2 h): belohnt Rückkehr, ohne Dauer-Online-Druck oder Wecker-Spielen zu erzeugen.
- **DFA Art. 17** nennt Login-Belohnungen in festen Intervallen und Benachrichtigungen ohne Bezug zur Aktivität als abschaltbar zu machende "addictive design"-Features.

### Für eigene Spiele:

1. **Loop-Steckbrief vor dem ersten Code:** Für jedes Spiel eine Tabelle Moment / Run / Meta mit Verb, Dauer und Belohnung. Fehlt der Moment-Loop-Spaß, hilft kein Meta-Loop.
2. **Bau-Reihenfolge nach Retention:** Moment-Loop polieren (D1) → Progression (D7) → Endgame und Soziales (D30). Erst messen, dann die nächste Schicht.
3. **Meta-Loop ohne Wartezeit und ohne Kauf:** Wie Vampire Survivors: Jeder Run gibt Meta-Währung, Upgrades sind rückerstattbar, kein Timer, kein Speed-up gegen Robux.
4. **Horizontal vor vertikal** in allem, was Spieler gegeneinander vergleicht. Vertikale Power nur im Einzelspieler-Fortschritt; kaufbare Items nur kosmetisch.
5. **Idle-Spiel als Tabelle simulieren, bevor es gebaut wird:** rate_growth 1.07–1.15 testen, Prestige-Exponent wählen (√ = freundlich, ∛ = zäh), Ziel "Wand alle 10–20 Minuten, gebrochen durch einen Multiplikator". Pecorellas Spreadsheets als Startpunkt.
6. **Offline-Fortschritt mit Deckel** (z. B. 2–8 h) statt Energie-Systemen; keine Strafe für Abwesenheit.

### Quellen

- Roblox Creator Docs: Core loops, https://create.roblox.com/docs/production/game-design/core-loops; Retention, https://create.roblox.com/docs/production/analytics/retention. Plattformbetreiber.
- Cook, D. (2012): Loops and Arcs. Lostgarden. Nur über Sekundärquellen (mechanicsofmagic.com Sketchnotes) und Cooks Folien erschlossen.
- Deconstructor of Fun (2016): Clash Royale – Deconstructing Supercell's Next Billion Dollar Game. https://www.deconstructoroffun.com/blog//2016/02/clash-royale-next-billion-dollar-game.html. Branchenanalyse-Blog, Stand 2016.
- University of Portsmouth / The Conversation: Vampire Survivors and gambling psychology. https://corporate-governance.docstore.port.ac.uk/news-events-and-blogs/blogs/popular-culture/vampire-survivors-how-developers-used-gambling-psychology-to-create-a-bafta-winning-game. Akademischer Kommentar.
- Boger, J.: The Secret Sauce of Vampire Survivors. https://jboger.substack.com/p/the-secret-sauce-of-vampire-survivors. Praktiker-Analyse.
- GamesRadar: Interview Luca Galante. https://www.gamesradar.com/games/roguelike/on-steam-alone-i-probably-have-3-000-hours-nobody-loves-vampire-survivors-more-than-its-creator-who-once-thought-nobody-would-play-it-for-more-than-two-hours-and-ironically-says-short-games-rule.
- Pecorella, A. (2016/2017): The Math of Idle Games, Parts I–III. https://www.gamedeveloper.com/design/the-math-of-idle-games-part-i; https://gamedeveloper.com/disciplines/the-math-of-idle-games-part-ii; https://www.gamedeveloper.com/design/the-math-of-idle-games-part-iii. Autorität: Kongregate-Produktleitung für Idle-Spiele. Beitrag: alle Formeln.
- Cookie Clicker Wiki: Buildings. https://cookieclicker.wiki.gg/wiki/Buildings; arXiv 1808.07540 (Cookie-Clicker-Analyse). Beitrag: rate 1.15.
- Zagal et al. (2013), DFA-Analysen: siehe Kapitel 6.

---

## 8. Game Feel und Juice

### 8.1 Begriffe und Kanon

- **Steve Swink, "Game Feel: A Game Designer's Guide to Virtual Sensation"** (Morgan Kaufmann/CRC, ISBN 978-0123743282; Erscheinungsjahr je nach Quelle 2008 oder 2009). Definition: *"real-time control of virtual objects in a simulated space, with interactions emphasized by polish"* (https://en.wikipedia.org/wiki/Game_feel). Drei Bausteine: Echtzeit-Kontrolle (Input → Reaktion ohne spürbare Latenz), simulierter Raum (Kollision, Physik, Kontext), Polish (Animation, Sound, Effekte, die Physikalität suggerieren). Spätere Forschung hält die Definition für zu eng (arXiv 2011.09201). [hoch]
- **Martin Jonasson & Petri Purho, "Juice It or Lose It"**, GDC Europe 2012, Independent Games Summit (https://gdcvault.com/play/1016487/Juice-It-or-Lose). Demo: ein schmuckloser Breakout-Klon wird Schritt für Schritt "saftig": Tweening/Easing von Position, Rotation, Skalierung; Farbe; Screen Shake; Trails; Partikel; Sound; Gesichter auf Blöcken. Leitsatz sinngemäß: maximaler Output für minimalen Input. [mittel; Technikliste aus Sekundärquellen (Uni Bayreuth Vorlesungsfolien), Video nicht vollständig geprüft]
- **Jan Willem Nijman (Vlambeer), "The Art of Screenshake"**, INDIGO Classes 2013. Ein langweiliger Top-down-Shooter wird mit vielen kleinen Tricks aufgewertet; Folien-Zusammenfassung nennt u. a. Animation und Sound, weniger Gegner-HP, mehr Schüsse und Gegner, größere Explosionen, Permanenz (Rauch, Hülsen, Leichen bleiben liegen), Kamera-Kick und Shake, Slow-Motion (Uni Bayreuth, https://medienwissenschaft.uni-bayreuth.de/wp-content/uploads/GxD-10-Game-Feel.pdf). [niedrig–mittel: Liste sekundär; nicht mit dem Control-Conference-Talk über "30 Tweaks" verwechseln]
- **Masahiro Sakurai, "Masahiro Sakurai on Creating Games"** (YouTube, ab 2022): Hit-Stop = kurzes Einfrieren beider Beteiligter bei einem Treffer, um Wucht zu betonen; Folgevideo "8 Hit-Stop-Techniken" (09.12.2022); Famitsu-Kolumne 2015 trennt Hitstop (visuelle Betonung) von Hitstun (Handlungsunfähigkeit). (https://www.gonintendo.com/contents/13581-sakurai-s-latest-game-dev-video-features-8-hit-stop-techniques; https://sourcegaming.info/2015/11/11/thoughts-on-hitstop-sakurais-famitsu-column-vol-490-1/) [mittel]
- **Maddy Thorson, "Celeste & Forgiveness"** (2020): Coyote Time, Jump Buffering, Corner Correction (siehe 5.5).

### 8.2 Evidenz vs. Lore

| Studie | Design | Befund | Konfidenz |
|---|---|---|---|
| Juul & Begy (2016), "Good Feedback for Bad Players? A Preliminary Study of 'Juicy' Interface Feedback" (https://adk.elsevierpure.com/en/publications/good-feedback-for-bad-players-a-preliminary-study-of-juicy-interf) | Zwei mechanisch identische Versionen, minimal vs. stark redundantes AV-Feedback | Juicy-Version insgesamt besser bewertet, **aber Spieler schnitten schlechter ab**; Hypothesen nur teilweise bestätigt | niedrig (Poster, vorläufig) |
| Hicks, Dickinson, Holopainen & Gerling (2018), "Good Game Feel: An Empirically Grounded Framework for Juicy Design", DiGRA 2018 (https://dl.digra.org/index.php/dl/article/view/936) | Umfrage unter 17 Entwicklern, Affinity-Diagramm, angewendet auf Candy Crush und Downwell | Framework (Analysewerkzeug), keine Wirkungsmessung | mittel (als Framework) |
| Hicks, Gerling, Dickinson & Vanden Abeele (2019), "Juicy Game Design: Understanding the Impact of Visual Embellishments on Player Experience", CHI PLAY 2019, DOI 10.1145/3311350.3347171 (https://core.ac.uk/download/492524999.pdf) | Studie 1: N = 40, zwei Forschungsspiele; Studie 2: Quake 3 Arena | Visuelle Ausschmückung erhöht die *visuelle Attraktivität* aller Spiele, wirkt auf Kompetenzerleben u. ä. **nur unter bestimmten Bedingungen** | mittel |
| Kao (2020), "The Effects of Juiciness in an Action RPG", Entertainment Computing 34:100359 | N = 3.018, vier Stufen: keine, mittel, hoch, extrem | Mittel und hoch schlagen keine *und* extrem über alle Maße; keine und extreme Juiciness senkten das Erleben | mittel–hoch (große Stichprobe, ein Spiel) |
| Kao, Ballou, Gerling, Breitsohl & Deterding (2024), "How does Juicy Game Feedback Motivate? Testing Curiosity, Competence, and Effectance", CHI 2024 (https://spiral.imperial.ac.uk/entities/publication/253c32f5-d124-4a23-88b5-9aaaf114608d) | Präregistriert, N = 1.699, 2×2 + Kontrolle: Verstärkung, Erfolgsabhängigkeit, Variabilität | **Erfolgsabhängiges Feedback** stärkte Effectance, Kompetenz und Neugier; reine **Verstärkung senkte** sie unerwartet; Neugier war der stärkste Prädiktor für Spaß und der einzige für freiwillige Spielzeit | hoch (präregistriert, groß) |

**Synthese.** [mittel–hoch]
1. Juice ist **kein linearer Regler**. Es gibt ein Optimum (Kao 2020); zu viel schadet.
2. Was wirkt, ist **Feedback, das an Spielerleistung gekoppelt ist** (Kao et al. 2024). Effekte, die immer feuern, egal ob der Spieler gut war, tragen wenig oder schaden.
3. Juice verbessert sicher die **Optik und Attraktivität**, nicht automatisch Kompetenz oder Leistung; es kann Leistung sogar senken (Juul & Begy 2016), vermutlich durch visuelle Überlastung.
4. **Lore ohne Evidenz:** konkrete Parameterwerte (Frames Hit-Stop, Coyote-Time-Millisekunden, Shake-Amplitude). Es gibt verbreitete Startwerte, aber keine Studien, die sie stützen.

### 8.3 Checkliste Juice-Techniken

| Technik | Was | Startwert [Praxiswissen, nicht belegt] | Hinweis |
|---|---|---|---|
| Tweening/Easing | Bewegungen und UI mit Ease-Out/Elastic statt linear | 0,1–0,3 s für UI | Roblox: `TweenService`; Web: CSS-Transitions |
| Squash & Stretch | Objekt staucht beim Landen, streckt beim Sprung | 10–30 % Skalierung | Klassisches Animationsprinzip (Disney) |
| Hit-Stop | Kurzes Einfrieren bei Treffer | wenige Frames (ca. 30–100 ms), skaliert mit Schadenshöhe | Sakurai; nur bei *bedeutsamen* Treffern |
| Screen Shake | Kamera-Rütteln bei Wucht | klein, schnell abklingend | **Abschaltbar machen** (Reisekrankheit, Barrierefreiheit) |
| Partikel | Funken, Staub, Konfetti | wenige, kurzlebig | Mobil-Performance beachten (Roblox: viele Spieler auf schwachen Handys) |
| Sound | Jede Aktion hörbar, Tonhöhe leicht variieren | ±5–10 % Pitch-Variation | Sound ist oft der billigste Hebel |
| Flash/Farbe | Treffer-Aufblitzen weiß/rot | 1–3 Frames | Keine schnellen Vollbild-Blitze (Epilepsie-Risiko) |
| Permanenz | Spuren bleiben (Hülsen, Krater) | zeitlich begrenzen | Nijman |
| Coyote Time | Sprung kurz nach Kantenverlust erlaubt | ca. 0,08–0,15 s | Thorson |
| Input Buffering | Zu früh gedrückter Input wird gemerkt | ca. 0,1–0,15 s | Thorson |
| Corner Correction | Kanten-Kollision wird um wenige Pixel/Studs korrigiert | wenige Einheiten | Thorson |
| Erfolgsgekoppelte Steigerung | Effekte wachsen mit Combo/Leistung | z. B. ab 3er-Combo | Kao et al. 2024: das ist der belegte Hebel |

### Für eigene Spiele:

1. **Erst Steuerung, dann Glitzer.** Latenzarme Kontrolle plus Coyote Time und Input Buffer zuerst; diese Fehlertoleranz hilft Kindern direkt.
2. **Feedback an Leistung koppeln.** Große Effekte für gute Aktionen (Combo, Perfect, Kopftreffer), kleine für Routine. Nicht jede Münze braucht Konfetti.
3. **Juice-Regler einbauen** (eine globale Intensitätsvariable 0–1) und Stufen "mittel" vs. "hoch" mit Playtestern vergleichen. Kao 2020: Das Optimum liegt in der Mitte.
4. **Einstellungen für Shake und Blitze** ab Version 1: "Kamerawackeln aus", "Blitze reduzieren". Kostet wenig, schützt empfindliche Spieler.
5. **Sound zuerst** als billigsten Juice-Hebel: jede Spieleraktion mit kurzem, leicht variierten Sound.
6. **Kata-Vorschlag:** Den Breakout-Ansatz von Jonasson & Purho als Übung nachbauen: ein nacktes Mini-Spiel in 10 Schritten "saftig" machen und nach jedem Schritt kurz testen. Eignet sich gut als gemeinsames Projekt mit dem jüngeren Teammitglied.

### Quellen

- Swink, S. (2008/2009): Game Feel: A Game Designer's Guide to Virtual Sensation. Morgan Kaufmann. ISBN 978-0123743282. Definition via https://en.wikipedia.org/wiki/Game_feel. Standardwerk.
- Designing Game Feel: A Survey (2020), arXiv 2011.09201 (Autoren Pichlmair & Johansen laut Vorwissen, nicht geprüft). https://arxiv.org/pdf/2011.09201. Beitrag: Kritik an Swinks Definition, Überblick.
- Jonasson, M. & Purho, P. (2012): Juice It or Lose It. GDC Europe. https://gdcvault.com/play/1016487/Juice-It-or-Lose. Indie-Entwickler.
- Nijman, J. W. (2013): The Art of Screenshake. INDIGO Classes. Technikliste via Uni Bayreuth: https://medienwissenschaft.uni-bayreuth.de/wp-content/uploads/GxD-10-Game-Feel.pdf.
- Sakurai, M. (2022): Hit-Stop-Videos; Famitsu-Kolumne 2015. https://www.gonintendo.com/contents/13581-sakurai-s-latest-game-dev-video-features-8-hit-stop-techniques; https://sourcegaming.info/2015/11/11/thoughts-on-hitstop-sakurais-famitsu-column-vol-490-1/.
- Thorson, M. (2020): Celeste & Forgiveness. https://maddymakesgames.com/articles/celeste_and_forgiveness/.
- Juul, J. & Begy, J. S. (2016): Good Feedback for Bad Players? https://adk.elsevierpure.com/en/publications/good-feedback-for-bad-players-a-preliminary-study-of-juicy-interf.
- Hicks, K. et al. (2018): Good Game Feel. DiGRA 2018. https://dl.digra.org/index.php/dl/article/view/936.
- Hicks, K. et al. (2019): Juicy Game Design. CHI PLAY 2019. DOI 10.1145/3311350.3347171. https://core.ac.uk/download/492524999.pdf.
- Kao, D. (2020): The Effects of Juiciness in an Action RPG. Entertainment Computing 34:100359. DOI 10.1016/j.entcom.2020.100359.
- Kao, D., Ballou, N., Gerling, K., Breitsohl, H. & Deterding, S. (2024): How does Juicy Game Feedback Motivate? CHI 2024. https://spiral.imperial.ac.uk/entities/publication/253c32f5-d124-4a23-88b5-9aaaf114608d.

---

## 9. Gamification außerhalb von Spielen

### 9.1 Was die Forschung zeigt

| Quelle | Umfang | Kernbefund | Konfidenz |
|---|---|---|---|
| Hamari, Koivisto & Sarsa (2014), "Does Gamification Work? A Literature Review of Empirical Studies on Gamification", HICSS 2014, S. 3025–3034, DOI 10.1109/HICSS.2014.377 (https://research.aalto.fi/fi/publications/does-gamification-work-a-literature-review-of-empirical-studies-o/) | 24 empirische Studien | Überwiegend positive Effekte, aber stark abhängig vom **Kontext** und von den **Nutzern** | mittel (frühe, kleine Basis) |
| Koivisto & Hamari (2019), "The rise of motivational information systems: A review of gamification research", Int. J. of Information Management 45:191–210, DOI 10.1016/j.ijinfomgt.2018.10.013 (https://trepo.tuni.fi/bitstream/10024/115953/2/the_rise_of_motivational_2019.pdf) | 819 Studien | Häufigste Kontexte: Bildung, Gesundheit, Crowdsourcing; häufigste Mittel: Punkte, Badges, Leaderboards; Ergebnisse tendenziell positiv, aber **auffällig viele gemischte Ergebnisse**; Forschung theoretisch uneinheitlich | mittel–hoch |
| Sailer & Homner (2020), "The Gamification of Learning: a Meta-analysis", Educational Psychology Review 32:77–112, DOI 10.1007/s10648-019-09498-w (https://opus.bibliothek.uni-augsburg.de/opus4/frontdoor/index/index/docId/109056) | Meta-Analyse, Random-Effects | **Kognitiv g = .49** (95 % KI [0.30; 0.69], k = 19, N = 1.686); **motivational g = .36** ([0.18; 0.54], k = 16, N = 2.246); **behavioral g = .25** ([0.04; 0.46], k = 9, N = 951). Nur der kognitive Effekt blieb in methodisch strengen Studien stabil. Moderatoren für Verhalten: **Spielfiktion** und **soziale Interaktion**; Kombination aus Wettbewerb und Kooperation besonders wirksam | hoch |
| Mekler, Brühlmann, Tuch & Opwis (2017), Computers in Human Behavior 71:525–534 | Experiment 2×4, Bild-Tagging | Punkte, Level, Leaderboards steigerten die **Leistung** (mehr Tags), aber **nicht** intrinsische Motivation oder Kompetenzerleben; Elemente wirkten als extrinsische Anreize | mittel |
| Hanus & Fox (2015), "Assessing the effects of gamification in the classroom", Computers & Education 80:152–161 | Längsschnitt, Semester | Gamifizierter Kurs (Badges, Leaderboard, Münzen): **niedrigere** intrinsische Motivation, Zufriedenheit und Prüfungsnoten | niedrig–mittel (nur Sekundärberichte geprüft; ein Kurs) |

**Synthese.** Gamification hat im Lernen kleine bis mittlere Effekte; der Effekt auf Lernergebnisse ist am robustesten. Motivations- und Verhaltenseffekte sind kleiner und weniger stabil. Reine PBL-Schichten (Points, Badges, Leaderboards) erhöhen Output, aber nicht zuverlässig die innere Motivation. Am besten wirken Geschichte/Fiktion und soziale Elemente. [mittel–hoch]

### 9.2 Kritik

**Überveredelungseffekt (Overjustification).** Deci, Koestner & Ryan (1999), "A Meta-Analytic Review of Experiments Examining the Effects of Extrinsic Rewards on Intrinsic Motivation", Psychological Bulletin 125(6):627–668 (Abstract im Volltext geprüft): 128 Studien. Engagement-, completion- und performance-contingent rewards senkten die freiwillige intrinsische Motivation (d = −0.40, −0.36, −0.28), ebenso alle greifbaren und alle *erwarteten* Belohnungen. **Positives Feedback steigerte** freiwilliges Verhalten (d = +0.33) und Interesse (d = +0.31). **Greifbare Belohnungen schadeten Kindern stärker als Studierenden**; verbales Lob half Kindern weniger. [hoch] Gegenposition: Cameron & Pierce (1994) und Folgearbeiten fanden geringere Schäden; die Debatte dreht sich um Meta-Analyse-Methodik (Kommentar im selben Heft). Für Kinderspiele ist der Befund trotzdem relevant: Wer eine an sich spaßige Tätigkeit mit erwarteten, greifbaren Belohnungen versieht, riskiert, dass sie ohne Belohnung weniger gemacht wird.

**Bogost: "Exploitationware".** Ian Bogost, "Persuasive Games: Exploitationware" (Gamasutra, 03.05.2011, https://gamedeveloper.com/business/feature-gamification-no-exploitationware) und "Gamification is Bullshit" (Blog, 08.08.2011, Wharton Gamification Symposium, https://www.bogost.com/blog/gamification_is_bullshit.shtml): Gamification übernehme das Einfache, Sichere und Langweilige an Spielen (Punkte, Abzeichen) statt des Schwierigen, Fremden und Magischen, und diene Unternehmen zur Ausbeutung von Nutzern. Später nennt er Fitness-Tracking als dauerhaft erfolgreichen Anwendungsfall (Quartz, https://qz.com/1786977). [hoch für Position; normatives Argument]

### 9.3 Fallstudie Duolingo-Streak

Alle Zahlen sind **unternehmensberichtet**. Das Unternehmen hat ein Interesse an positiver Darstellung; A/B-Tests werden ohne Stichproben und Konfidenzintervalle veröffentlicht. Korrelationen ("Nutzer mit Streak ...") sind durch Selbstselektion verzerrt.

| Datum | Quelle | Aussage | Art |
|---|---|---|---|
| 10.05.2017 | Duolingo-Blog, K. H. Loh (https://blog.duolingo.com/how-streaks-keep-duolingo-learners-committed-to-their-language-goals) | Streak Wager (Gems auf 7 weitere Tage setzen): D1-, D7- und D14-Retention signifikant besser, D7 **+14 %**; Weekend Amulet: 4 % wahrscheinlicher Rückkehr nach einer Woche; DAU sinkt am Wochenende um 5–10 % | A/B-Test |
| 19.11.2020 | Duolingo-Blog, A. Yu (https://blog.duolingo.com/improving-the-streak/) | Lernende mit 7-Tage-Streak **2,4×** so wahrscheinlich am nächsten Tag aktiv; Streak-Überarbeitung: +40 % Lernende mit 7+-Streak, **+3,3 % D14-Retention**, +1 % DAU; Anteil der Tageslernenden mit 7+-Streak von ca. 1/3 auf etwas über 1/2 | Korrelation + A/B (relative Werte) |
| 31.01.2022 | Duolingo-Blog, O. Mansur (https://blog.duolingo.com/how-duolingo-streak-builds-habit/) | 7-Tage-Streak → **3,6×** wahrscheinlicher Kursabschluss; Meilenstein-Animation **+1,7 %** D7-Retention neuer Lernender; bis zu zwei Streak Freezes **+0,38 %** tägliche Aktive; über 6 Mio. Nutzer mit 7+-Streak | Korrelation + A/B |
| Q4/FY2021 | Shareholder Letter (https://capedge.com/filing/1562088/0001562088-22-000033/DUOL-8K/file/3) | 1,5 Mio. DAUs mit Streak über 365 Tage | Investor-Kommunikation |
| 31.12.2024 | Form 10-K FY2024 (SEC, https://www.sec.gov/Archives/edgar/data/1562088/000156208825000042/duol-20241231.htm) | ca. **32 Mio.** DAUs mit 7+-Streak, ca. **10 Mio.** mit 365+-Streak; Streak = "the number of days in a row a lesson is completed" | SEC-Filing |
| Q4 2024 | Shareholder Letter (https://investors.duolingo.com/news-releases/news-release-details/duolingo-finishes-2024-51-daus-growth-more-40-million-daus-and) | DAU 40,5 Mio. (+51 % ggü. Vorjahr) | Investor-Kommunikation |

Grob gerechnet hatte Ende 2024 rund ein Viertel der DAUs einen Jahres-Streak. Die Zahlen sind nicht exakt vergleichbar: Stichtag vs. Quartalsmittel. [mittel]

**Unabhängige Evidenz zu Streaks.** Silverman & Barasch (2023), "On or Off Track: How (Broken) Streaks Affect Consumer Decisions", Journal of Consumer Research 49(6):1095–1117, DOI 10.1093/jcr/ucac029: Sieben Studien zeigen, dass ein intakter Streak in der Anzeige weiteres Verhalten fördert. Ein **gebrochener Streak senkt das Engagement**, stärker, wenn Nutzer sich selbst die Schuld geben, schwächer, wenn sie den Streak **reparieren** können. Nutzer brechen nach einem Streak-Verlust oft ab oder wechseln die Sprache, statt neu anzufangen (https://www.colorado.edu/business/news/2023/04/20/research-streaks-marketing-tech-barasch). [mittel–hoch]

**Deutung.** Streaks wirken, aber über **Verlustaversion**. Das ist der Grenzbereich zu Dark Patterns: Duolingo verkauft Streak Freezes gegen Gems (Screenshot: 400 Gems), monetarisiert also die Angst vor Verlust. Der DFA-Vorschlag (Art. 17) nennt Login-Belohnungen in festen Intervallen ausdrücklich als Feature, das Nutzer abschalten können müssen. Für Kinder ist ein strafender Streak schwer zu rechtfertigen; Deci et al. zeigen zudem, dass erwartete Belohnungen bei Kindern stärker schaden. [Interpretation, mittel]

### Für eigene Spiele:

1. **Feedback statt Bestechung.** Lob, sichtbarer Fortschritt und Können-Anzeigen (positives Feedback, d ≈ +0.3) statt erwarteter, greifbarer Belohnungen für Tätigkeiten, die schon Spaß machen.
2. **Fiktion und Soziales vor PBL.** Punkte und Badges nur als Spiegel echter Leistung; Wirkung entsteht durch Geschichte, Kooperation und freundlichen Wettbewerb (Sailer & Homner).
3. **Streak, wenn überhaupt, dann nachsichtig:** Wochen-Streak statt Tages-Streak (z. B. "3 von 7 Tagen"), kostenlose automatische Freezes, Reparatur möglich, nie gegen Robux. Keine Push-Nachricht "Dein Streak stirbt!".
4. **Abschaltbar machen.** Tägliche Belohnungen und Erinnerungen per Schalter deaktivierbar (DFA Art. 17 vorwegnehmen).
5. **Gebrochene Serien positiv rahmen:** "Bester Lauf: 12 Tage" bleibt sichtbar, statt "Streak verloren" (Silverman & Barasch: Selbstvorwurf verstärkt den Abbruch).
6. **Eigene Zahlen mit Vorsicht lesen:** Spieler mit Streak bleiben länger, aber vor allem, weil engagierte Spieler Streaks bauen. Kausalität nur per A/B-Test (Roblox Experiments) prüfen.

### Quellen

- Hamari, J., Koivisto, J. & Sarsa, H. (2014): Does Gamification Work? HICSS 2014. DOI 10.1109/HICSS.2014.377. https://research.aalto.fi/fi/publications/does-gamification-work-a-literature-review-of-empirical-studies-o/. Meistzitierte Übersicht.
- Koivisto, J. & Hamari, J. (2019): The rise of motivational information systems. IJIM 45. https://trepo.tuni.fi/bitstream/10024/115953/2/the_rise_of_motivational_2019.pdf.
- Sailer, M. & Homner, L. (2020): The Gamification of Learning: a Meta-analysis. Educational Psychology Review 32. https://opus.bibliothek.uni-augsburg.de/opus4/frontdoor/index/index/docId/109056. Beitrag: Effektgrößen.
- Mekler, E. D. et al. (2017): Towards understanding the effects of individual gamification elements on intrinsic motivation and performance. Computers in Human Behavior 71. https://glassmanlab.seas.harvard.edu/annotated_works/mekler17.pdf.
- Hanus, M. D. & Fox, J. (2015): Assessing the effects of gamification in the classroom. Computers & Education 80. Nur über Sekundärquellen geprüft (PMC8916940).
- Deci, E. L., Koestner, R. & Ryan, R. M. (1999): A Meta-Analytic Review of Experiments Examining the Effects of Extrinsic Rewards on Intrinsic Motivation. Psychological Bulletin 125(6). https://depts.washington.edu/techdocs/papers/deciExtrinsicRewardsAndIntrinsicMotivation99.pdf. Begründer der Self-Determination Theory; Abstract geprüft.
- Bogost, I. (2011): Persuasive Games: Exploitationware. https://gamedeveloper.com/business/feature-gamification-no-exploitationware; Gamification is Bullshit. https://www.bogost.com/blog/gamification_is_bullshit.shtml.
- Duolingo-Blog (2017, 2020, 2022): siehe Tabelle. Unternehmensquelle.
- Duolingo Form 10-K FY2024 (SEC). https://www.sec.gov/Archives/edgar/data/1562088/000156208825000042/duol-20241231.htm. Gesetzliche Pflichtveröffentlichung.
- Duolingo Q4 2024 Results. https://investors.duolingo.com/news-releases/news-release-details/duolingo-finishes-2024-51-daus-growth-more-40-million-daus-and.
- Silverman, J. & Barasch, A. (2023): On or Off Track. Journal of Consumer Research 49(6). DOI 10.1093/jcr/ucac029. https://www.colorado.edu/business/news/2023/04/20/research-streaks-marketing-tech-barasch.

---

## Anhang: Methodik, Suchprotokoll, offene Punkte

**Vorgehen.** Websuche (Standard-Modus) pro Thema, danach Abruf der Primärquellen (Policy-Seiten, Paper-Abstracts, SEC-Filing, FTC-Pressemitteilung). PDFs von Zagal et al. (2013), Hunicke & Chapman (2004), Denisova & Cairns (2015) und Deci et al. (1999) lokal mit `pdftotext` gelesen. Ausgeschlossen: Content-Farmen, nicht datierte SEO-Blogs als Belegquelle (nur als Praxiswissen markiert).

**Suchbegriffe (Auswahl).** "Flow in Games" Chen 2007 CACM; Hunicke 2005 DDA Hamlet; DDA meta-analysis player experience; Constant Levieux 2019; Denisova Cairns placebo; Celeste Assist Mode; sawtooth difficulty curve; Andersen 2012 tutorials; Roblox onboarding FTUE; Zagal Björk Lewis 2013; King Delfabbro 2018/2019; Forbrukerrådet Insert Coin; FTC Epic 520 million; Apple 3.1.1; Google Play loot box odds, Families policy; Roblox paid random items, ads under 13, content maturity, monetization; Digital Fairness Act 2026 video games; BEUC/CPC virtual currencies; Spicer loot box meta-synthesis; Pecorella Math of Idle Games; Cookie Clicker 1.15; Daniel Cook loops and arcs; Vampire Survivors meta; Clash Royale Deconstructor of Fun; Swink Game Feel; Juice it or lose it; Art of screenshake; Hicks 2018/2019; Kao 2020/2024; Juul Begy 2016; Sakurai hitstop; Celeste forgiveness; Hamari 2014; Koivisto Hamari 2019; Sailer Homner 2020; Deci Koestner Ryan 1999; Bogost exploitationware; Hanus Fox 2015; Mekler 2017; Duolingo streak blog, 10-K; Silverman Barasch 2023.

**Nicht verifiziert oder nur sekundär belegt.**
- Ergebnisse von Hunicke (2005, ACE): nur Metadaten.
- Richtung und Größe des Effekts bei Constant & Levieux (2019): nur Abstract.
- DFA-Vorschlag: Artikelnummern und Inhalte nur aus Kanzlei-Analysen (Pinsent Masons, Lewis Silkin); Dokumentnummer COM(2026) 1100 nur aus einer Suchzusammenfassung.
- CPC-Aktion Oktober 2026: neun vs. zehn genannte Firmen, uneinheitlich.
- Insert-Coin-Koalition "20 Verbände aus 18 Ländern": nur Presse/BEUC.
- Technikliste von Nijman (2013) und Details der Jonasson/Purho-Demo: nur Sekundärquellen, Videos nicht angesehen.
- Swink: Erscheinungsjahr 2008 vs. 2009 je nach Quelle.
- Autoren von arXiv 2011.09201 (Pichlmair & Johansen): aus Vorwissen, nicht geprüft.
- Hanus & Fox (2015): nur über Sekundärquellen.
- Cooks "Loops and Arcs" (2012): Originalessay nicht abgerufen.
- Alle Startwerte in der Juice-Checkliste (ms, %, Frames): Praxiswerte ohne Studienbeleg.
- Clash-Royale-Truhentimer: Stand 2016, heutiges System nicht geprüft.

**Was die Schlussfolgerungen ändern würde.** Eine echte Meta-Analyse zu DDA mit großen Effekten (spräche für mehr verdeckte Anpassung); eine abgeschwächte DFA-Endfassung (Minderjährigen-Definition über PEGI < 18 fällt); eine Änderung der Roblox-Regeln zu bezahlten Zufallsitems für Minderjährige; unabhängige Kausalstudien zu Streaks bei Kindern.
