---
name: app-content
description: Use for any content work in this app - researching, writing, extending, correcting or reviewing its competencies, chapters, pages, rounds, questions, exercises, figures, terms or sources. This app's own content decisions; they take precedence over the generic lernapps content skills. Load it before you change any content.
---

# Content guide of this app

## Curriculum

- Latein als 2. Fremdsprache am Gymnasium. Stufe 5-6 der Lernlandkarte = 1. und 2. Lernjahr (meist Klasse 6 und 7),
  7-8 = 3./4. Lernjahr. Katalog: `grades: [6, 7, 8]`.
- Orientierung: die Lernlandkarte `map/latein.yaml` in lernapps/apps, Strang `latein/formenlehre`. Kein Lehrplan
  nötig; die Reihenfolge kommt aus `requires` der Karte.
- Latein ist Reflexionssprache: keine Kommunikationssituationen, kein Hören/Sprechen (keine Stimme für Latein).
- Schwester-App: Deklinationsbaukasten (https://rdmueller.github.io/latein-deklination/, #529). Diese App übernimmt
  seine Bildsprache (Stamm voll umrandet, Endung gestrichelt), seine Begriffe und die Bedeutungen gleicher Wörter.

## Competencies

Strang-App `latein/formenlehre`. Version 1 = Kapitel 1. Kapitel 2 und 3 kommen als `increment/7-8`, erst nach Go des
Creators.

Kapitel `ich-du-er` „Ich, du, er und mein, dein, sein“ (Stufe 5-6), Seiten in `src/ich-du-er/`:

| Datei | `competencies` / `recap` | Ich kann … |
|---|---|---|
| `das-brauchst-du.yaml` | `recap: [latein/kasus-numerus-genus, latein/a-deklination, latein/o-deklination, latein/adjektive-a-o-deklination]` | (Wiederholung, Sätze der Karte) |
| `personalpronomen.yaml` | `personalpronomen` | die Personalpronomen ego, tu, nos und vos in allen Kasus erkennen und übersetzen. |
| `is-ea-id.yaml` | `is-ea-id` | das Pronomen is, ea, id in allen Formen erkennen und je nach Satz mit „er, sie, es“ oder „dieser“ übersetzen. |
| `possessivpronomen.yaml` | `possessivpronomen` | die Possessivpronomen meus, tuus, noster und vester erkennen und dem Bezugswort zuordnen. |
| `reflexivpronomen.yaml` | `reflexivpronomen` | die Reflexivpronomen se, sibi und suus erkennen und richtig übersetzen. |

Exercise ids: `<präfix>-<kurzname>`. Präfixe: `wiederholung-`, `pers-`, `is-`, `poss-`, `refl-`. Jede Seite hat eine
Einstiegsaufgabe (`<präfix>-einstieg`, nicht auf der Recap-Seite), einen `ZeigerSetzen`-Block (`<präfix>-zeiger`)
und mindestens fünf weitere Übungen in `uebung`.

Kapitel `dieser-jener` „Dieser, jener, selbst, derselbe“ (Stufe 7-8, Inkrement 7-8), Seiten in `src/dieser-jener/`:

| Datei | `competencies` | Ich kann … |
|---|---|---|
| `demonstrativpronomen.yaml` | `demonstrativpronomen` | die Demonstrativpronomen hic, ille und iste erkennen und ihre Bedeutung unterscheiden. |
| `ipse-und-idem.yaml` | `ipse-und-idem` | die Pronomen ipse (selbst) und idem (derselbe) erkennen und übersetzen. |

Kapitel `welcher-wer` „Welcher, wer, irgendwer“ (Stufe 7-8), Seiten in `src/welcher-wer/`: `relativpronomen.yaml`,
`interrogativpronomen.yaml`, `indefinitpronomen.yaml` (Kompetenzen gleichen Namens).

Präfixe Kapitel 2/3: `dem-`, `ipse-`, `rel-`, `frag-`, `indef-`. Nicht in dieser App: Relativ- und Fragesätze als Satzbau (#532),
Reflexivum im AcI und indirekt reflexiv (#534), Deklination der Nomen (#529).

## Content structure

- Jede Seite: Abschnitte mit festen ids in dieser Reihenfolge: `einstieg` (Wachstafel + erste leichte Aufgabe; erster
  Absatz: „Nach dieser Seite kannst du …“ und woran die Seite anschließt), `erklaerung` (Zeigerkarte, dann Tabellen
  Singular und Plural getrennt), `merke` (`note`, nur wo nötig: Stolpersteine), `woerter` (Aussprachehinweis als Text,
  dann `vocabulary` „Wörter für die Übungen“), `uebung` (ZeigerSetzen + mind. 5 Übungen, leicht → schwer, wechselnde
  Arten), `rueckblick` (was du jetzt kannst, wie die Geschichte weitergeht).
  Recap-Seite: Text, eine kleine Tabelle, ein Link, eine Übung.
- Länge: höchstens 350 Wörter Erklärtext und 350 Wörter in Aufgaben/Feedback pro Seite; höchstens 4 Textblöcke in Folge.
- Geschichte (erfunden, auf der ersten Seite so gesagt): Marcus (12) und seine Cousine Julia (11) leben in Rom und
  schreiben sich Briefe auf Wachstafeln. Marcus hat einen jungen Hund (catulus), der wegläuft und wiederkommt.
  Quintus (12) ist Marcus’ Freund, Cornelia (11) Julias Freundin; alle vier auf der Seite personalpronomen eingeführt
  (Alter, Rom, erfunden), danach nur mit Namen. Nur Marcus hat einen Hund; niemand hat Kinder oder Töchter. Seite 1: Julias Brief („Ich warte auf dich“). Seite 2:
  Marcus schreibt, dass der Hund weg ist. Seite 3: Wem gehört was? (mein Hund, dein Buch). Seite 4: Quintus ist zu
  Besuch – wessen Hund ist gemeint? Im deutschen Text deutsche Namen (Marcus, Julia), im Latein Mārcus, Iūlia.
- Verben in Kapitel 2 und 3: alle Personen aus dem Konjugationsbaukasten (#531, Kap. 1–4), wo der Satz es verlangt,
  jede Form mit Bedeutung im Wortblock. Nomen aller Deklinationen aus #529 (auch u-, e-Deklination, i-Stämme).
  Geschichte Kapitel 2: Marcus hat Julia durch Rom geführt (Ortsangaben allgemein: „der Tempel dort drüben“, keine
  benannten Bauwerke); Kapitel 3: Rätsel „Wer hat Julias Wachstafel genommen?“. Ton für Kl. 8/9: kurze, pfiffige
  Nachrichten. Jede erste Seite eines Kapitels sagt kurz, wer die Figuren sind und was sie aus Kapitel 1 braucht.
- Verben in Kapitel 1: nur 3. Person als feste Wörter mit Bedeutung („videt – er/sie sieht“). Stehen ego/tū/nōs/vōs im
  Nominativ, dann mit fester Form („ego dō – ich gebe“) oder als Antwort ohne Verb („Quis? – Ego!“). Nie „ego videt“.
  Keine Personalendungen erklären; ein Satz mit Link auf den Konjugationsbaukasten
  (https://rdmueller.github.io/latein-konjugation/) auf der Seite personalpronomen.

## Terminology

- Anrede: du. Kurze Sätze, Klasse 6.
- Fachwörter beim ersten Vorkommen einer Seite erklärt: Fürwort (Pronomen), Bezugswort (das Wort, auf das ein
  Pronomen zeigt), Subjekt (wer etwas tut), Besitzer, Fall (Kasus), Zahl (Numerus), Geschlecht (Genus).
  Abkürzungen nach Einführung: Nom., Gen., Dat., Akk., Abl., Vok., Sg., Pl., m., f., n.
- Bildwörter (immer gleich): Zeigerkarte, Pfeil, Bezugswort, Stamm (voll umrandet), Endung (gestrichelt), Regal
  (nur als Verweis auf #529). „zeigt zurück“ (is, ea, id), „zeigt auf den Schreiber / den Angesprochenen“ (ego, tū),
  „zeigt auf den Besitzer“ (meus), „zeigt aufs Subjekt“ (suus, sē), „zeigt auf einen anderen“ (eius, eōrum).
- Kasusreihenfolge immer Nom., Gen., Dat., Akk., Abl., Vok.
- Makrons auf allen lateinischen Wörtern (nach Wiktionary). Ausnahme: ego, mihi, tibi, sibi ohne Länge am Ende
  (Wiktionary: schwankend; Schulbücher schreiben sie kurz). Schreibaufgaben mit `form: { accents: ok }`, der
  Aufgabentext sagt: „Längenstriche musst du nicht schreiben.“
- Aussprache restituiert: c = k, ae = ai, v = w, qu = kw; als Text vor dem Wortblock.
- „Bestimmen“ heißt: alle Möglichkeiten nennen (Fall, Zahl, Geschlecht).
- Mehrdeutige Formen (immer alle Möglichkeiten nennen): mē, tē (Akk./Abl.), nōbīs, vōbīs (Dat./Abl.), eī (Dat. Sg.
  m./f./n., Nom. Pl. m.), ea (Nom. Sg. f., Nom./Akk. Pl. n.), eō (Abl. Sg. m./n.), eīs/iīs (Dat./Abl. Pl.), meī
  (Gen. von ego; Gen. Sg. m./n. und Nom./Vok. Pl. m. von meus), nostrī (Gen. von nōs; Gen. Sg. m./n. und Nom. Pl. m.
  von noster), nostrum (Gen. Pl. von nōs, partitiv „von uns“: ūnus nostrum; Akk. Sg. m. und Nom./Akk. Sg. n. von
  noster), ebenso vestrī/vestrum, sē (Akk./Abl., Sg./Pl., alle Geschlechter).
- Übersetzung von is, ea, id: „er, sie, es“ oder „dieser“ (mit Nomen: ea puella „dieses Mädchen“). Geschlecht kommt
  vom lateinischen Bezugswort; deutsch übersetzt man frei (via f. → eam → „ihn“, der Weg).
- Jedes lateinische Wort hat in der ganzen App genau eine Bedeutung (Wortliste unten), gleich wie in #529.

## Exercise patterns

Übungsfelder ohne Markdown. Richtige Option an wechselnden Positionen (die Laufzeit mischt nicht). Jede falsche
Antwort nennt die Regel mit fremdem Beispiel, nie mit dem abgefragten Wort. Übungswörter einer Seite ≠ Erklärwörter
derselben Seite. Auswahl im Text mit „●“ markieren, nicht „✓“.

- Bezugswort finden: `vue-component` `ZeigerSetzen`, ein Block pro Seite mit 3–6 Sätzen (`tasks`); Beispiel
  `is-ea-id.yaml`, `is-zeiger`. Meldungen je falschem Wort im Block (`wrong`).
- Formentabelle: `language-task`, `mode: table`, `languages: { source: de, target: la }`, `form: { accents: ok }`,
  Spalten [Fall, Form], Singular oder Plural, ein Geschlecht. Beispiel `is-ea-id.yaml`, `is-tabelle`.
- Form wählen: `language-task` `mode: choice` mit `distractors` („Mārcus vīllam videt. [Eam] intrat.“). Beispiel
  `is-waehlen`; `mistakes.answer` ist das Lückenwort.
- Form bilden / übersetzen: `language-task` `mode: write` mit `cue` oder `source`, `form: { accents: ok }`, je Item
  1–3 `mistakes` wie Lernende schreiben (cum tē, nostrām). Beispiel `pers-bilden`.
- Alle Möglichkeiten: `multiple-choice` „Kreuze alle Möglichkeiten an“; jede Option mit `info`, das die Regel nennt.
  Beispiel `is-alle`.
- Zuordnen: `matching`, rechte Seite ≤ 35 Zeichen (Form ↔ deutsch, Pronomen ↔ Bestimmung).
- Wahr/falsch: `true-false` mit `hint` (Geschlecht vom lateinischen Bezugswort; suus richtet sich nach dem Besitz).
- Übersetzung wählen: `single-choice` mit drei deutschen Sätzen.
- Keine `open-task`, kein `generated`, kein `scope`.

### Wortliste (Bedeutung, Lernangabe), mit Wiktionary geprüft

Erklärwörter (E) und Übungswörter (Ü) pro Seite. Kapitel 1: Nomen nur a- und o-Deklination.

- Namen: Mārcus, Iūlia, Quīntus, Cornēlia (alle Wiktionary, la-proper noun).
- das-brauchst-du: amīca, amīcae f. Freundin; amīcus, amīcī m. Freund; dōnum, dōnī n. Geschenk; bonus, bona, bonum
  gut; puella, puellae f. Mädchen; pulcher, pulchra, pulchrum schön (für noster/vester, e fällt weg).
- personalpronomen: E ego, tū, nōs, vōs mit allen Formen; dō „ich gebe“ (fest); epistula, epistulae f. Brief;
  videt er/sie sieht (nur Zeigerkarte); memoria, ūnus (nur Merke). Ü exspectat er/sie wartet auf, erwartet; vocat er/sie ruft; laudat er/sie lobt; dat er/sie
  gibt; dōnum; Quīntus (Vok. Quīnte); cum mit (+ Abl.); quis? wer?
- is-ea-id: E amīca, servus, servī m. Sklave; dōnum (Pl. dōna); laudat; vocat; lūna, lūnae f. Mond (nur Merke); puella (nur „dieser“-Beispiel). Ü catulus, catulī m. junger Hund; via, viae f. Weg,
  Straße; templum, templī n. Tempel; vīlla, vīllae f. Landhaus; hortus, hortī m. Garten; forum, forī n. Marktplatz; magnus, magna, magnum groß; venit er/sie kommt; est er/sie/es ist;
  quaerit er/sie sucht; intrat er/sie betritt; vocat; et.
- possessivpronomen: E amīcus, amīca, dōnum, venit, laudat; meus, tuus, noster, vester; memoria (nur Merke). Ü liber, librī m. Buch; tabula, tabulae f.
  Tafel, Wachstafel; equus, equī m. Pferd; ūnus, ūna, ūnum einer, eine, eines; magnus; videt; quaerit; est; hortus;
  Quīntus (Vok.).
- reflexivpronomen: E Quīntus, dōnum, laudat, amīcus, videt; adest er/sie ist da (nur Zeigerkarte); suus, sē, sibi, suī,
  sēcum. Ü Cornēlia; cēna, cēnae f. Essen, Mahlzeit; catulus; tabula; equus; venit; quaerit; vocat; videt; dēfendit er/sie
  verteidigt. (Cornelia ist 11: keine Sätze über ihre Kinder.)

- demonstrativpronomen: E templum, porta, arcus, arcūs m. Bogen (u-Dekl.); novus, -a, -um neu; altus, -a, -um hoch;
  antīquus, -a, -um alt. Ü forum, forī n. Marktplatz, Forum; statua, statuae f. Statue; mōns, montis m. Berg; via;
  caput, capitis n. Kopf; vetus, veteris alt; pulcher; magnus; altus; ostendit er/sie zeigt; vidēs du siehst;
  videō ich sehe.
- ipse-und-idem: E forum, statua, dux, ducis m. Führer; hodiē heute; videō; laudat; ostendit. Ü rēx, rēgis m. König;
  cīvis, cīvis m. Bürger; urbs, urbis f. Stadt; liber; amīcus; venit; vocat; vocant sie rufen; legit er/sie liest;
  videt; vident sie sehen; laudant sie loben. Rückblick-Bild `src/images/zeigerkarten-kapitel-2.svg`.
- relativpronomen: E puer, puerī m. Junge; puella; tabula; portat er/sie trägt; rīdet er/sie lacht; abest er/sie/es
  fehlt; parvus; Quīntus; ostendit; quaerit. Ü amīcus; amīca; liber; epistula; dōnum; novus; longus; habet; scrībit;
  legit; dat; laudat; est/sunt; videō; rīdent. Link Relativsatz: https://lernapps.net/apps/map/latein/c/relativsatz/.
  Zeiger aus dem Nebensatz zurück: Bezugswort nicht immer das erste Wort; der Numerus kann aus dem Relativsatz kommen
  (quī … novī sunt).
- interrogativpronomen: E puer; tabula; portat; quaeris du suchst; epistula; dat; vocat. Ü servus; amīcus; equus;
  liber; dōnum; abest; habet; est; videt; venit; legis du liest; vocās du rufst; vocō ich rufe; dās du gibst; dō
  ich gebe. Zeigerkarte: Schild „Antwort: …“ als Ziel von quis/quid/quem/cui; ZeigerSetzen: Frage und Antwort in
  `woerter`, Ziel ist das Wort der Antwort im Fall des Fragewortes. Geschichte: Antworten verraten den Täter nicht
  (Auflösung erst auf der Seite indefinitpronomen).
- indefinitpronomen: E tabula; puer; quaerit; vocat; habet. Ü vir, virī m. Mann; amīcus; epistula; liber; tabula;
  venit; videt; legit; dat; habet. Auflösung des Rätsels: „Catulus Mārcī tabulam habet!“ (der Hund aus Kapitel 1).
  „suum cuique“ bewusst nicht verwendet: die deutsche Übersetzung „Jedem das Seine“ stand am Tor des KZ Buchenwald.
  Rückblick-Bild `src/images/zeigerkarten-kapitel-3.svg`.

## Figures

- Vue-Baustein `Zeigerkarte` (`src/components/Zeigerkarte.vue`, Logik `Zeigerkarte.ts`, Test `Zeigerkarte.test.ts`),
  kein Übungsbaustein. Seit Kapitel 2 optional je Variante `naehe` (`ich`, `du`, `fern`) mit `texte.zonen`
  („hier bei mir“, „da bei dir“, „dort, weit weg“): ein Streifen mit drei Zonen über dem Satz, die Zone des Gemeinten
  mit Rahmen und „●“ (Vorlage `demonstrativpronomen.yaml`). Formen von hic nicht in Stamm/Endung zerlegen
  (`stamm` = Wortlänge): h- + Endung + -c ist kein Regal-Bild. Props: `varianten` (Liste; je `woerter` (lateinische Wörter, ein oder zwei Sätze), `pronomen`
  (Index), `stamm` (Zeichenzahl des Stamms; der Rest ist die gestrichelte Endung; = Wortlänge für ego, tū …), `ziel`
  (Index des Bezugsworts, −1 = Namensschild), `deutsch`, `satz` (Zeiger in Worten), optional `schild`
  (Namensschild über dem Satz, z. B. „schreibt: Julia“, „Brief an: Marcus“)), `texte` (`weiter`, `stand`, `deutsch`).
  Das Bezugswort ist dick unterstrichen; die Seite erklärt Stamm/Endung/Unterstrich vor der Karte. Vorlage: `is-ea-id.yaml`.
  Knopf „Anderes Pronomen ▶“ schaltet die Varianten; Zustand per `aria-live`. Pfeil als SVG über den Wortkästchen,
  bei jeder Größe neu berechnet; der Satz in Worten steht immer darunter. Sie zeigt nur Erklärsätze, nie einen
  Übungssatz derselben Seite. `nojs`: alle Varianten als Text.
- Übungsbaustein `ZeigerSetzen` (`src/components/ZeigerSetzen.vue`, Logik `ZeigerSetzen.ts`, Test): Props `tasks`
  (je `woerter`, `pronomen`, `stamm`, `ziel`, optional `schild`, `falsch` (je `index`, `message`), `regel`, `deutsch`), `texte` (frage, tastatur, gewaehlt, keine, ohne).
  Wörter als Buttons (Tab, Pfeiltasten, Enter/Leertaste), Auswahl mit „●“ und `aria-pressed`, Zustand per
  `aria-live`. Kein Pfeil vor „Prüfen“; nach „Prüfen“ (checked) der Pfeil auf das gewählte Wort. `reason`: die
  `message` des gewählten Worts (`falsch`), sonst `regel`.
- Wachstafeln (`src/images/tafel-brief.svg`, `tafel-hund.svg`, `tafel-fund.svg`, `tafel-besuch.svg`; eigene Zeichnung, CC-BY-4.0): brauner Rahmen, grauer Wachs, Schrift ≥ 30 bei
  640 px, unten ≥ 50 px frei. Sie zeigen nur den Einstiegstext, nie eine Lösung.
- Rückblick-Bild `src/images/zeigerkarten-kapitel-1.svg` (Seite reflexivpronomen): fünf Kästen Pronomen → Ziel, Schrift
  26, unten frei. Kapitel 2 bekommt ein eigenes Bild.
- Farben der Bausteine: Pronomen und Pfeil in einer eigenen Farbe mit zweitem Merkmal (dicke Umrandung, Pfeilspitze);
  Stamm volle Linie, Endung gestrichelt; Texte über `--page-*`-Variablen.

## Sources

- Lernlandkarte Latein (lernapps/apps `map/latein.yaml`, https://lernapps.net/apps/map/latein.json).
- Wiktionary (en), Kopfzeilen `la-noun`/`la-adj`/`la-verb`/`la-det` und Formentabellen (is, suī), geöffnet
  2026-11-30: alle Pronomenformen und alle Wörter der Wortliste. Neues Wort → erst dort prüfen.
- Deklinationsbaukasten (#529, rdmueller/latein-deklination): Bildsprache, Begriffe, Bedeutungen.
- Kein Grundwortschatz Latein neben der Karte (https://lernapps.net/apps/map/latein/grundwortschatz/ → 404).

## Adding a chapter or round

1. Kompetenzen aus `map/latein.yaml` (Strang formenlehre) mit ihren ids; Reihenfolge nach `requires`.
2. Ordner `src/<kapitel-id>/` mit `chapter.yaml` (title, summary, pages); in `src/app.yaml` an `chapters` anhängen.
3. Jede Seite nach „Content structure“; die Zeigerkarte mit neuen Varianten (hic nah, ille fern: ein Prop für die
   Entfernung ergänzen; Relativum: Pfeil aus dem Nebensatz zurück geht schon, weil `woerter` zwei Sätze tragen darf).
4. Neue Wörter erst in Wiktionary prüfen und in die Wortliste oben eintragen.
5. Übungen nach „Exercise patterns“, Arten anders mischen als auf der Vorseite. 1 bis 3 ihrer Übungen in
   `selfAssessment` aufnehmen, wie Skill `lernapps-explainer-self-assessment` sagt (Kapitel 1: je Seite
   `<präfix>-zeiger`, eine „alle Möglichkeiten“- und eine Wahl-Aufgabe).
6. `npx --no -- lernapps check`, 360-px-Durchsicht, Lernenden- und Fachprüfung, Commit auf `increment/7-8`.

## Rules learned from mistakes

- ZeigerSetzen: Übungssätze so wählen, dass die Endung des Pronomens nicht einfach zur Endung des Bezugsworts passt (anderer Fall, z. B. Nominativ is/ea nach Akkusativ, oder ein Störwort mit gleicher Endung): sonst lösen Lernende durch Buchstabenvergleich (Lernenden-Check der Musterseite).
- Ersetzen an derselben Stelle (gleicher Fall) und Zurückzeigen aus einem neuen Satz (eigener Fall) im Text auseinanderhalten (Lernenden-Check).
- Subjekt–Prädikat-Kongruenz in jedem Satz prüfen, auch wenn das Pronomen Subjekt sein könnte („Ea intrat“ mit ea = Neutrum Pl. als Subjekt ginge nicht; als Objekt missverständlich). Steht im Brief des Fachprüfers (Creator-Korrektur der Musterseite).
- ZeigerSetzen auf einer Seite nicht mit einem Trick lösbar machen: Schild und Anrede im selben Satz mischen (pers, poss); bei suus/sē Sätze, in denen das Subjekt im ersten oder zweiten Satz steht und ein Störwort im Akkusativ oder Genitiv (Lernenden-Check der ganzen App).
- Story-Fakten (Alter, wer was besitzt) vor jedem Übungssatz prüfen: keine Kinder für Elfjährige (Fachprüfung, Lernenden-Check).
- `pronomen`/`ziel` zählen jedes Element von `woerter` (auch „est,“): nach jedem neuen Satz Paar Pronomen → Ziel ausgeben und prüfen (ZeigerSetzen markierte „magnum.“ statt „illud“; Lernenden-Check Kapitel 2).
- hic/ille-Sätze: Der Sinn stützt die Regel oder ist neutral, nie dagegen (Creator-Korrektur Kapitel 2). Bei Wahlaufgaben zum Abstand immer sagen, wer spricht.
- ZeigerSetzen mit hic/ille: zwei Nomen gleichen Geschlechts und gleicher Zahl, damit die Stelle entscheidet, nicht das Geschlecht (Lernenden-Check Kapitel 2).
- Geschichte über Seiten hinweg gegenlesen: Wer war wo dabei, wer hat was gesagt; ein Zitat einer Nachricht muss überall gleich lauten (Lernenden-Check Kapitel 2/3).
- idem/eundem/eandem und andere KNG-Pronomen: Das Bezugswort muss im Geschlecht passen, auch wenn es „nur“ zurückgezeigt wird (idem → librum war falsch).
- Relativ-ZeigerSetzen: mindestens ein Satz, in dem das nächste Wort vor dem Relativpronomen nicht das Bezugswort ist.
- Belegte Nebenformen (eumdem, quemdam) nicht still akzeptieren, wenn die Seite die übliche Form lehrt: Aufgabe fragt nach der üblichen Form, Nebenform als `mistake` mit Erklärung.
- Ein Übungssatz darf einer Regel der Seite nicht widersprechen, auch wenn das Geschlecht die Lösung eindeutig macht (ille zeigte im Satz aufs zuletzt Genannte; Fachprüfung Kapitel 2).
- nostrum/vestrum und nostrī/vestrī sind mehrdeutig (Genitiv von nōs/vōs oder Form von noster/vester); nie nur eine
  Bedeutung lehren (Creator-Korrektur im Plan).
