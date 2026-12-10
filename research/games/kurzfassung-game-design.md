# Was Spiele gut macht – und was davon man selbst bauen kann

Kurzfassung des Dossiers für die Arbeit an eigenen Spielen. Stand: Dezember 2026. Die Details und alle Quellen stehen in den Teilen A–D in diesem Ordner. Wo hier eine Studie genannt wird, steht dort die genaue Angabe.

---

## 1. Spiele bestehen aus Schleifen

Jedes Spiel hat einen **Core Loop**: die Handlung, die du alle paar Sekunden wiederholst. In Vampire Survivors heißt der Loop: laufen, Gegner sterben, Kristalle einsammeln, Upgrade wählen. In Grow a Garden: pflanzen, warten, ernten, verkaufen, bessere Samen kaufen.

Darüber liegt der **Meta Loop**: was zwischen den Runden passiert und dich morgen zurückbringt. Bei Vampire Survivors schaltest du mit Gold neue Figuren frei, bei Balatro neue Decks.

Faustregel: Der Core Loop muss **ohne** Belohnungen Spaß machen. Belohnungen verstärken einen guten Loop. Einen langweiligen Loop retten sie nicht. Teste das früh: Baue nur den Core Loop, ohne Shop, ohne Level, ohne Sammeln. Wenn das schon Spaß macht, lohnt sich der Rest.

**Idle-Spiele** funktionieren über Mathematik. Jedes Upgrade kostet einen festen Faktor mehr als das vorige, typisch ×1,07 bis ×1,15. Bei ×1,07 verdoppelt sich der Preis etwa alle 10 Käufe, bei ×1,15 etwa alle 5. Das Einkommen wächst langsamer als die Kosten, also wird das Spiel irgendwann zäh. Dann kommt der **Prestige-Reset**: alles auf null, dafür ein dauerhafter Bonus. Wie steil dieser Bonus wächst (Wurzel oder dritte Wurzel), entscheidet, wie hart sich die „Wand“ anfühlt. Diese Kurven kannst du in einer Tabelle durchrechnen, bevor du eine Zeile Code schreibst (Pecorella, „The Math of Idle Games“).

## 2. Warum Menschen spielen

Die bekannteste Einteilung stammt von Richard Bartle (1996): Achiever, Explorer, Socializer, Killer. Sie ist eingängig, aber **nie wissenschaftlich bestätigt** worden. Nick Yee hat 3.000 Spieler befragt und fand, dass diese Motive kaum zusammenhängen. Man ist nicht entweder ein Typ oder ein anderer. Man hat alle Motive in unterschiedlicher Stärke.

Besser belegt ist die **Self-Determination Theory** (Ryan, Rigby & Przybylski 2006). Spiele machen Spaß, wenn sie drei Bedürfnisse erfüllen:

| Bedürfnis | Bedeutung im Spiel | Beispiel |
|---|---|---|
| **Kompetenz** | Ich werde besser und sehe es. | Celeste: Du stirbst 200-mal und schaffst es dann. |
| **Autonomie** | Ich treffe echte Entscheidungen. | Balatro: Jede Run baust du anders. |
| **Zugehörigkeit** | Ich spiele mit oder für andere. | Peak, REPO: Zusammen scheitern ist lustig. |

Das Interessante an der Studie: Wenn diese Bedürfnisse erfüllt sind, haben Spieler Spaß, ohne zwanghaft weiterzuspielen. Wenn sie frustriert werden, spielen Leute eher aus Zwang. Für ein gutes Spiel braucht man also keine Tricks, die Leute festhalten.

## 3. Flow: nicht zu leicht, nicht zu schwer

Flow (Csikszentmihalyi) ist der Zustand, in dem du die Zeit vergisst. Er entsteht, wenn die Herausforderung knapp über deinem Können liegt. Ist sie zu leicht, langweilst du dich, ist sie zu schwer, wirst du frustriert.

Gute Schwierigkeitskurven sind **Sägezähne**: Sie werden schwerer, dann kommt eine kurze leichte Phase, in der man die neue Fähigkeit genießt, dann wird es wieder schwerer. Ein Boss, danach ein ruhiges Level.

Zwei überraschende Forschungsergebnisse:
- **Tutorials helfen nur bei komplexen Spielen.** Eine Studie mit über 45.000 Spielern (Andersen et al. 2012) fand: In einfachen Spielen lernen die Leute durch Ausprobieren genauso gut. Das Tutorial hat dort nichts gebracht. Für einfache Spiele heißt das: Zeig das Ziel, lass die Leute machen.
- **Automatische Schwierigkeitsanpassung hat einen Placebo-Effekt.** Spieler fühlten sich stärker ins Spiel gezogen, wenn man ihnen *sagte*, dass sich das Spiel anpasst, auch wenn es das gar nicht tat (Denisova & Cairns 2019).

Die **ersten 60 Sekunden** entscheiden. Roblox misst, wie schnell Spieler nach dem ersten Klick wieder gehen, und rankt Spiele danach. Darum: kein langes Laden, kein Menü vor dem Spielen, nach einer Minute die erste Belohnung.

## 4. Game Feel: warum sich manche Spiele „gut anfühlen“

Zwei Spiele mit identischen Regeln können sich völlig verschieden anfühlen. Der Unterschied heißt **Juice**: Feedback, das jede Aktion spürbar macht. Die wichtigsten Techniken:

- **Screenshake:** kurzes Wackeln der Kamera bei Treffern
- **Hit-Stop:** das Spiel friert bei einem harten Treffer für ein paar Frames ein
- **Partikel und Sound** bei jeder Aktion
- **Squash & Stretch:** Figuren verformen sich beim Springen und Landen
- **Coyote Time:** Du kannst noch springen, kurz nachdem du von der Kante gelaufen bist. Das fühlt sich fair an, obwohl es physikalisch Unsinn ist.
- **Input Buffering:** Ein Tastendruck kurz vor der Landung zählt trotzdem.

Die Forschung dazu ist präziser als das, was man in Tutorials liest. Kao (2020, 3.018 Spieler) testete keine, mittlere, viel und extrem viel Juice. **Mittel und viel** schnitten am besten ab, extrem war wieder schlechter. Eine neuere, sauber vorab registrierte Studie (Kao et al. 2024) fand: Juice, das an die **Leistung des Spielers** gekoppelt ist (großer Effekt bei gutem Treffer, kleiner bei schwachem), steigert die Motivation. Juice, das einfach alles lauter macht, senkt sie sogar. Feedback soll also etwas bedeuten.

## 5. Wann Spiele süchtig machen – und wo die Grenze ist

Der stärkste psychologische Hebel heißt **variable Belohnung**. Wenn eine Belohnung unvorhersehbar kommt, machen Menschen (und Tauben, das hat Skinner gezeigt) am längsten weiter. Spielautomaten funktionieren so, Lootboxen, Gacha-Ziehungen und Kisten mit zufälligem Inhalt auch.

Dazu kommen **Near-Misses**: knapp verloren fühlt sich schlechter an als klar verloren, macht aber mehr Lust weiterzuspielen (Clark et al. 2009). In einem Geschicklichkeitsspiel ist ein Near-Miss ehrlich: Du warst wirklich fast gut genug. Bei einer Zufallsziehung ist ein knapper Fehlschlag reine Inszenierung, weil du nichts beeinflussen konntest.

Was die Forschung aber auch zeigt:
- **Viel spielen ist nicht automatisch schädlich.** Oxford-Studien mit echten Spieldaten von fast 39.000 Spielern (Vuorre et al. 2022) fanden kaum einen Zusammenhang zwischen Spielstunden und Wohlbefinden. Entscheidend ist, *warum* jemand spielt.
- **Echte Spielsucht ist selten**, je nach Messmethode etwa 0,3–3 % der Spieler.
- **Das am besten belegte Risiko ist Geld für Zufall.** Wer viel für Lootboxen ausgibt, hat deutlich häufiger Glücksspielprobleme (Zendle & Cairns 2018, 7.422 Befragte). Bei normalen Käufen im Spiel fand sich dieser Zusammenhang kaum.

### Dark Patterns: Tricks, die Spieler ausnutzen

Forscher (Zagal, Björk & Lewis 2013) haben Muster gesammelt, die gegen die Interessen der Spieler arbeiten:

| Trick | So funktioniert er |
|---|---|
| Künstliche Wartezeiten mit Bezahl-Skip | Das Spiel nervt absichtlich, damit du zahlst. |
| Countdown-Druck | „Nur noch 2:59 Minuten!“ Das verhindert, dass du nachdenkst. |
| Fantasiewährung | Gems statt Euro, damit du den echten Preis nicht siehst. |
| Streaks mit Verlust | Wenn du einen Tag verpasst, ist alles weg. Du spielst aus Angst, nicht aus Lust. |
| Pay-to-Win | Wer zahlt, gewinnt. Alle anderen sind Futter. |

Das ist nicht nur eine Frage des Stils. Epic Games musste 2022 in den USA 520 Mio. Dollar zahlen, unter anderem für irreführende Kaufknöpfe in Fortnite. PEGI stuft Spiele mit bezahlten Zufallsitems seit Juni 2026 ab 16 ein, und die EU plant ein Verbot für Spiele, die Minderjährige spielen. Roblox verbietet gefälschten Zeitdruck schon heute.

**Unsere Linie:** Wir verkaufen nur Dinge mit festem, sichtbarem Inhalt: Skins, Game Passes, Extras. Keine Zufallskisten gegen Robux, kein Bezahlen für Fortschritt, kein Countdown-Druck, und wer einen Tag verpasst, verliert nichts. Das ist fairer und hält länger, weil Spieler einem Spiel vertrauen, das sie nicht reinlegt.

## 6. Wie Roblox entscheidet, wer dein Spiel sieht

Seit Juni 2026 bewertet der Roblox-Algorithmus vor allem:
1. **Kommen Spieler wieder?** Am nächsten Tag, in der ersten Woche, in den ersten vier Wochen.
2. **Spielen sie mit Freunden?** Tage, an denen Freunde zusammen spielen, zählen extra.
3. **Gehen sie sofort wieder?** Schneller Absprung nach dem ersten Klick ist schlecht.

Spielzeit zählt nur bis 60 Minuten pro Tag. Ein Spiel, das Leute stundenlang festhält, hat also keinen Vorteil. Eins, in das sie morgen mit Freunden zurückwollen, schon.

**Realistische Zahlen** (Roblox-Spiele mit über 1 Mio. Spielern im Monat, 2025/26):

| Kennzahl | Median |
|---|---|
| Kommen am nächsten Tag wieder (D1) | 10,3 % |
| Kommen nach 7 Tagen wieder (D7) | 1,6 % |
| Kommen nach 30 Tagen wieder (D30) | 0,5 % |
| Zahlen überhaupt etwas | ca. 4 % |

Von 100 neuen Spielern sind also nach einer Woche normalerweise nicht mal zwei noch da. Ein gutes Ziel für ein kleines Spiel: **12 % am nächsten Tag, 3 % nach einer Woche.** Spiele mit Sessions über 19 Minuten halten ihre Spieler 2–3-mal so gut.

**Geld:** Von jedem Dollar, den ein Spieler ausgibt, kommen beim Entwickler nur etwa 21–27 Cent an. Der Rest geht an Apple/Google, Roblox und die Umrechnung. Der durchschnittliche (Median-)Entwickler, der sich überhaupt Geld auszahlen ließ, bekam 2024 rund 1.575 Dollar im Jahr. Die Top 1.000 bekamen im Schnitt 820.000 Dollar. Es gibt sehr wenige große Gewinner und sehr viele kleine.

## 7. Was gerade funktioniert und was übersättigt ist

**Übersättigt:** Klone erfolgreicher Roblox-Simulatoren und Brainrot-Spiele (sobald ein Hit da ist, kommen hunderte Kopien), Cozy-Puzzle, einfache Plattformer.

**Gut belegt:** kurze Koop-Spiele für 2–4 Spieler, in denen Scheitern lustig ist. Die sechs erfolgreichsten neuen Steam-Spiele 2025 waren Multiplayer (Peak, REPO und andere). Auf Poki spielt über die Hälfte der Leute oft mit Freunden oder Familie.

**Wie Spiele viral gehen:** durch Momente, die man als Clip teilen will. Physik-Chaos, Proximity-Voice, absurde Fails. Grow a Garden hatte 1,3 Mio. TikTok-Videos und lebte von wöchentlichen Updates. Teste jede Spielidee mit einer Frage: **Passiert in den ersten fünf Minuten etwas, das jemand filmen will?**

## 8. Was ein kleines Team realistisch bauen kann

Grow a Garden wurde von einem 16-Jährigen in wenigen Tagen gebaut. Erst als es lief, kam ein Studio dazu. Balatro und Vampire Survivors sind Ein-Personen-Projekte mit **einer** Mechanik, die sehr tief ausgearbeitet ist. Stardew Valley dagegen hat 4,5 Jahre gedauert, und das ist das Gegenbeispiel: großartig, aber kein Plan, den man kopieren sollte.

Unsere Arbeitsregeln (Faustregeln aus diesen Fällen, keine Studienwerte):

1. **Eine Mechanik, nicht zehn.** Lieber eine Sache, die man 100 Stunden variieren kann.
2. **In 48 Stunden spielbar.** Hässlich ist okay, langweilig nicht.
3. **Prototyp höchstens 2 Wochen.** Danach wird entschieden: weiter oder weg.
4. **Vorher festlegen, wann wir aufhören.** Zum Beispiel: Wenn nach dem Test weniger als 8 % am nächsten Tag zurückkommen, bauen wir etwas anderes. Die Grenze gilt, auch wenn man die Idee mag.
5. **Nach 6–8 Wochen veröffentlichen** und mit echten Spielern messen.
6. **KI für Code und Tests, Menschen für den Look.** Spieler reagieren zunehmend allergisch auf KI-Grafik. Ein Studio hat 2025 zwei Preise verloren, weil fünf Tage lang KI-Platzhaltertexturen im Spiel waren. Der eigene Stil ist das, was ein Spiel wiedererkennbar macht, und den kann man nicht generieren lassen.

## 9. Checkliste für jede neue Spielidee

- [ ] Macht der Core Loop ohne Belohnungen Spaß?
- [ ] Versteht man das Ziel in 10 Sekunden ohne Text?
- [ ] Gibt es nach spätestens einer Minute die erste Belohnung?
- [ ] Ist es mit Freunden besser als allein?
- [ ] Gibt es einen Grund, morgen wiederzukommen, ohne Angst, etwas zu verpassen?
- [ ] Entsteht in den ersten fünf Minuten ein clip-würdiger Moment?
- [ ] Fühlt sich jede Aktion gut an (Sound, Partikel, Feedback)?
- [ ] Verkaufen wir nur Dinge mit festem Inhalt?
- [ ] Ist es in 2 Wochen als Prototyp baubar?

---

## Zum Weiterlesen und -schauen

- Jan Willem Nijman, „The art of screenshake“ (Vortrag, 2013, YouTube): Game Feel in 30 Minuten, sehr praktisch.
- Martin Jonasson & Petri Purho, „Juice it or lose it“ (Vortrag, 2012, YouTube): ein langweiliges Breakout wird Schritt für Schritt saftig.
- Anthony Pecorella, „The Math of Idle Games“ (Kongregate-Blog, drei Teile): die Mathematik hinter Idle-Spielen, mit Tabellen zum Nachrechnen.
- Steve Swink, *Game Feel* (Buch): das Standardwerk, wenn dich das Thema richtig packt.
- Die Teile A–D in diesem Ordner, mit allen Quellen und Zahlen.
