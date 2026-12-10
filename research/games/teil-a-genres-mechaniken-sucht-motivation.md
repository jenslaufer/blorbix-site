# Teil A: Genres, Mechaniken, Sucht & Retention, Spielermotivation

Game-Design-Dossier für Blorbix Games (Roblox- und Web-Spiele). Stand: 9. Dezember 2026.

## Vorbemerkung: Forschungsfrage, Methode, Kernbefunde

**Forschungsfrage.** Welche belegten Modelle zu (1) Genre-Taxonomien, (2) Spielmechaniken, (3) Sucht/Retention und (4) Spielermotivation helfen einem kleinen Familienteam, bessere und verantwortungsvolle Roblox- und Web-Spiele zu bauen?

**Im Scope:** Peer-reviewte Studien, Primärquellen von Plattformen (Roblox Creator Docs, Steamworks), etablierte Design-Literatur, Branchen-Taxonomien. **Außerhalb:** Monetarisierungs-Optimierung im Detail, Rechtsberatung, Engine-Technik.

**Konfidenzlabels:** *hoch* = Primärquelle geprüft oder mehrere unabhängige Quellen; *mittel* = eine gute Quelle oder Sekundärquelle; *niedrig* = Einzelquelle, Branchendaten, nicht reproduziert; *spekulativ* = eigene Ableitung.

**Kernbefunde (BLUF)**

1. **Spielzeit ist kein guter Schadensindikator, Motivationsqualität schon.** Telemetrie-Studien mit Publisher-Daten (38.935 Spieler, 7 Publisher) finden „wenig bis keine Evidenz“ für einen kausalen Effekt der Spielzeit auf Wohlbefinden; Motivation und „gaming life fit“ zählen mehr (Vuorre et al. 2022; Ballou et al. 2025). *Konfidenz: hoch.*
2. **Gaming Disorder ist real, aber selten und schlecht gemessen.** Gepoolte Prävalenz 3,05 %, bei strengerer Stichprobenwahl 1,96 %; das Messinstrument erklärt 77 % der Varianz (Stevens et al. 2021). Przybylski et al. (2017) schätzen 0,3–1,0 % der Bevölkerung. *Konfidenz: hoch für die Zahlen, mittel für ihre Aussagekraft.*
3. **Der stärkste Risikohebel im Design ist bezahlter Zufall.** Lootbox-Ausgaben korrelieren mit Problemglücksspiel (Meta-Synthese: r = 0,27), deutlich stärker als andere In-Game-Käufe (η² 0,054 vs. 0,004). Kausalrichtung offen. *Konfidenz: hoch für die Korrelation.*
4. **Roblox belohnt algorithmisch Retention, kappt aber Spielzeit bei 60 Minuten pro Nutzer und Tag.** Wer Kinder über diese Grenze hinaus festhält, gewinnt im Ranking nichts. Bezahlter Zufall ist dort streng reguliert (Odds-Pflicht, Sperrpfad für eingeschränkte Nutzer). *Konfidenz: hoch (Primärquelle).*
5. **Bartles vier Typen sind ein Gesprächswerkzeug, keine Messung.** Empirisch unterdrücken sich Motive nicht gegenseitig (Yee 2006: r < 0,10 zwischen Komponenten). Für Design sind Quantic Foundrys 12 Motive und SDT (Kompetenz, Autonomie, Verbundenheit) belastbarer. *Konfidenz: hoch.*
6. **Gesunde Bindung entsteht aus erfüllten Grundbedürfnissen, problematische aus unerfüllten.** Geringe Bedürfnisbefriedigung geht mit obsessiver Leidenschaft und mehr Spielzeit einher; hohe Befriedigung mit Freude ohne mehr Stunden (Przybylski et al. 2009). *Konfidenz: mittel-hoch.*

---

## 1. Spieltypen und Genres: eine brauchbare Taxonomie

### 1.1 Warum Genre schwierig ist

Apperley (2006) argumentiert, dass marktübliche Genres Spiele nach ihrer Ähnlichkeit zu älteren Medien (Film, Literatur) sortieren und dabei das Wesentliche verdecken: die *Interaktion*. Er schlägt vor, Genres „ergodisch“, also über die Handlung des Spielers, zu verstehen, und diskutiert vier Großgenres als Fallstudien: **Simulation, Strategie, Action, Rollenspiel** (Apperley 2006, *Simulation & Gaming* 37(1): 6–23, https://doi.org/10.1177/1046878105282278). *Konfidenz: hoch (bibliografisch geprüft; Volltext nicht eingesehen).*

Praktische Folge: Kein einzelnes Genre-Label beschreibt ein Spiel. Alle großen Systeme arbeiten heute **mehrdimensional** (Genre + Mechanik + Thema + Perspektive + Sozialform).

### 1.2 Vier Taxonomien im Vergleich

| System | Struktur | Logik | Stärke | Schwäche |
|---|---|---|---|---|
| **Apperley (2006)** | 4 Großgenres | Kernhandlung (ergodisch) | theoretisch sauber | zu grob für Marktanalyse |
| **GameRefinery** (seit 2020, Update 04/2021) | Category → Genre → Subgenre | definierende Mechanik + Meta-Game; jedes Spiel genau *ein* Subgenre | vergleichbare Marktzahlen | erzwingt Eindeutigkeit, Hybride werden verkürzt |
| **Sensor Tower Game Taxonomy** (mit Deconstructor of Fun) | Genre/Subgenre + Themen, Art Style, Monetarisierung | > 70 Subgenres für die Top-20.000-Mobile-Spiele | sehr granular, mehrdimensional | proprietär, Zählung ändert sich |
| **Steam Tags** | Super-Genre / Genre / Sub-Genre, Visuals & Viewpoint, Themes & Moods, Features, Player Support | Entwickler + Community taggen; gewichtete Reihenfolge | Mehrfachlabels, Empfehlungslogik transparent | Community-Rauschen |
| **Roblox Experience Genres** (Update 2024) | 17 Genres mit Subgenres | Plattform-eigene Kategorien | direkt relevant für Blorbix | Labels ändern sich laufend |

Belege:
- **GameRefinery:** Drei Ebenen, vier Kategorien (Casual, Mid-core, Casino, Sports & Driving), ursprünglich 13 Genres; jedes Spiel erhält genau eine Kategorie, ein Genre, ein Subgenre; Klassifikation über „defining mechanics“, z. B. Match-3-Kern + Charakterentwicklung = „Puzzle RPG“ (Julkunen 2020, GameRefinery, „New Genre Taxonomy and Why We Need It“, https://www.gamerefinery.com/new-genre-taxonomy-and-why-we-need-it/). *Konfidenz: hoch.* Die Angabe „52 Subgenres“ stammt nur aus einem Blog-Vergleich; *nicht verifiziert*.
- **Sensor Tower:** Taxonomie gemeinsam mit Deconstructor of Fun entwickelt; ältere Angabe > 70 Subgenres für die Top 20.000 Spiele (Sensor Tower Blog, https://sensortower.com/blog/game-taxonomy-arpdau-announcement; https://sensortower.com/blog/mobile-game-taxonomy-report-2021). *Konfidenz: mittel (Zahl veraltet möglich).*
- **Steam:** Mindestens 5 Tags vor Launch, empfohlen bis 20; nur die Top 20 wirken auf Tag-Seiten und „ähnliche Spiele“; die Top 5 beschreiben das Spiel gegenüber Nutzern; manche Filter nutzen nur die ersten 15; spezifische, seltene Tags wiegen in Empfehlungen mehr als „Action“ oder „Indie“; Überlappung mehrerer Tags zählt mehr als Reihenfolge (Valve, Steamworks Documentation „Steam Tags“, https://partner.steamgames.com/doc/store/tags). *Konfidenz: hoch.*
- **Roblox:** Aktuelle Genres und Subgenres (Roblox Creator Docs, „Experience genres“, https://create.roblox.com/docs/production/publishing/experience-genres; Ankündigung: Roblox DevForum 2024, https://devforum.roblox.com/t/introducing-improved-genres-and-new-subgenres/3173148). *Konfidenz: hoch, Stand Dezember 2026.*

### 1.3 Roblox-Genres (Stand Dez. 2026)

| Genre | Subgenres |
|---|---|
| Action | Battlegrounds & Fighting, Music & Rhythm, Open World Action |
| Adventure | Exploration, Scavenger Hunt, Story |
| Education | – |
| Entertainment | Music & Audio, Showcase & Hub, Video |
| Obby & platformer | Classic Obby, Runner, Tower Obby |
| Party & casual | Childhood Game, Coloring & Drawing, Minigame, Quiz |
| Puzzle | Escape Room, Match & Merge, Word |
| RPG | Action RPG, Open World & Survival RPG, Turn-based RPG |
| Roleplay & avatar sim | Animal Sim, Dress Up, Life, Morph Roleplay, Pet Care |
| Shooter | Battle Royale, Deathmatch Shooter, PvE Shooter |
| Shopping | Avatar Shopping |
| Simulation | Idle, Incremental Simulator, Physics Sim, Sandbox, Tycoon, Vehicle Sim |
| Social | – |
| Sports & racing | Racing, Sports |
| Strategy | Board & Card Games, Tower Defense |
| Survival | 1 vs All, Escape |
| Utility & other | – |

Quelle: Roblox Creator Docs (s. o.). Laut Roblox-Discovery-FAQ ist das Genre **kein expliziter Ranking-Faktor**; der Algorithmus lernt aus Verhalten (https://create.roblox.com/docs/discovery-faq). *Konfidenz: mittel (aus Suchzusammenfassung der FAQ, nicht wörtlich geprüft).*

### 1.4 Arbeits-Taxonomie für Blorbix (Synthese)

Eigene Ableitung aus den obigen Systemen (*spekulativ, aber pragmatisch*): Jedes Spielkonzept wird auf **vier Achsen** beschrieben.

**Achse A: Kernaktivität (was tut der Spieler 80 % der Zeit?)**

| Kernaktivität | Typische Genres | Beispiele (allgemein) | Beispiele Roblox |
|---|---|---|---|
| Geschicklichkeit/Reaktion | Action, Platformer, Rhythm, Shooter | Celeste, Beat Saber, Fortnite | Tower of Hell, Arsenal, The Strongest Battlegrounds |
| Planen/Optimieren | Strategy, Tower Defense, Tycoon, Deckbuilder | Civilization, Bloons TD, Slay the Spire | Tower Defense Simulator, Tycoons |
| Rätseln/Mustererkennen | Puzzle, Match-3, Escape Room, Word | Tetris, Candy Crush, Portal | Escape-Room-Spiele, Quiz |
| Sammeln/Wachsen | Idle, Incremental, Simulator, Merge | Cookie Clicker, Merge Mansion | Pet Simulator 99, Grow a Garden |
| Erkunden/Erzählen | Adventure, RPG, Survival | Zelda, Minecraft | Doors, Blox Fruits, 99 Nights in the Forest |
| Gestalten/Ausdrücken | Sandbox, Dress Up, Building | Minecraft Creative, The Sims | Dress to Impress, Bloxburg |
| Sozial/Rollenspiel | Roleplay, Social Deduction, Party | Among Us, Werwolf | Brookhaven, Adopt Me!, Murder Mystery 2 |

**Achse B: Sessionlänge**

| Klasse | Dauer | Design-Konsequenz | Beispiel |
|---|---|---|---|
| Micro | < 3 min | sofortiger Einstieg, kein Tutorial, Restart in 1 Klick | Hyper-Casual, Obby-Abschnitt |
| Kurz | 3–15 min | Runde/Run mit klarem Ende | Match-3-Level, Murder-Mystery-Runde, Roguelike-Run |
| Mittel | 15–60 min | Ziele, die in einer Sitzung erreichbar sind | Tycoon-Abschnitt, Tower-Defense-Partie |
| Lang | > 60 min | Speichern, Meta-Fortschritt, Pausen-Punkte | RPG, Survival, Sandbox |

Juul beschreibt Casual-Design über **Flexibilität**: der Spieler entscheidet, wann und wie lange er spielt; Unterbrechbarkeit ist ein Kernmerkmal (Juul 2010, *A Casual Revolution*, MIT Press, https://jesperjuul.net/casualrevolution/). *Konfidenz: mittel (Sekundärrezensionen).* Benchmark: Auf Mobile lag die Median-Sessionlänge 2024 bei ca. 5–6 Minuten, im oberen Quartil bei 8–9 Minuten; Median-D7-Retention ca. 3,4–3,9 % (GameAnalytics 2025 Mobile Benchmarks, via GameDev Reports, https://gamedevreports.substack.com/p/gameanalytics-mobile-gaming-benchmarks). *Konfidenz: niedrig-mittel (Branchendaten, Sekundärzusammenfassung).* Die Klassengrenzen der Tabelle sind eigene Setzung.

**Achse C: Sozialform** – Solo, Koop (PvE), kompetitiv (PvP), asymmetrisch (1 vs. alle), sozial-parallel (gleicher Server, eigene Ziele).

**Achse D: Plattform**

| Plattform | Stärken | Grenzen |
|---|---|---|
| **Roblox** | Multiplayer, Freunde, Avatare, Distribution und Zahlung eingebaut; junge Zielgruppe | Algorithmus-Abhängigkeit, Altersregeln, Policy für bezahlten Zufall |
| **Web (Browser)** | Kein Install, SEO-fähig, Link teilbar, ideal für Micro/Kurz | Monetarisierung schwer, Multiplayer aufwendig |
| **Mobile/PC** | (zum Vergleich) | Store-Gebühren, Marketing-Kosten |

Roblox-Publikum: Unter den alters-verifizierten Tagesnutzern (45 % von 144 Mio. DAU) sind ca. 35 % unter 13, 38 % 13–17, 27 % 18+ (Roblox Newsroom, 5. Feb. 2026, „Moving Beyond Self-Reported Age“, https://about.roblox.com/newsroom/2026/02/moving-beyond-self-reported-age). *Konfidenz: hoch für die Zahl, mittel für Repräsentativität (verifizierte Teilmenge).*

### Für eigene Spiele:
1. **Jedes Konzept in einem Satz auf vier Achsen festlegen** (Kernaktivität, Sessionlänge, Sozialform, Plattform), bevor eine Zeile Code entsteht. Beispiel: „Kooperatives Tower-Defense, 15-min-Runden, 1–4 Spieler, Roblox.“
2. **Roblox-Genre und -Subgenre bewusst wählen** (Tabelle 1.3) und Titel, Beschreibung, Thumbnail exakt darauf abstimmen. Roblox bestraft irreführende Metadaten; Genre selbst rankt nicht, Verhalten schon.
3. **Web-Spiele auf Micro/Kurz-Sessions ausrichten:** Start ohne Login, Spielbeginn in < 10 Sekunden, eine Runde < 5 Minuten. Das passt zu Unterbrechbarkeit (Juul) und zur Distribution über Links.
4. **Hybride gezielt bauen:** GameRefinerys Logik „Kern-Mechanik + Meta-Schicht“ als Bauplan nutzen (z. B. Obby-Kern + Sammel-Meta). Eine Kernaktivität, eine Meta-Schicht, nicht mehr.
5. **Nischen über spezifische Subgenres finden:** Steam und Roblox gewichten spezifische Labels stärker. „Kooperatives Escape-Room“ ist leichter zu besetzen als „Adventure“.

### Quellen
- Apperley, T. H. (2006). Genre and game studies: Toward a critical approach to video game genres. *Simulation & Gaming*, 37(1), 6–23. https://doi.org/10.1177/1046878105282278 – Peer-reviewt; Kritik marktbasierter Genres, ergodischer Genrebegriff.
- Julkunen, J. (2020). New Genre Taxonomy and Why We Need It. GameRefinery. https://www.gamerefinery.com/new-genre-taxonomy-and-why-we-need-it/ – Primärquelle des Anbieters; Struktur und Prinzipien.
- Sensor Tower (o. J./2021). Game Taxonomy & ARPDAU announcement; Mobile Game Taxonomy Report 2021. https://sensortower.com/blog/game-taxonomy-arpdau-announcement – Anbieterquelle; Umfang der Taxonomie.
- Valve. Steamworks Documentation: Steam Tags. https://partner.steamgames.com/doc/store/tags – Primärquelle; Tag-Kategorien und Gewichtung.
- Roblox Corporation. Experience genres. https://create.roblox.com/docs/production/publishing/experience-genres – Primärquelle; Genreliste.
- Roblox Corporation (2026). Moving Beyond Self-Reported Age. https://about.roblox.com/newsroom/2026/02/moving-beyond-self-reported-age – Primärquelle; Altersverteilung.
- Juul, J. (2010). *A Casual Revolution: Reinventing Video Games and Their Players*. MIT Press. https://jesperjuul.net/casualrevolution/ – Standardwerk Casual Design (über Rezensionen geprüft).
- GameAnalytics (2025). Mobile Gaming Benchmarks (Zusammenfassung GameDev Reports). https://gamedevreports.substack.com/p/gameanalytics-mobile-gaming-benchmarks – Branchendaten Sessionlänge/Retention.

---

## 2. Spielmechaniken: Katalog und Wirkweise

### 2.1 Begriffe: Was ist eine Mechanik?

**MDA (Hunicke, LeBlanc, Zubek 2004).** Entstanden im Game Design and Tuning Workshop der GDC 2001–2004. Definitionen (Originalwortlaut):
- *Mechanics* „describes the particular components of the game, at the level of data representation and algorithms.“
- *Dynamics* „describes the run-time behavior of the mechanics acting on player inputs and each others' outputs over time.“
- *Aesthetics* „describes the desirable emotional responses evoked in the player, when she interacts with the game system.“

Kernidee: Der Designer baut Mechaniken → daraus entstehen Dynamiken → daraus Ästhetik. Der Spieler erlebt es umgekehrt: zuerst Ästhetik, dann Dynamik, zuletzt Mechanik. Die acht Ästhetiken: **Sensation, Fantasy, Narrative, Challenge, Fellowship, Discovery, Expression, Submission** (Hunicke, LeBlanc & Zubek 2004, *MDA: A Formal Approach to Game Design and Game Research*, AAAI Workshop on Challenges in Game AI, https://users.cs.northwestern.edu/~hunicke/MDA.pdf). *Konfidenz: hoch (Volltext geprüft).*

**Sicart (2008).** Mechaniken sind „methods invoked by agents, designed for interaction with the game state“ – also Verben wie *springen, greifen, schießen*. Regeln definieren den Möglichkeitsraum, Mechaniken die tatsächliche Interaktion (Sicart 2008, Defining Game Mechanics, *Game Studies* 8(2), https://gamestudies.org/0802/articles/sicart). *Konfidenz: mittel (Definition über mehrere Sekundärquellen bestätigt; Originalseite während der Recherche nicht erreichbar).* Sicarts Unterscheidung in Kern-, Primär- und Sekundärmechaniken konnte ich nicht im Original prüfen.

**Adams & Dormans (2012).** Behandeln Mechaniken als **interne Ökonomie**: Ressourcen (auch Leben, XP, Zeit) fließen durch *Sources* (Quellen), *Drains* (Senken), *Converters* (Umwandler) und *Traders* (Tausch). **Positive Rückkopplung** erzeugt Wachstum/Wettrüsten, **negative Rückkopplung** Gleichgewicht. Werkzeug: *Machinations*-Diagramme. Ihre Design-Pattern-Bibliothek (Anhang B) enthält u. a. *Dynamic Engine* (Spieler investiert, um die Produktion zu steigern – Zielkonflikt kurz- vs. langfristig), *Converter Engine*, *Engine Building*, *Attrition*, *Escalating Challenge*, *Escalating Complexity* (Adams & Dormans 2012, *Game Mechanics: Advanced Game Design*, New Riders; Kapitelübersicht: https://www.oreilly.com/library/view/game-mechanics-advanced/9780132946728/ch04.html). *Konfidenz: mittel-hoch (Inhaltsverzeichnis und Kapitelauszüge geprüft).*

**Kritik an MDA.** MDA fehle eine klare Einbindung von Narrativ; „Mechanics“ sei überdehnt; DDE (Design, Dynamics, Experience) schlägt eine Neuordnung vor (Walk, Görlich & Barrett 2017, in *Game Dynamics*, Springer, https://link.springer.com/10.1007/978-3-319-53088-8_3). Zudem nimmt MDA an, Designer kontrollierten nur Mechaniken; das gilt nicht für alle Spiele (Game Developer, „Revisiting the MDA framework“, https://www.gamedeveloper.com/design/revisiting-the-mda-framework). *Konfidenz: mittel.* Für die Praxis bleibt MDA nützlich als **Rückwärts-Planung**: erst Zielgefühl, dann Mechanik.

### 2.2 Kern-Loop und Meta-Loop

Fast jedes erfolgreiche Spiel hat zwei Schleifen (*Synthese aus Adams & Dormans und Branchenpraxis*):
- **Kern-Loop (Sekunden bis Minuten):** Aktion → Feedback → Belohnung → nächste Aktion. Beispiel Obby: springen → landen/fallen → Checkpoint.
- **Meta-Loop (Stunden bis Wochen):** Belohnungen fließen in langfristigen Fortschritt (Sammlung, Basis, Rang), der den Kern-Loop verändert.

Der Begriff *Compulsion Loop* bezeichnet einen Kern-Loop, dessen Belohnung variabel ist und erneutes Handeln auslöst (Abschnitt 3).

### 2.3 Katalog der wichtigsten Mechaniken

Legende Spalte „Struktur“: Begriffe nach Adams & Dormans. Spalte „Psychologie“: dominanter Motivationshebel (MDA-Ästhetik, SDT-Bedürfnis oder Verhaltensprinzip). Spalte „Risiko“: wo die Mechanik in Dark Patterns kippen kann (Zagal, Björk & Lewis 2013).

| Mechanik | Struktur (wie es funktioniert) | Psychologie (warum es wirkt) | Risiko | Beispiele |
|---|---|---|---|---|
| **Ressourcenmanagement** | Quellen, Senken, Umwandler; knappe Ressourcen erzwingen Entscheidungen | Kompetenz durch Optimieren; Challenge | Grind, wenn Senken zu stark | Factorio, Roblox-Tycoons |
| **Engine Building / Incremental / Idle** | Dynamic Engine mit positiver Rückkopplung; Zahlen wachsen exponentiell | sichtbares Wachstum, Fortschrittsgefühl; Submission (MDA) | „Appointment play“ (Zurückkommen zu festen Zeiten) | Cookie Clicker, Roblox-Incremental-Simulatoren |
| **Crafting** | Converter: Rohstoffe → Gegenstand; Rezepte als Wissensraum | Discovery, Expression; Besitzgefühl am Selbstgebauten | Inventar-Ballast, Grind für seltene Zutaten | Minecraft, Survival-RPGs |
| **Deckbuilding** | Engine Building *innerhalb* einer Partie: Karten kaufen/entfernen, Deck wird stärker | Strategie, Meisterschaft, „Synergie entdecken“ | gering; komplex für Kinder | Dominion, Slay the Spire, Balatro |
| **Roguelike/-lite-Runs** | Prozedurale Generierung + Permadeath; Roguelite ergänzt Meta-Fortschritt zwischen Runs | kurze abgeschlossene Episoden, variable Ergebnisse, „noch ein Run“ | Meta-Grind kann Skill ersetzen | Hades, Vampire Survivors, Roblox: Doors |
| **Merge** | 2–3 gleiche Objekte → nächste Stufe; Spielfeld ist knappe Senke | Ordnung schaffen, Completion, Mini-Belohnung bei jedem Merge | wird oft mit Energie-Timern + Pay-to-skip kombiniert | Merge Mansion, Roblox-Subgenre „Match & Merge“ |
| **Matching (Match-3)** | Mustererkennung; Kaskaden sind Zufallsbonus | Kompetenz + variable Belohnung (Kaskaden); Beinahe-Gewinn bei „1 Zug fehlt“ | bezahlte Extra-Züge monetarisieren den Beinahe-Gewinn | Candy Crush, Royal Match |
| **Physik** | Simulation erzeugt emergente Dynamik; wenige Regeln, viele Ergebnisse | Sensation, Expression, Slapstick-Humor | gering; Frust bei unpräziser Steuerung | Angry Birds, Human: Fall Flat, Roblox „Physics Sim“, Obbies |
| **Tower Defense** | Platzieren + Upgrade-Ökonomie gegen eskalierende Wellen (Escalating Challenge) | Planen, Optimieren, Koop-Absprache | Pay-to-win-Türme | Bloons TD, Tower Defense Simulator |
| **Push-your-luck** | Spieler entscheidet wiederholt: sichern oder weiter riskieren; Verlust bei Überreizen | Spannung, Verlustaversion, Risikoabwägung | problematisch, sobald Echtgeld oder gekaufte Währung im Einsatz ist | Can't Stop, Quacks of Quedlinburg, Blackjack |
| **Social Deduction** | Versteckte Rollen, Informationsasymmetrie, Abstimmung | Verbundenheit, Fellowship, Lesen/Täuschen | Chat-Toxizität; Moderation nötig | Werwolf, Among Us, Murder Mystery 2 |
| **Sammeln** | Sets, Seltenheitsstufen, Sammelbuch | Completion-Motiv (Quantic Foundry), Besitz, Status | kippt zur Lootbox, wenn Erwerb zufällig *und* bezahlt ist | Pokémon, Adopt Me!, Pet Simulator 99 |
| **Handel (Trading)** | Trader zwischen Spielern; Spielerökonomie mit Knappheit | Soziale Interaktion, Verhandlung, Status | Betrug, Echtgeldhandel; Roblox schränkt Handel mit bezahlten Items für bestimmte Nutzer ein | Adopt Me!-Trading, Steam Market |
| **Timer / Energie** | Zeit als Senke; begrenzt Aktionen pro Zeitraum | Vorfreude, Pacing, Zurückkehren | Pay-to-skip und „Appointment play“ = temporale/monetäre Dark Patterns | FarmVille, Candy Crush-Leben |
| **PvP** | Spieler gegen Spieler; Matchmaking, Rangliste | Competition, Kompetenz; Motiv nimmt mit dem Alter am stärksten ab | Toxizität, Frust für Schwächere | Fortnite, Roblox Battlegrounds |
| **PvE / Koop** | Spieler gegen System, oft gemeinsam | Verbundenheit, Teamwork (Yee), Kompetenz | gering | Left 4 Dead, Roblox-Survival |
| **Zufallsbelohnung / Gacha / Eier** | Variable-Ratio-Verstärkung; Seltenheitstabellen | Erwartung, Überraschung, Sammeln | höchstes Risiko (Abschnitt 3); auf Roblox Odds-Pflicht | Genshin Impact, Pet-Eier |
| **Streaks / Daily Login** | Belohnung für ununterbrochene Tage | Verlustaversion (Serie nicht verlieren wollen) | Pflichtgefühl statt Lust; „having to“ statt „wanting to“ play | Duolingo, Daily-Reward-Kalender |

Quellen für die Spalten: Struktur nach Adams & Dormans (2012); Ästhetiken nach Hunicke et al. (2004); Dark-Pattern-Kategorien (temporal, monetär, sozialkapitalbasiert) nach Zagal, Björk & Lewis (2013, FDG, https://research.chalmers.se/en/publication/177148); Altersverlauf Competition nach Quantic Foundry (Abschnitt 4); Roblox-Handel nach Roblox Paid Random Items Policy (https://create.roblox.com/docs/production/monetization/paid-random-items). Die Zuordnung Mechanik → Psychologie ist eine *Synthese* (Konfidenz mittel); die Beispiele sind öffentlich bekannte Titel.

### 2.4 Drei Strukturprinzipien, die quer durch alle Mechaniken gelten

1. **Rückkopplung steuert Dramatik.** Positive Rückkopplung (wer führt, wird stärker) entscheidet Partien früh; negative Rückkopplung (Aufholhilfe) hält sie offen. Für Kinder- und Party-Spiele ist negative Rückkopplung meist besser (Adams & Dormans 2012). *Konfidenz: mittel-hoch.*
2. **Steuerung bestimmt Kompetenzgefühl.** „Intuitive controls“ fördern wahrgenommene Kompetenz und Autonomie und darüber Freude und Präsenz (Ryan, Rigby & Przybylski 2006, *Motivation and Emotion* 30: 347–363, https://doi.org/10.1007/s11031-006-9051-8). *Konfidenz: hoch.*
3. **Belohnungstakt bestimmt Spielmuster.** Feste Belohnungspläne erzeugen Aktivitätsschübe mit Pausen; variable Pläne gleichmäßig hohe Aktivität (Hopson 2001, „Behavioral Game Design“, Gamasutra; berichtet u. a. in Game Developer, https://gamedeveloper.com/design/10-years-of-behavioral-game-design-with-bungie-s-research-boss). *Konfidenz: mittel (Original nicht eingesehen; Prinzip aus Ferster & Skinner 1957 gut belegt).*

### Für eigene Spiele:
1. **MDA rückwärts benutzen:** Pro Spiel 2–3 Ziel-Ästhetiken aus den acht wählen (z. B. Fellowship + Challenge), dann nur Mechaniken behalten, die diese stützen. Alles andere streichen.
2. **Ökonomie vor dem Bauen skizzieren:** Eine Tabelle oder ein Machinations-Diagramm mit Quellen, Senken, Umwandlern. Prüfen: Gibt es eine unkontrollierte positive Rückkopplung? Wo läuft Inflation?
3. **Kern-Loop in einer Woche prototypen** und mit 3–5 Kindern/Freunden testen, bevor Meta-Systeme entstehen. Wenn der Kern-Loop ohne Belohnungen keinen Spaß macht, retten Belohnungen ihn nicht.
4. **Kinderfreundliche Mechaniken bevorzugen:** Koop-PvE, Physik, Sammeln ohne bezahlten Zufall, Social Deduction mit vorgefertigten Chat-Phrasen. PvP nur mit Matchmaking oder Aufholhilfe.
5. **Timer und Energie nur als Pacing, nie als Bezahlschranke.** Faustregel: Ein Timer darf das Spiel beenden („für heute fertig“), aber nicht gegen Geld verkürzbar sein.
6. **Steuerung zuerst polieren:** Sprung, Kamera und Touch-Bedienung entscheiden auf Roblox über den ersten Eindruck (Kompetenzgefühl, Bounce-Rate).

### Quellen
- Hunicke, R., LeBlanc, M., & Zubek, R. (2004). MDA: A Formal Approach to Game Design and Game Research. AAAI Workshop on Challenges in Game AI. https://users.cs.northwestern.edu/~hunicke/MDA.pdf – Grundlagentext; Definitionen und acht Ästhetiken (Volltext geprüft).
- Sicart, M. (2008). Defining Game Mechanics. *Game Studies*, 8(2). https://gamestudies.org/0802/articles/sicart – Peer-reviewt; Definition „methods invoked by agents“.
- Adams, E., & Dormans, J. (2012). *Game Mechanics: Advanced Game Design*. New Riders. https://www.oreilly.com/library/view/game-mechanics-advanced/9780132946728/ – Interne Ökonomie, Machinations, Design Patterns.
- Walk, W., Görlich, D., & Barrett, M. (2017). Design, Dynamics, Experience (DDE): An Advancement of the MDA Framework for Game Design. In *Game Dynamics*, Springer. https://link.springer.com/10.1007/978-3-319-53088-8_3 – Kritik und Weiterentwicklung von MDA.
- Zagal, J. P., Björk, S., & Lewis, C. (2013). Dark Patterns in the Design of Games. Foundations of Digital Games 2013. https://research.chalmers.se/en/publication/177148 – Taxonomie temporal/monetär/sozial.
- Ryan, R. M., Rigby, C. S., & Przybylski, A. (2006). The Motivational Pull of Video Games: A Self-Determination Theory Approach. *Motivation and Emotion*, 30, 347–363. https://doi.org/10.1007/s11031-006-9051-8 – Intuitive Steuerung → Kompetenz (Abstract geprüft).
- Hopson, J. (2001). Behavioral Game Design. Gamasutra (Sekundärberichte, s. o.) – Verstärkungspläne im Spieldesign.
- Roblox Corporation. Paid random items policy. https://create.roblox.com/docs/production/monetization/paid-random-items – Handels- und Zufallsregeln.

---

## 3. Sucht und Retention: Wann werden Spiele problematisch?

### 3.1 Engagement ist nicht Schaden

Die zentrale Unterscheidung: **Engagement** = Menschen spielen viel und gern. **Schaden** = Kontrollverlust plus Beeinträchtigung des Lebens. Viel Spielzeit allein ist kein Diagnosekriterium.

**ICD-11 6C51 Gaming Disorder** (WHO, in Kraft seit 1. Januar 2022): ein Muster anhaltenden oder wiederkehrenden Spielens mit (1) **beeinträchtigter Kontrolle** über Beginn, Häufigkeit, Intensität, Dauer, Ende; (2) **zunehmender Priorität** gegenüber anderen Interessen und Alltagsaktivitäten; (3) **Fortsetzung trotz negativer Folgen**; dazu **erhebliche Beeinträchtigung** in persönlichen, familiären, sozialen, schulischen oder beruflichen Bereichen. Normalerweise über mindestens 12 Monate erkennbar, bei schweren Fällen kürzer. Subtypen: 6C51.0 vorwiegend online, 6C51.1 vorwiegend offline (WHO FAQ Gaming Disorder, https://www.who.int/standards/classifications/frequently-asked-questions/gaming-disorder; ICD-11-Codes über Spiegel: https://findacode.com/icd-11/code-1448597234.html). *Konfidenz: hoch für Kriterien; Codetext über Drittspiegel, das offizielle WHO-Browser-Fenster lud nicht.*

Das DSM-5 führt „Internet Gaming Disorder“ nur in Section III als Zustand, der weiterer Forschung bedarf (Przybylski et al. 2017, s. u.).

### 3.2 Wie verbreitet ist das Problem?

| Studie | Design | Ergebnis | Einordnung |
|---|---|---|---|
| **Stevens, Dorstyn, Delfabbro & King (2021)** | Meta-Analyse, 53 Studien (2009–2019), 226.247 Teilnehmende, 17 Länder | **3,05 %** (KI 2,38–3,91); nur strenge Stichproben: **1,96 %** (KI 0,19–17,12) | Screening-Instrument erklärt **77 %** der Varianz; Jugendliche, niedrige Cut-offs, kleine Stichproben → höhere Werte. Männer:Frauen ca. 2,5:1, nach Korrigendum 2023 ca. 2,3:1 |
| **Przybylski, Weinstein & Murayama (2017)** | 4 präregistrierte Surveys, N = 18.932 | **0,3–1,0 %** der Allgemeinbevölkerung könnten eine akute Diagnose erfüllen; > 2/3 der Spielenden ohne jedes Symptom | Zusammenhang mit Spielengagement stark, mit Gesundheit „decidedly mixed“; Spiele „significantly less addictive than gambling“ |

Quellen: Stevens et al. 2021, *Australian & New Zealand Journal of Psychiatry* 55(6), https://pubmed.ncbi.nlm.nih.gov/33028074/ (Abstract geprüft); Korrigendum: https://researchnow.flinders.edu.au/en/publications/corrigendum-to-stevens-m-w-r-dorstyn-d-delfabbro-p-h-amp-king-d-l/; Przybylski et al. 2017, *American Journal of Psychiatry* 174(3): 230–236, https://pubmed.ncbi.nlm.nih.gov/27809571/ (Abstract geprüft). *Konfidenz: hoch.*

Ob das Korrigendum die gepoolten 3,05 % verändert, konnte ich nicht prüfen.

### 3.3 Was sagen Telemetrie-Studien (Oxford)?

Frühere Forschung stützte sich auf Selbstauskünfte zur Spielzeit, die notorisch ungenau sind. Die Oxford-Gruppe verknüpfte erstmals echte Publisher-Logdaten mit Befragungen:

| Studie | Daten | Befund |
|---|---|---|
| **Johannes, Vuorre & Przybylski (2021)**, *R. Soc. Open Sci.* 8: 202049 | Telemetrie von EA (Plants vs. Zombies: Battle for Neighborville) und Nintendo (Animal Crossing: New Horizons) | **kleiner positiver** Zusammenhang zwischen Spielzeit und affektivem Wohlbefinden; Bedürfnisbefriedigung und Motivation wirkten unabhängig von Spielzeit |
| **Vuorre, Johannes, Magnusson & Przybylski (2022)**, *R. Soc. Open Sci.* 9: 220411 | 6 Wochen Logdaten von **38.935** Spielern, **7 Publisher**, 3 Befragungswellen | „little to no evidence for a causal connection between game play and well-being“; Durchschnittseffekte „probably very small“; **Motivationen spielen eine Rolle** |
| **Ballou, Vuorre, Hakman, Magnusson & Przybylski (2025)**, *R. Soc. Open Sci.* 12(3), 10.1098/rsos.241174 | 703 US-Erwachsene, > 140.000 Std., 150 Switch-Spiele (Nintendo) | Spielzeit sagt Wohlbefinden nicht vorher (1 Std. bis 1 Jahr); **wahrgenommener Wert der Spielzeit („gaming life fit“)** schon; Äquivalenztests inkonklusiv |

Abstracts über Europe PMC geprüft. *Konfidenz: hoch für die Befunde.* **Grenzen:** Erwachsene Stichproben (18+), wenige Titel, keine Free-to-Play-Spiele mit aggressiver Monetarisierung; Übertragbarkeit auf Kinder auf Roblox ist *offen*.

Ergänzend: Geringe Befriedigung der Grundbedürfnisse im Leben geht mit **obsessiver Leidenschaft** fürs Spielen, mehr Spielzeit, Anspannung nach dem Spielen und weniger Freude einher; hohe Bedürfnisbefriedigung mit **harmonischer Leidenschaft**, Freude und Energie, *ohne* mehr Spielstunden. Viel Spielzeit hing nur bei obsessiver Leidenschaft negativ mit Wohlbefinden zusammen (Przybylski, Weinstein, Ryan & Rigby 2009, *CyberPsychology & Behavior* 12(5): 485–492, https://doi.org/10.1089/cpb.2009.0083). In Yees MMORPG-Daten war **Eskapismus** der stärkste Prädiktor problematischer Nutzung (β = 0,31), vor Spielstunden (0,30) und Advancement (0,17) (Yee 2006, s. Abschnitt 4). *Konfidenz: mittel-hoch (Querschnitt, Selbstauskunft).*

### 3.4 Die psychologischen Mechanismen

| Mechanismus | Belegt durch | Wie es im Spiel auftaucht | Wann es problematisch wird |
|---|---|---|---|
| **Variable-Ratio-Verstärkung** | Ferster & Skinner (1957), *Schedules of Reinforcement*; auf Spiele übertragen von Hopson (2001) | Loot-Drops, Eier, Kisten, Kaskaden, kritische Treffer | wenn die Zufallsbelohnung gekauft wird oder das Spiel ohne sie leer ist |
| **Compulsion Loop** | Branchenbegriff (Hopson-Tradition; z. B. GameAnalytics, https://gameanalytics.com/blog/the-compulsion-loop-explained/) | Aktion → variable Belohnung → Investition → Aktion | wenn der Loop auf Wiederholung statt Bedeutung optimiert ist |
| **Beinahe-Gewinn (Near-Miss)** | Clark, Lawrence, Astley-Jones & Gray (2009), *Neuron* 61(3): 481–490 | „Nur 1 Zug fehlte“, Glücksrad bleibt knapp neben dem Hauptgewinn stehen | Near-Misses wurden als **unangenehmer** als klare Verluste erlebt, erhöhten aber den **Wunsch weiterzuspielen**; aktivierten Gewinn-Hirnareale – nur, wenn der Spieler persönliche Kontrolle über den Einsatz hatte |
| **Verlustaversion** | Kahneman & Tversky (1979), Prospect Theory, *Econometrica* 47(2) | Streaks, ablaufende Items, „Event endet in 2 h“ | wenn Angst vor Verlust das Spielen erzwingt („having to play“) |
| **Dark Patterns** | Zagal, Björk & Lewis (2013) | Grind, Appointment Play, Pay-to-skip, soziale Pyramiden | per Definition gegen das Interesse des Spielers |
| **„Predatory monetization“** | King & Delfabbro (2018), *Addiction* 113(11): 1967–1969 | Mikrotransaktionen, die die wahren Langzeitkosten verschleiern | Kombination aus Zufall, Druck und verdeckten Kosten |

*Konfidenz:* Clark et al. hoch (Abstract geprüft); King & Delfabbro mittel (Band/Seite in Quellen widersprüchlich, 113(11) wahrscheinlich korrekt); Ferster & Skinner und Kahneman & Tversky sind Standardreferenzen, bibliografische Angaben aus Fachwissen, *in dieser Recherche nicht neu geprüft*.

Wichtige Nuance zu Clark et al.: Der Near-Miss-Effekt trat nur bei **persönlicher Kontrolle** auf. Genau das passiert in Spielen, in denen der Spieler selbst „dreht“ oder „öffnet“: Er fühlt sich beteiligt, obwohl der Ausgang zufällig ist. In Geschicklichkeitsspielen ist ein Beinahe-Treffer dagegen echte Information („ich werde besser“) – das ist legitimes Design.

### 3.5 Lootboxen: der am besten belegte Risikobereich

| Studie | N / Design | Befund |
|---|---|---|
| **Zendle & Cairns (2018)**, *PLOS ONE* 13(11): e0206767 | **7.422** erwachsene Spieler (Rekrutierung über Reddit, 89 % männlich) | Lootbox-Ausgaben ↔ Problemglücksspiel-Schwere **η² = 0,054**; andere In-Game-Käufe nur **η² = 0,004** → die Glücksspiel-Merkmale selbst scheinen verantwortlich |
| **Zendle & Cairns (2019)**, *PLOS ONE* (Replikation) | 1.172 | Zusammenhang repliziert |
| **Spicer, Nicklin, Uther, Lloyd, Lloyd & Close (2022)**, *New Media & Society* 24(4): 1001–1022 | Systematischer Review + Meta-Analyse | Lootbox/Problemglücksspiel: 12 von 13 Publikationen positiv, **r = 0,27**; Lootbox/problematisches Spielen: **r = 0,40** (nur 6 Surveys); Kausalität offen, aber Regulierung könnte Schaden mindern |

Zendle & Cairns Volltext geprüft; Spicer et al. Abstract des akzeptierten Manuskripts geprüft (https://www.open-access.bcu.ac.uk/14466/). *Konfidenz: hoch für Korrelationen; Kausalrichtung ungeklärt* (Gateway-Effekt vs. Problemspieler kaufen mehr). Eine zweite Meta-Analyse (Garea et al. 2021) fand laut Sekundärzitat r = 0,26; *nicht im Original geprüft*.

**Regulierung (Stand der geprüften Quellen):**
- **Deutschland:** Seit 1. Januar 2023 ergänzt die USK Alterskennzeichen um Hinweise auf In-Game-Käufe, Lootboxen, Chats; Nutzungsrisiken können die Altersstufe anheben (Grundlage: novelliertes Jugendschutzgesetz 2021). Presseberichten zufolge wurde EA Sports FC deshalb von USK 0 auf 12 hochgestuft (Mobiflip, https://www.mobiflip.de/shortnews/in-game-kaeufe-und-lootboxen-usk-erweitert-pruefkriterien/; Gameswelt). *Konfidenz: mittel (Presse, nicht USK-Primärtext).*
- **Belgien:** Das faktische Verbot von 2018 wird schwach durchgesetzt: Im Mai 2021 nutzten 82 % der Top-100-iPhone-Spiele in Belgien noch zufallsbasierte Monetarisierung, 80,2 % der ab 12 freigegebenen (Xiao 2023, „Breaking Ban“, https://pure.itu.dk/en/publications/breaking-ban-belgiums-ineffective-gambling-law-regulation-of-vide/). *Konfidenz: mittel.*
- **Roblox (Plattformregel, verbindlich für Blorbix):** Jeder zufällige Gegenstand, der direkt oder indirekt mit Robux bezahlt wird (Glücksrad, Eier, Kisten, Upgrade mit Erfolgschance, Luck-Boosts, Pity-Systeme), braucht **vor dem Kauf** alle Ergebnisse mit Prozentwahrscheinlichkeiten (Summe 100 %). Für Nutzer mit `ArePaidRandomItemsRestricted = true` (via `PolicyService:GetPolicyInfoForPlayerAsync()`) muss eine Alternative greifen: kostenlos erspielbarer Weg, feste Reihenfolge, Direktkauf zum Erwartungswert, Ausblenden, Blockieren. Handel mit bezahlten Zufallsitems ist für diese Nutzer untersagt. Kostenlos erspielte Zufallsbelohnungen brauchen keine Odds (Roblox Creator Docs, https://create.roblox.com/docs/production/monetization/paid-random-items). *Konfidenz: hoch (Primärquelle, Dezember 2026).*

### 3.6 Was der Roblox-Algorithmus belohnt

Roblox' „Recommended for You“ wertet nur organisch über die Home-Empfehlungen gewonnene Nutzer aus. Wichtigste Signale: **Play-through rate**, **First-play bounce rate** (Sessions < 60 s und 61–180 s), **Play days per user** (Tag 1, Tage 2–7, Tage 8–28), **Playtime per user – gedeckelt bei 60 Minuten pro Nutzer, Spiel und Tag**. Weitere: Intentional co-play days (mit Freunden zurückkehren), Qualified play sessions, Spend days, Robux pro Nutzer. Roblox rät, Kern-Gameplay, Retention und korrekte Metadaten zu priorisieren statt einzelne Signale zu optimieren (Roblox Creator Docs, Discovery, https://create.roblox.com/docs/discovery). *Konfidenz: hoch.*

Folgerung (*Interpretation*): Die Plattform belohnt **regelmäßiges Wiederkommen** und **gemeinsames Spielen mit Freunden**, nicht Marathonsitzungen. Das deckt sich mit der Forschung zu gesundem Engagement.

### 3.7 Engagement vs. Schaden: Prüfraster

| Gesundes Engagement | Warnzeichen im Design |
|---|---|
| Spieler hört zufrieden auf („für heute fertig“) | Spieler hört auf, weil Energie leer ist, und kommt aus Angst zurück |
| Belohnung kommt aus Können oder Entdeckung | Belohnung kommt vor allem aus bezahltem Zufall |
| Fortschritt bleibt bei Pausen erhalten | Streaks/Events bestrafen Pausen |
| Kosten sind vorab klar | Kosten verschleiert über Zwischenwährungen |
| Freunde spielen *mit* | Freunde werden als Ressource rekrutiert („lade 5 ein, sonst …“) |
| Near-Miss = echtes Feedback in Geschicklichkeit | inszenierter Near-Miss in Zufallsmechanik |

(Synthese aus Zagal et al. 2013, King & Delfabbro 2018, Przybylski et al. 2009, Clark et al. 2009.)

### Für eigene Spiele:
1. **Keine bezahlten Zufallsitems.** Für ein Team mit Kindern als Zielgruppe ist der Verzicht einfacher und glaubwürdiger als Compliance. Zufall nur für kostenlos erspielte Belohnungen; Kaufbares immer als Direktkauf mit festem Inhalt.
2. **Natürliche Endpunkte einbauen:** Runden, Tagesziele, „Level geschafft“-Screens. Roblox wertet Spielzeit ohnehin nur bis 60 Minuten pro Tag; wiederkommen zählt mehr als dranbleiben.
3. **Pausen nicht bestrafen:** Streaks mit Kulanz (verpasster Tag friert ein statt zurückzusetzen), keine ablaufenden Käufe, Events mit Wiederholung.
4. **Near-Misses nur, wo Können entscheidet** (z. B. „Sprung um 5 cm verfehlt“ als Hinweis). Keine inszenierten Beinahe-Treffer bei Glücksrädern.
5. **Gemeinsames Spielen fördern statt Freunde zu rekrutieren:** Koop-Ziele, Private Server, Einladen als Komfort, nicht als Bedingung. Das stärkt Verbundenheit und das Roblox-Signal „co-play days“.
6. **Eigenen „Würde ich das meinem Kind erklären?“-Test** vor jedem Release auf die Monetarisierung anwenden; die Tabelle 3.7 als Checkliste im Repo ablegen.

### Quellen
- WHO. Gaming disorder – Frequently Asked Questions. https://www.who.int/standards/classifications/frequently-asked-questions/gaming-disorder – Primärquelle Diagnosekriterien.
- Stevens, M. W. R., Dorstyn, D., Delfabbro, P. H., & King, D. L. (2021). Global prevalence of gaming disorder: A systematic review and meta-analysis. *Australian & New Zealand Journal of Psychiatry*, 55(6). https://pubmed.ncbi.nlm.nih.gov/33028074/ – Meta-Analyse, peer-reviewt.
- Przybylski, A. K., Weinstein, N., & Murayama, K. (2017). Internet Gaming Disorder: Investigating the Clinical Relevance of a New Phenomenon. *American Journal of Psychiatry*, 174(3), 230–236. https://pubmed.ncbi.nlm.nih.gov/27809571/ – Präregistrierte Großstudie.
- Aarseth, E., et al. (2017). Scholars' open debate paper on the World Health Organization ICD-11 Gaming Disorder proposal. *Journal of Behavioral Addictions*, 6(3), 267–270. https://pubmed.ncbi.nlm.nih.gov/28033714/ – Gegenposition zur Diagnose.
- Johannes, N., Vuorre, M., & Przybylski, A. K. (2021). Video game play is positively correlated with well-being. *Royal Society Open Science*, 8, 202049. https://pmc.ncbi.nlm.nih.gov/articles/PMC8074794 – Telemetrie-Studie.
- Vuorre, M., Johannes, N., Magnusson, K., & Przybylski, A. K. (2022). Time spent playing video games is unlikely to impact well-being. *Royal Society Open Science*, 9, 220411. https://pmc.ncbi.nlm.nih.gov/articles/PMC9326284 – Größte Telemetrie-Studie.
- Ballou, N., Vuorre, M., Hakman, T., Magnusson, K., & Przybylski, A. K. (2025). Perceived value of video games, but not hours played, predicts mental well-being in casual adult Nintendo players. *Royal Society Open Science*, 12(3). https://doi.org/10.1098/rsos.241174 – Replikation, „gaming life fit“.
- Przybylski, A. K., Weinstein, N., Ryan, R. M., & Rigby, C. S. (2009). Having to versus wanting to play. *CyberPsychology & Behavior*, 12(5), 485–492. https://doi.org/10.1089/cpb.2009.0083 – Harmonische vs. obsessive Leidenschaft.
- Clark, L., Lawrence, A. J., Astley-Jones, F., & Gray, N. (2009). Gambling near-misses enhance motivation to gamble and recruit win-related brain circuitry. *Neuron*, 61(3), 481–490. https://pmc.ncbi.nlm.nih.gov/articles/PMC2658737 – fMRT-Studie Near-Miss.
- Ferster, C. B., & Skinner, B. F. (1957). *Schedules of Reinforcement*. Appleton-Century-Crofts – Grundlage Verstärkungspläne (nicht neu geprüft).
- Kahneman, D., & Tversky, A. (1979). Prospect Theory. *Econometrica*, 47(2), 263–291 – Verlustaversion (nicht neu geprüft).
- Zendle, D., & Cairns, P. (2018). Video game loot boxes are linked to problem gambling: Results of a large-scale survey. *PLOS ONE*, 13(11), e0206767. https://doi.org/10.1371/journal.pone.0206767 – Volltext geprüft.
- Zendle, D., & Cairns, P. (2019). Loot boxes are again linked to problem gambling: Results of a replication study. *PLOS ONE*. https://eprints.whiterose.ac.uk/143229 – Replikation.
- Spicer, S. G., et al. (2022). Loot boxes, problem gambling and problem video gaming: A systematic review and meta-synthesis. *New Media & Society*, 24(4), 1001–1022. https://www.open-access.bcu.ac.uk/14466/ – Meta-Analyse.
- King, D. L., & Delfabbro, P. H. (2018). Predatory monetization schemes in video games (e.g. 'loot boxes') and internet gaming disorder. *Addiction*, 113(11), 1967–1969. https://doi.org/10.1111/add.14286 – Konzept „predatory monetization“.
- Xiao, L. Y. (2023). Breaking Ban: Belgium's ineffective gambling law regulation of video game loot boxes. https://pure.itu.dk/en/publications/breaking-ban-belgiums-ineffective-gambling-law-regulation-of-vide/ – Durchsetzungsstudie.
- Roblox Corporation. Paid random items policy; Discovery. https://create.roblox.com/docs/production/monetization/paid-random-items; https://create.roblox.com/docs/discovery – Plattformregeln.

---

## 4. Spielertypen und Motivation

### 4.1 Bartle (1996): vier Typen

Bartle leitete aus Diskussionen unter MUD-Betreibern zwei Achsen ab: **Agieren vs. Interagieren** und **Spieler vs. Welt**.

| | Welt | Spieler |
|---|---|---|
| **Agieren auf** | **Achiever** – Punkte, Level, „doing things to the game“ | **Killer** – „imposing themselves on others“ |
| **Interagieren mit** | **Explorer** – „having the game surprise them“ | **Socialiser** – andere Menschen, „what they have to say“ |

Bartle selbst schränkt ein: Die Typen sind Stereotype, die meisten Spieler mischen mehrere Stile; er sei „not a trained psychologist“ und beanspruche keine konventionelle Strenge; das Modell bezieht sich auf MUDs (Bartle 1996, „Hearts, Clubs, Diamonds, Spades: Players Who Suit MUDs“, https://mud.co.uk/richard/hcds.htm). *Konfidenz: hoch.* Das Publikationsorgan wird uneinheitlich zitiert (*Journal of MUD Research* 1(1) bzw. *Journal of Virtual Environments*).

**Kritik:**
- Bartle nahm an, dass eine Präferenz andere unterdrückt (wer Achiever ist, ist weniger Socialiser). Yee (2006) fand Korrelationen < 0,10 zwischen den Hauptkomponenten: Motive sind **unabhängige Dimensionen**, keine Typen.
- Nie empirisch validiert; aus einer Genre-Nische (textbasierte MUDs) abgeleitet.
- Eine Meta-Synthese vieler Typologien (Hamari & Tuunanen 2014, *ToDiGRA* 1(2), https://todigra.org/index.php/todigra/article/view/1697) findet sieben wiederkehrende Dimensionen (u. a. Achievement, Exploration, Sociability, Domination/Killer, Immersion, Intensität/Skill, In-Game-Demografie) – Bartles Achsen tauchen also überall wieder auf, aber als Dimensionen. *Konfidenz: mittel (Labels je Version leicht verschieden).*

### 4.2 Yee (2006): drei Komponenten, zehn Subkomponenten

Faktoranalyse über 40 Items bei **3.000 MMORPG-Spielern** (EverQuest, Dark Age of Camelot, Ultima Online, Star Wars Galaxies):

| Achievement | Social | Immersion |
|---|---|---|
| Advancement (Fortschritt, Macht, Status) | Socializing (Chatten, Helfen) | Discovery (Erkunden, Lore, Geheimnisse) |
| Mechanics (Zahlen, Optimierung) | Relationship (tiefe Beziehungen, Unterstützung) | Role-Playing (Geschichte, Rolle) |
| Competition (Herausfordern, Dominieren) | Teamwork (Gruppenerfolg) | Customization (Aussehen, Stil) |
| | | Escapism (Abschalten, Alltagsprobleme meiden) |

Befunde: Männer höher in allen Achievement-Subkomponenten, Frauen höher in *Relationship*, nicht in *Socializing*. Aber: **Alter erklärt die Achievement-Varianz besser als Geschlecht** (β Alter 0,32 vs. Geschlecht 0,16). Eskapismus sagt problematische Nutzung am stärksten vorher (Yee 2006, *CyberPsychology & Behavior* 9(6): 772–775). *Konfidenz: hoch (Volltext geprüft).*

### 4.3 Quantic Foundry Gamer Motivation Model

Nick Yee und Nicolas Ducheneaut (Quantic Foundry) entwickelten aus Online-Befragungen ein Modell mit **12 Motiven in 6 Paaren**, die sich zu **3 Obergruppen** bündeln:

| Obergruppe | Cluster | Motive |
|---|---|---|
| Action–Social | **Action** | Destruction (Chaos, Explosionen), Excitement (Tempo, Überraschung) |
| | **Social** | Competition (Duelle, Ranglisten), Community (Gruppe, Zusammenspiel) |
| Mastery–Achievement | **Mastery** | Challenge (schwierige Herausforderungen), Strategy (Planen, Entscheiden) |
| | **Achievement** | Completion (alles sammeln/schaffen), Power (stark werden) |
| Immersion–Creativity | **Immersion** | Fantasy (jemand anderes sein), Story (Handlung, Figuren) |
| | **Creativity** | Design (Ausdruck, Anpassen), Discovery (Erkunden, Experimentieren) |

Quellen: Quantic Foundry, Gamer Motivation Model Reference (https://quanticfoundry.com/wp-content/uploads/2019/04/Gamer-Motivation-Model-Reference.pdf); „How we developed the Gamer Motivation Profile v2“ (https://quanticfoundry.com/2015/07/20/how-we-developed-the-gamer-motivation-profile-v2/). *Konfidenz: hoch für die 12 Motive und 6 Paare; mittel für die Namen der 3 Obergruppen* (Website-Volltext blockiert, über Sekundärquellen bestätigt).

**Datenbasis (zeitabhängig!):** Die Referenz-PDF nennt „über 1,25 Mio.“ Teilnehmende (undatiert, vermutlich 2019); die FAQ nennt „über 2 Mio. Gamer, 4.000+ Titel, Stand Januar 2026“; der Insight Report 2023–2025 basiert auf 466.000+ (an anderer Stelle 520.000+) Gamern im Alter 13–64. *Konfidenz: mittel* – die Zahlen widersprechen sich nicht, sie beziehen sich auf verschiedene Zeiträume. **Wichtig:** Selbstselektierte Stichprobe (wer den Online-Test freiwillig macht), nicht repräsentativ; keine Peer-Review-Veröffentlichung des Gesamtmodells; misst Präferenzen, nicht Kaufverhalten.

**Alters- und Geschlechtsmuster:**
- **Competition sinkt mit dem Alter am stärksten** von allen 12 Motiven; **Strategy** ist am stabilsten (sinkt aber leicht) (Quantic Foundry; PC Gamer, https://www.pcgamer.com/study-analyses-gaming-tastes-as-we-age). *Konfidenz: mittel-hoch.*
- Bei Frauen häufiger primär: Fantasy, Design, Completion; bei Männern: Destruction, Competition, Strategy, Challenge. Aber beim Motiv mit der größten Geschlechterlücke (Competition) erklärt **Alter doppelt so viel Varianz wie Geschlecht** (Yee 2015, Quantic Foundry, „Gender Differences in Gaming“, https://quanticfoundry.com/2015/08/28/gender-differences-in-gaming/; Statista-Grafik „Compete or Complete?“). Daten aus China zeigten kaum Geschlechterunterschiede – Hinweis auf kulturelle statt biologische Ursachen. *Konfidenz: mittel (Firmenblog, 2015).*
- Für Unter-13-Jährige liefert Quantic Foundry **keine Daten** (Untergrenze 13 Jahre). Für die Roblox-Kernzielgruppe fehlt damit eine direkte Messung.

### 4.4 Selbstbestimmungstheorie (SDT) und PENS

SDT (Ryan & Deci) postuliert drei psychologische Grundbedürfnisse. Ryan, Rigby & Przybylski (2006) übertrugen sie auf Spiele und entwickelten den **Player Experience of Need Satisfaction (PENS)**-Fragebogen:

| Bedürfnis | Im Spiel | Designhebel |
|---|---|---|
| **Kompetenz** | „Ich werde besser, ich schaffe das“ | klare Ziele, faire Schwierigkeit, sofortiges Feedback, intuitive Steuerung |
| **Autonomie** | „Ich entscheide, was ich tue“ | echte Wahl (Wege, Stile, Ziele), keine Zwangspfade |
| **Verbundenheit** | „Ich bin mit anderen verbunden“ | Koop, Helfen, gemeinsame Erfolge, Freunde im Spiel |
| (PENS-Zusatz) **Intuitive Controls** | Steuerung „verschwindet“ | fördert Kompetenz/Autonomie |
| (PENS-Zusatz) **Presence/Immersion** | „Ich bin in der Welt“ | physische, emotionale, narrative Präsenz |

Befunde (vier Studien): Wahrgenommene Autonomie und Kompetenz im Spiel hängen mit Freude, Präferenz und Wohlbefindensänderung vor/nach dem Spielen zusammen; in Online-Multiplayer-Communities sagen **Autonomie, Kompetenz und Verbundenheit unabhängig voneinander** Freude und zukünftiges Spielen vorher (Ryan, Rigby & Przybylski 2006, Abstract geprüft). Przybylski, Rigby & Ryan (2010) bauten daraus ein allgemeines Motivationsmodell für Spielengagement (*Review of General Psychology* 14(2): 154–166, https://doi.org/10.1037/a0019440). *Konfidenz: hoch.*

Verbindung zu Abschnitt 3: Spiele, die Bedürfnisse *im Spiel* befriedigen, erzeugen Freude ohne mehr Spielstunden; Spieler, deren Bedürfnisse *im Leben* unerfüllt sind, neigen zu obsessivem Spielen (Przybylski et al. 2009). SDT ist damit zugleich **Motivations- und Ethikmodell**.

### 4.5 Modelle im Vergleich

| Modell | Basis | Stärke | Schwäche | Nutzen für Blorbix |
|---|---|---|---|---|
| Bartle 1996 | Beobachtung, MUDs | einprägsam, Teamsprache | nicht validiert, Typen statt Dimensionen | Brainstorming |
| Yee 2006 | Faktoranalyse, 3.000 MMO-Spieler | empirisch, Problemnutzung mitgemessen | nur MMORPG, 2006 | Eskapismus-Warnsignal |
| Quantic Foundry | > 2 Mio. Online-Profile | granular, aktuell, Altersdaten | selbstselektiert, kommerziell, keine U13 | Zielgruppen-Profil pro Spiel |
| SDT/PENS | Experimente, Surveys, Theorie | kausal plausibel, verbindet Spaß und Wohlbefinden | weniger konkret für Genrewahl | Design- und Ethik-Kompass |

### Für eigene Spiele:
1. **Pro Spiel 2–3 Quantic-Foundry-Motive als Ziel festlegen** (z. B. Community + Discovery + Design) und Mechaniken danach auswählen. Nicht für alle 12 bauen.
2. **Für junge Spieler Competition dosieren:** Competition ist ein Jugendmotiv, das mit dem Alter abnimmt – für Kinder und Teens wirksam, aber Niederlagen brauchen weiche Landung (Teamwertung, persönliche Bestzeiten statt globaler Ranglisten).
3. **SDT als Release-Checkliste:** Kompetenz (versteht ein neuer Spieler in 60 Sekunden das Ziel?), Autonomie (gibt es mindestens zwei sinnvolle Wege?), Verbundenheit (kann man mit einem Freund *zusammen* etwas schaffen?).
4. **Bartle-Typen nur als Gesprächsmittel im Team** nutzen („Was macht hier der Explorer?“), nie als Segmentierung oder Metrik.
5. **Eskapismus nicht als Kernversprechen vermarkten.** Eskapismus sagte bei Yee problematische Nutzung am stärksten vorher; besser mit Kompetenz, Kreativität und Gemeinschaft werben.
6. **Eigene kleine Motivationsmessung:** Nach Testsessions drei Fragen stellen (z. B. „Hast du dich geschickt gefühlt? Konntest du selbst entscheiden? Hat es mit anderen mehr Spaß gemacht?“) – einfache PENS-Annäherung, kindgerecht formuliert.

### Quellen
- Bartle, R. A. (1996). Hearts, Clubs, Diamonds, Spades: Players Who Suit MUDs. *Journal of MUD Research*, 1(1). https://mud.co.uk/richard/hcds.htm – Originaltext (geprüft).
- Yee, N. (2006). Motivations for Play in Online Games. *CyberPsychology & Behavior*, 9(6), 772–775. – Volltext geprüft; empirische Kritik an Bartle.
- Hamari, J., & Tuunanen, J. (2014). Player Types: A Meta-synthesis. *Transactions of the Digital Games Research Association*, 1(2). https://todigra.org/index.php/todigra/article/view/1697 – Meta-Synthese der Typologien.
- Quantic Foundry. Gamer Motivation Model Reference; How we developed the GMP v2; FAQ; Gender Differences in Gaming (2015). https://quanticfoundry.com/ – Kommerzielle Forschung, große, selbstselektierte Stichprobe.
- PC Gamer. Study analyses gaming tastes as we age. https://www.pcgamer.com/study-analyses-gaming-tastes-as-we-age – Sekundärbericht Altersdaten.
- Ryan, R. M., Rigby, C. S., & Przybylski, A. (2006). The Motivational Pull of Video Games: A Self-Determination Theory Approach. *Motivation and Emotion*, 30, 347–363. https://doi.org/10.1007/s11031-006-9051-8 – Peer-reviewt; PENS (Abstract geprüft).
- Przybylski, A. K., Rigby, C. S., & Ryan, R. M. (2010). A Motivational Model of Video Game Engagement. *Review of General Psychology*, 14(2), 154–166. https://doi.org/10.1037/a0019440 – SDT-Modell Engagement.
- Przybylski, A. K., Weinstein, N., Ryan, R. M., & Rigby, C. S. (2009). Having to versus wanting to play. *CyberPsychology & Behavior*, 12(5), 485–492. https://doi.org/10.1089/cpb.2009.0083 – Bedürfnisse und Leidenschaftsform.

---

## Anhang

### A. Konkurrierende Perspektiven

| Streitfrage | Position A | Position B | Einschätzung |
|---|---|---|---|
| Ist Gaming Disorder eine eigene Krankheit? | Ja; Diagnose ermöglicht Behandlung (Király & Demetrovics, Antwort auf Aarseth; WHO) | Verfrüht; schwache Evidenz, aus Glücksspiel-Kriterien kopiert, Gefahr moralischer Panik (Aarseth et al. 2017) | Diagnose existiert seit 2022; Prävalenz klein und messabhängig. Für Design zählt: Risiko ist real, aber nicht Spielzeit, sondern Kontrollverlust |
| Machen Lootboxen spielsüchtig? | Gateway-Hypothese, Regulierung nötig (Zendle & Cairns; Spicer et al.) | Problemspieler kaufen mehr; Korrelation ≠ Kausalität | Kausalität offen, Korrelation robust; vorsichtiges Design ist für ein Kinderteam klar richtig |
| Schadet viel Spielzeit? | Verbreitete öffentliche Sorge, viele Querschnittsstudien mit Selbstauskunft | Telemetrie: kein messbarer Effekt (Vuorre 2022, Ballou 2025) | Telemetrie methodisch stärker, aber nur Erwachsene und wenige Titel |
| Typen oder Dimensionen? | Bartle: Typen, Balance der Population | Yee, Quantic Foundry: unabhängige Dimensionen | Dimensionen empirisch besser gestützt |
| Ist MDA ausreichend? | Hunicke et al.: formaler Rahmen | DDE, Kritik an Mechanik-Begriff und fehlendem Narrativ | Als Planungswerkzeug gut, als Theorie unvollständig |

### B. Unbekannte und Lücken

- **Kinder unter 13:** Fast alle zitierten Wohlbefindens- und Motivationsstudien betreffen Erwachsene oder ab 13-Jährige. Gerade die Roblox-Kernzielgruppe ist schlecht untersucht.
- **Roblox-spezifische Schadensforschung:** Keine peer-reviewte Studie zu Sucht/Retention-Mechaniken auf Roblox gefunden (nicht gezielt gesucht; Lücke für Teil B).
- **Kausalität Lootbox → Glücksspiel:** offen. Längsschnittdaten würden die Einschätzung ändern.
- **Quantic-Foundry-Methodik:** nicht peer-reviewt, Stichprobe selbstselektiert.
- **Korrigendum Stevens et al.:** ob sich die gepoolte Prävalenz ändert, nicht geprüft.
- **Was die Schlussfolgerungen ändern würde:** Längsschnittstudien mit Telemetrie bei Kindern, die einen Effekt bestimmter Mechaniken (nicht Spielzeit) zeigen; Änderungen der Roblox-Policy oder des Discovery-Algorithmus.

### C. Suchprotokoll

| Thema | Suchbegriffe / Quellen | Ergebnis |
|---|---|---|
| Prävalenz GD | „Stevens Dorstyn Delfabbro King 2021 … 3.05%“; Europe PMC API (PMID 33028074) | Abstract geprüft, Korrigendum gefunden |
| IGD | „Przybylski Weinstein Murayama 2017 …“; Europe PMC (PMID 27809571) | Abstract geprüft (0,3–1,0 %) |
| Telemetrie | „Vuorre … 2022“, „Johannes … 2021“, „Ballou … 2025“; Europe PMC | Abstracts geprüft; OII-Pressemitteilung |
| Lootboxen | „Zendle Cairns 2018 …“ (PDF White Rose, pdftotext); „Spicer … 2022“ (BCU-Manuskript, pdftotext) | Zahlen im Volltext geprüft |
| Near-Miss | „Clark … 2009 Neuron“; Europe PMC | Abstract geprüft |
| ICD-11 | WHO FAQ; „6C51 predominantly online“ | Kriterien geprüft; Code über Drittspiegel (WHO-Browser lud nicht) |
| MDA | MDA.pdf (Northwestern), pdftotext | Definitionen wörtlich geprüft |
| Sicart | gamestudies.org | Seite nicht erreichbar (Timeout); Definition über Sekundärquellen |
| Adams & Dormans | O'Reilly-Kapitel, Pattern-Bibliothek | Inhaltsverzeichnis/Auszüge |
| Bartle | mud.co.uk Originaltext | geprüft |
| Yee | PDF (CyberPsychology & Behavior), pdftotext | Volltext geprüft |
| SDT/PENS | Rochester-PDF, pdftotext | Abstract geprüft |
| Quantic Foundry | Website (403 blockiert), Sekundärquellen, Reference-PDF-Verweis, FAQ via Suche | Struktur bestätigt; Datenmenge zeitabhängig |
| Genres | Apperley (RePEc), GameRefinery-Blog, Sensor-Tower-Blog, Steamworks-Doku, Roblox-Doku | Primärquellen geprüft außer Apperley-Volltext |
| Roblox | Creator Docs (Paid random items, Discovery, Genres), Newsroom (Alter) | Primärquellen geprüft |
| Regulierung | USK 2023 (Presse), Xiao 2023 (Belgien) | Sekundärquellen |

**Ausgeschlossen:** Populärwissenschaftliche Listicles ohne Primärbezug, Marketing-Blogs zu „Mobile Game Genres“ (nur als Hinweis auf Zählungen, als *nicht verifiziert* markiert), Studien zu Gewalt/Aggression (außerhalb des Scopes).
