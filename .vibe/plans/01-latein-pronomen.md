---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks. Never change a key or a value by hand.
# Archetype, null until chosen in Explore. Allowed values: explainer, interactive, quiz.
archetype: explainer
# Current phase. Allowed values: explore, plan, code, commit.
phase: commit
# prePushFailures: failed pre-push runs, written by the hook.
prePushFailures: 0
# failedChecks: failed rules and runs, written by lernapps check and the hooks.
failedChecks: { checks-pass: 3 }
---

# Plan: latein-pronomen, first version

<!--
For you, the assistant. The process is in AGENTS.md; this plan holds the method.
- `npx --no -- lernapps plan next` prints the task to do now, `plan done` ticks it and prints the next one.
- You write only below Goal, Key decisions, Notes, Answers, Entry draft, Content method and Retrospective, in the
  creator's language. Delete the comment of a section once the section is filled.
- Work on the branch `work`, locally: push nothing before Commit.
-->

*Started 2026-11-30. Explore, Plan, Code, Commit.*

## Goal

Lernende im 1. und 2. Lernjahr Latein (meist Klasse 6 und 7) lernen die Pronomen als Zeiger kennen: Jedes Pronomen ist ein Pfeil auf sein Bezugswort. Sie bestimmen die Formen von ego, tū, nōs, vōs, is, ea, id, meus … vester, suus und sē, ordnen jedem Pronomen sein Bezugswort zu und unterscheiden „sein eigenes“ (suus) von „das eines anderen“ (eius).

## Key decisions

- Archetyp explainer: Jede Seite muss erst zeigen, worauf ein Pronomen zeigt (Bild + Erklärung), dann üben; der Creator gibt explainer vor (lernapps/apps#530). quiz fällt weg, weil jede Seite erst erklären muss; interactive fällt weg, weil kein Spiel und kein Drill gefragt ist.
- Strang-App `latein/formenlehre`; erste Version nur Kapitel 1 (5-6); Kapitel 2 und 3 (7-8) später als `increment/7-8`, erst nach Go des Creators (creator).
- Sprache: nur Deutsch, lateinische Beispiele (guess: die Kurzregeln aller Latein-Apps setzen deutsche Texte voraus).
- Bild der App: die Zeigerkarte, ein Vue-Baustein `Zeigerkarte` (kein Übungsbaustein): ein lateinischer Satz (oder zwei), das Pronomen hervorgehoben, ein Pfeil auf sein Bezugswort, darunter der deutsche Satz mit demselben Pfeil. Kein eingebauter Block zeichnet einen Pfeil zwischen Wörtern und lässt Lernende das Pronomen tauschen (suum ↔ eius) und sehen, wie der Pfeil springt (creator: Plan bestätigt).
- Übungsbaustein `ZeigerSetzen`: Lernende tippen im Satz das Bezugswort des markierten Pronomens an; nach „Prüfen“ erscheint der Pfeil; die Meldung nennt die Regel (Genus/Numerus passt nicht; suus zeigt aufs Subjekt). Er übt genau das „Zuordnen“ der Leitidee (creator: ja, klein halten: antippen → Prüfen → Pfeil + Regel; Wörter als Buttons, Pfeiltasten, `aria-live`, 360 px; die Zeigerkarte derselben Seite zeigt nie die Lösung).
- Stamm und Endung wie im Deklinationsbaukasten #529: Stamm mit voller Linie, Endung gestrichelt (me|us, e|am, nostr|a) in Zeigerkarte und Tabellen-Hinweisen; Verweis auf das Regal mit Link (guess).
- Geschichte: zwei erfundene Kinder in Rom schreiben sich Briefe auf Wachstafeln – Marcus (12) und seine Cousine Julia (11), als erfunden gekennzeichnet (creator). Briefe brauchen ich, du, mein, dein von selbst. Ein junger Hund (catulus, o-Deklination) läuft weg und taucht wieder auf (guess).
- Verben nur in der 3. Person (creator: ja). Stehen ego/tū/nōs/vōs im Nominativ, dann mit fester Verbform („ego videō – ich sehe“) oder als Ausruf/Antwort ohne Verb („Quis? – Ego!“), nie „ego videt“; ein Satz mit Link auf den Konjugationsbaukasten (https://rdmueller.github.io/latein-konjugation/), keine Wiederholungsseite (creator). Verben (videt, amat, vocat, laudat, dat, quaerit …) – als feste Wörter mit Bedeutung im Wortblock; keine Personalendungen erklären. So fehlen keine Voraussetzungen (personalendungen ist keine Voraussetzung der Karte).
- Tabellen bei 360 px zwei Spalten: Fall | Form; bei is/ea/id und den Possessiva steht in einer Zelle „m. · f. · n.“ (eum · eam · id); Singular und Plural getrennt, alle sechs Fälle, Vokativ mit „–“ wo es keinen gibt (guess).
- Schreibweise: ego, mihi, tibi, sibi ohne Längenzeichen am Ende (Wiktionary: egō̆, mihī̆ = schwankend; Schulbücher schreiben ego, mihi) (guess).
- Kein `scope`: keine `open-task`, kein Material des Creators (guess).
- Selbsteinschätzung in Kapitel 1: je Inhaltsseite ZeigerSetzen, eine „alle Möglichkeiten“- und eine Wahl-Aufgabe (12 Aufgaben, 4 Schritte) (guess).

## Notes

### Strang und Kompetenzen

- Strang `latein/formenlehre` (map/latein.yaml, `explainerFocus: competency`, hier als Strang-App). Alle vier Kompetenzen von Kapitel 1 sind Lücken (`practisedBy` leer, latein.json geöffnet 2026-11-30).
- Kapitel 1 `ich-du-er` „Ich, du, er und mein, dein, sein“ (5-6), Reihenfolge nach `place.step`:
  0. Wiederholung „Das brauchst du hier“ – `recap: [latein/kasus-numerus-genus, latein/a-deklination, latein/o-deklination, latein/adjektive-a-o-deklination]`. Gegen die Karte geprüft: personalpronomen braucht kasus-numerus-genus, is-ea-id braucht a- und o-Deklination, possessivpronomen braucht adjektive-a-o-deklination; nichts sonst kommt von außen. Geübt im Deklinationsbaukasten (https://rdmueller.github.io/latein-deklination/), den die Seite verlinkt.
  1. `personalpronomen` (Schritt 3, öffnet 4): „Ich kann die Personalpronomen ego, tu, nos und vos in allen Kasus erkennen und übersetzen.“
  2. `is-ea-id` (Schritt 4, öffnet 2): „Ich kann das Pronomen is, ea, id in allen Formen erkennen und je nach Satz mit „er, sie, es“ oder „dieser“ übersetzen.“
  3. `possessivpronomen` (Schritt 5, öffnet 3): „Ich kann die Possessivpronomen meus, tuus, noster und vester erkennen und dem Bezugswort zuordnen.“
  4. `reflexivpronomen` (Schritt 6, öffnet 2): „Ich kann die Reflexivpronomen se, sibi und suus erkennen und richtig übersetzen.“ Braucht laut Karte nur possessivpronomen; der Gegensatz zu eius nutzt is-ea-id von Seite 2.
- Später: Kap. 2 `dieser-jener` (7-8): `demonstrativpronomen`, `ipse-und-idem`; Kap. 3 `welcher-wer` (7-8): `relativpronomen`, `interrogativpronomen`, `indefinitpronomen`. Die Zeigerkarte kann dafür schon Nähe/Ferne (hic/ille) und Satzgrenzen (Relativum) zeigen; gebaut wird nur, was Kapitel 1 braucht.

### Wie Lernende hinkommen und welche Fehlvorstellung das Feedback fängt

- `personalpronomen`: Sie lesen zwei Wachstafeln: In Julias Brief zeigt ego auf Julia, in Marcus’ Antwort auf Marcus. Sie leiten ab: ego/tū zeigen auf den Sprecher und den Angesprochenen, nicht auf ein Wort im Satz. Formen über die Fragen der Fälle (mihi = mir, wem?), Gen. meī „meiner“; mēcum „mit mir“ (cum hängt hinten an). Fehlvorstellungen: nostrī/nostrum, vestrī/vestrum sind auf dieser Seite Genitive von nōs/vōs („unser/von uns“: memoria nostrī, ūnus nostrum); dass dieselben Formen auch zu noster gehören, ist der Stolperstein auf Seite 3 (creator); nōbīs nur Dativ (auch Ablativ); mē nur Akkusativ (auch Ablativ); „cum mē“ statt mēcum.
- `is-ea-id`: Zwei Sätze, der Pfeil von eam zurück auf amīcam. Sie leiten ab: Geschlecht und Zahl kommen vom Bezugswort, der Fall aus dem eigenen Satz. Mit Nomen (ea puella) heißt es „dieses Mädchen“. Fehlvorstellungen: nach deutschem Geschlecht übersetzen (templum n. → id, deutsch „ihn“, weil „der Tempel“; via f. → eam, deutsch „ihn“, „der Weg“); eius = „sein“ immer männlich (auch „ihr“); eī nur Dativ (auch Nom. Pl. m.); ea nur „sie“ Sg. f. (auch Nom./Akk. Pl. n.).
- `possessivpronomen`: Zwei Pfeile: einer zeigt auf den Besitzer (meus → ich, der Sprecher), einer verbindet meus mit seinem Nomen (KNG wie bonus). Sie leiten ab: Wer besitzt, sagt der Stamm (me-, tu-, nostr-, vestr-); die Endung richtet sich nach dem Besitz. Vokativ mī („Mī Mārce!“). Stolperstein (creator): nostrum/vestrum und nostrī/vestrī sind mehrdeutig – Gen. Pl. von nōs/vōs (ūnus nostrum „einer von uns“, memoria nostrī) oder Form von noster/vester (nostrum: Akk. Sg. m., Nom./Akk. Sg. n.; nostrī: Gen. Sg. m./n., Nom. Pl. m.); welche, zeigt das Bezugswort (KNG) oder ein Zahlwort davor; Übung „alle Möglichkeiten“. Fehlvorstellung: Endung nach dem Besitzer (Julia sagt „amīcus mea“ – falsch, amīcus meus); noster wie bonus mit e (nein, nostra, nostrum wie pulcher).
- `reflexivpronomen`: Die Zeigerkarte tauscht suum ↔ eius im selben Satz „Mārcus amīcum suum videt“ / „… amīcum eius videt“; der Pfeil springt vom Subjekt (Marcus) auf einen anderen (Quintus aus dem Satz davor). Deutsch heißt beides „seinen Freund“: der deutsche Pfeil ist gestrichelt und zeigt auf beide. sē/sibi wie deutsch „sich“, zeigt aufs Subjekt; sēcum „mit sich“. Fehlvorstellungen: suus richtet sich im Geschlecht nach dem Besitzer (Iūlia amīcum suam – falsch, suum); eius richtet sich nach dem Besitz (nein, eius bleibt, es ist ein Genitiv); eōrum für „ihr eigenes“ im Plural (nein, suus); „sein“ übersetzt immer suus.
- Alle Seiten: „Bestimmen heißt alle Möglichkeiten nennen“ (wie #529) bei nōbīs, mē, eī, eae, ea, meī, sē.

### Üben (Muster)

- Einen Grundwortschatz Latein gibt es neben der Karte nicht: `https://lernapps.net/apps/map/latein/grundwortschatz/` antwortet 404. Die Wörter kommen aus dem Wortschatz des 1. Lernjahrs, den #529 schon nutzt (amīcus, puella, servus, dominus, fīlius …), jedes mit Längen aus Wiktionary.
- Kein Hören und Sprechen (keine Stimme für Latein); Aussprache als Text vor dem Wortblock.
- Arten wechseln: Zuordnen (`matching`), Formentabelle (`language-task` `table`), Form wählen (`choice`), Form bilden/übersetzen (`write` mit `cue`), alle Möglichkeiten (`multiple-choice`), wahr/falsch mit `hint`, Bezugswort finden (`ZeigerSetzen` oder `single-choice`), Übersetzung wählen (`single-choice`).

### Umfang

- Drin (Version 1): ego, tū, nōs, vōs in allen Fällen (meī/tuī, nostrī/nostrum, vestrī/vestrum; mēcum, tēcum, nōbīscum, vōbīscum); is, ea, id in allen Formen (Pl. eī/iī, eīs/iīs als gleichwertig); meus, tuus, noster, vester wie Adjektive (KNG, Vok. mī); sē, sibi, suī, sēcum; suus, sua, suum; eius/eōrum/eārum als nicht-reflexiver Gegensatz. Übersetzung von is „er/sie/es“ oder „dieser“.
- Draußen: Reflexivum im AcI und indirekt reflexiv (#534); hic, ille, iste, ipse, idem (Kap. 2); qui, quis, aliquis (Kap. 3); Relativ- und Fragesätze (#532); Deklination der Nomen (#529, nur Wiederholung). Formen mēmē/tētē/sēsē, mīs, ī (Pl. von is) bleiben weg.
- Wortschatz: ca. 35 Wörter, nur Nomen der a- und o-Deklination (die Wiederholung deckt nur diese ab), alle mit Makrons nach Wiktionary, jedes mit Bedeutung in einem Wortblock vor den Übungen.
- Sprache: Deutsch (Erklärungen), lateinische Beispiele.

### Seiten

| Seite | Datei | Kompetenz / recap | Voraussetzungen, die die App nicht übt |
|---|---|---|---|
| 0 Das brauchst du hier | `ich-du-er/das-brauchst-du.yaml` | recap 4 × #529 | – (sie selbst ist die Wiederholung) |
| 1 Ich und du | `ich-du-er/personalpronomen.yaml` | `personalpronomen` | kasus-numerus-genus (Seite 0) |
| 2 Er, sie, es | `ich-du-er/is-ea-id.yaml` | `is-ea-id` | a- und o-Deklination (Seite 0) |
| 3 Mein, dein, unser, euer | `ich-du-er/possessivpronomen.yaml` | `possessivpronomen` | adjektive-a-o-deklination (Seite 0) |
| 4 Sein eigenes oder seins? | `ich-du-er/reflexivpronomen.yaml` | `reflexivpronomen` | – |

### Prüfungen in Code (was behoben wurde)

- Musterseite, Fachprüfung: is/id/eī als neue Endungen, I|d, dieser-Regel mit KNG, Aussprache eius/ea, Info Akk. Sg. f., eius nicht pauschal „sein“, Satz mit ea (Neutrum Pl.).
- Musterseite, Lernenden-Check: Einleitung verriet die Einstiegsaufgabe; Pronomen/Bezugswort nur im Feedback; Zeichen der Karte unerklärt; nur Akkusative in der Karte; ZeigerSetzen per Buchstabenvergleich lösbar (jetzt anderer Fall und Störwörter); Fall-Regel beim Ersetzen; Tastaturhinweis.
- Musterseite, Creator: „Ea intrat“ → „Ea laudat“; Kongruenzprüfung in den Brief des Fachprüfers.
- Ganze App, Fachprüfung: Cornelia (11) ohne Kinder; Titel der Reflexivseite; Merke nostrum/nostrī/meī/tuī präzise (Zahl-/Fragewort, memoria nostrī); suum/eius-Karte mit dōnum statt amīcum (Quintus ist Marcus’ Freund); natürlichere Sätze (eum vocat, tabulam videt); pulcher in der Wiederholung; bona-Info vollständig.
- Ganze App, Lernenden-Check: Quintus und Cornelia mit Alter auf der ersten Inhaltsseite eingeführt, keine zweite Einführung; nur Marcus hat einen Hund, keine Tochter; Brücke Seite 3→4 gleich der Wachstafel; ZeigerSetzen mit gemischten Schild-/Anrede-Sätzen und suus/sē-Sätzen mit Subjekt im ersten oder zweiten Satz; Stamm i- auch in iī/iīs; wahr/falsch eindeutig; Lösungstext ohne „Quīnte,.“.
- Bewusst gelassen: „Loslegen“ der Startseite springt zur ersten Inhaltsseite (Laufzeit); Lösungsknopf bei Bausteinen neben „Prüfen“ (Laufzeit); Tabellen-Übungen melden nur „nicht richtig“ je Zeile (Laufzeit).

### Quellen

- Lernlandkarte: map/latein.yaml in lernapps/apps (geklont 2026-11-30) und https://lernapps.net/apps/map/latein.json (place, opens, practisedBy).
- Wiktionary (en), Rohtext und Formentabellen, geöffnet 2026-11-30: ego (egō̆, meī, mihī̆, mē), tū (tuī, tibī̆, tē), nōs (nostrī/nostrum, nōbīs), vōs (vestrī/vestrum, vōbīs), is (eius, eī, eum, eam, id, eō, eā; Pl. iī/eī, eae, ea, eōrum, eārum, iīs/eīs, eōs, eās), meus (Vok. mī), tuus, noster/nostr-, vester/vestr-, suus, suī (suī, sibī̆, sē), mēcum, tēcum, nōbīscum, sēcum, eius. Die übrigen Wörter (Nomen, Verben der Übungen) prüfe ich in Code vor dem Schreiben – noch nicht geprüft.
- Deklinationsbaukasten #529 (Repo rdmueller/latein-deklination, geklont): Bildsprache Stamm/Endung, Begriffe, Wortliste und Bedeutungen, damit beide Apps dieselben Wörter gleich übersetzen.
- Kein Lehrplan nötig (Strang-App, Reihenfolge aus der Karte).

## Explore

<!--
- Find out what the app teaches, for whom, how much and how it looks. Ask; write no code, run no `create`.
- An answer counts only in the creator's words under "Answers". At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Check the start: the folder `.agents/skills/lernapps-app` exists (else stop and tell the creator that the folder
      was not started with `init`), and `git branch --show-current` prints `work` (else `git switch -c work`).
- [x] Load skill `lernapps-app`. Tell the creator in two sentences what a lernapps app is and where it will live: at
      their own address, free and public, and once listed as a copy on lernapps.net. Say that the technical part
      (GitHub) comes at the end and that you do it.
- [x] Interview: ask the topics "Goal" and "Learners" of "Answers".
- [x] Load skill `lernapps-map-assignment` and read the learning map of the subject as it says. The creator brings
      the content themselves (material, a word list, the pages): note under "Notes" which competencies of the map it
      covers. Else write the skill's assignment, with its story; the creator's yes answers the topics Content and
      Amount. A subject without a map: skip this task and say so.
- [x] Load skill `lernapps-exercise-patterns` and read its reference for the subject. Note under "Notes" how learners
      will practise what the goal names.
- [x] Choose the archetype as skill `lernapps-app` says: read the README of each archetype in question, then tell the
      creator in plain words what the chosen one can and cannot do. Write the archetype and its reason under "Key
      decisions".
- [x] (skipped: init hat den Archetyp explainer schon gesetzt: Skills lernapps-explainer* liegen in .agents/skills, die Aufgaben des Archetyps stehen im Plan) Run `npx --no -- lernapps skills --archetype <name>` with the chosen archetype. It installs the archetype's
      skills and adds the archetype's tasks to this plan.
- [x] Load skill `lernapps-explainer-design`. An explainer has the look of the runtime: write "fixed by the
      archetype" under the topic "Look and feel" of "Answers".
- [x] Interview: ask every other topic of "Answers", in order. Leave out only a topic that an answer of the creator
      already covers, and note which answer. A topic nobody answered is asked once before you write an assumption
      with "(guess)".
- [x] Load skill `lernapps-content-research` and research as it says. Write under "Notes": the strand or subject, the
      competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" which competency goes on which page and which pages form a chapter, as "Map the content" of
      skill `lernapps-explainer-design` says. Per page, name the prerequisites the app does not practise.
- [x] Write under "Notes", one line per competency: how learners get there (they derive it, they do not only read it
      off), and which misconception the feedback catches.
- [x] Write under "Notes" the scope: what is in, what is out and why, the data range (for example "all main-group
      elements", never a silent "1–20"), the languages.
- [x] **Checkpoint:** research. Show in plain words: the strand or why none, the competencies by chapter, the didactic
      approach, the scope, every "(guess)", the sources and what is unchecked, the archetype and its reason. Stop and
      wait. Changes: change them, then ask again.
      Creator: Plan freigegeben, mit einer fachlichen Korrektur: nostrum ist mehrdeutig: (a) Gen. Pl. von nōs, partitiv (ūnus nostrum), (b) Form von noster. Bitte als Stolperstein mit beiden Möglichkeiten behandeln; welche gemeint ist, zeigt das Bezugswort (KNG) bzw. ein Zahlwort davor. Gleiches gilt für vestrum, ebenso nostrī. 1. ZeigerSetzen: ja, bauen. Klein halten (antippen → Prüfen → Pfeil + Regel), per Tastatur bedienbar (Wörter als Buttons, Pfeiltasten), Zustand per aria-live, 360 px. Nicht zusätzlich die Zeigerkarte derselben Seite die Lösung zeigen lassen. 2. Verben: ja, 3. Person als feste Wörter, keine Personalendungen erklären. Wo ego/tū/nōs/vōs im Nominativ stehen, die Form fest mitgeben (ego videō – ich sehe) oder nur als Ausruf/Antwort ohne Verb (Quis? – Ego!). Kein ego videt. Optional ein Satz mit Link auf den Konjugationsbaukasten. Rest bestätigt; Suchbegriffe ok (+ Latein Klasse 6). Nächster Halt: Musterseite (b).

### Answers

- Goal: „Ich weiß, dass Pronomen auf Personen und Dinge zeigen oder sie ersetzen, und kann sie bestimmen und ihrem Bezugswort zuordnen.“ (creator, Bauauftrag #530)
- Learners: „Latein ist die 2. Fremdsprache am Gymnasium; eine Stufe ist ein Drittel des Lehrgangs (5-6 = 1. und 2. Lernjahr). Reflexionssprache, keine Kommunikationssituationen.“ (creator)
- Model and focus: „Zeigerkarten: Jedes Pronomen ist ein Pfeil auf sein Bezugswort – is/ea/id zeigt zurück, hic nah, ille fern, das Reflexivum zurück aufs Subjekt, das Relativum über die Satzgrenze. Die Formen kommen aus dem Regal des Deklinationsbaukastens #529 – nimm dieselbe Bildsprache für Stamm/Endung auf, wo es passt.“ (creator)
- Hurdles: „Reflexiv vs. nicht-reflexiv ist der Kern: suus/sē beziehen sich aufs Subjekt, eius/eōrum auf jemand anderen („Marcus amīcum suum videt“ vs. „… amīcum eius“). Die deutsche Übersetzung „sein“ ist mehrdeutig – genau das zeigen.“ (creator)
- Content: Ich schreibe ihn aus Karte und Quellen; „Jedes Lemma mit Längen in Wiktionary prüfen und im Content-Guide auflisten.“ (creator) Kein eigenes Material.
- Amount: „Erste Version = nur Kapitel 1 (5-6). Zeigerkarten so anlegen, dass Kapitel 2/3 anbauen können. Höhere Stufen später als increment/<stufe>, erst nach meinem Go.“ (creator)
- Languages: Deutsch mit lateinischen Beispielen („Rest bestätigt“, creator).
- Look and feel: fixed by the archetype.
- Terms: Zeigerkarte, Pfeil, Bezugswort, Fürwort (Pronomen) (creator); Stamm, Endung, Regal aus #529 (creator: „dieselbe Bildsprache“).
- Finding the app: „Suchbegriffe ok (+ „Latein Klasse 6“)“ (creator) – Latein Pronomen, is ea id, suus eius, Reflexivpronomen, Latein Klasse 6.

## Plan

<!--
- Map the confirmed content onto the archetype. No new content questions: a gap in the content goes back to Explore.
- The creator confirms the plan in one read. After the yes you work on your own.
-->

### Tasks

- [x] Map the content as "Map the content" of skill `lernapps-explainer-design` says, and write the result under
      "Content method".
- [x] Choose a pattern per competency as skill `lernapps-exercise-patterns` says, and add it to "Content method".
- [x] Add to "Content method" one line per page, as "Engagement" of skill `lernapps-explainer-design` says: the
      opening task, the change of activity, the reward, the story.
- [x] Add the tasks of Code, each one a piece of work that ends in a commit. First the pattern: one complete page or
      screen, `npx --no -- lernapps plan add --at pattern "<task>"`. Then the others, one call each:
      `npx --no -- lernapps plan add --at pages "<task>"`. Each task says what it builds and what it shows.
- [x] Draw a sketch of each screen, component or interactive exercise: a static SVG or image, or the steps with what
      learners see after each. Keep the files in `.vibe/sketches/`.
- [x] Show the creator, short: goal, competencies by chapter, the Code tasks, the sketches, and the content method in
      plain words (what learners see and do, what the app cannot do). At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Plan freigegeben, mit Korrektur nostrum mehrdeutig (Gen. Pl. von nōs oder Form von noster), ebenso vestrum, nostrī. ZeigerSetzen: ja, bauen, klein halten. Verben: ja, 3. Person als feste Wörter; Nominativ ego/tū nur mit fester Form (ego videō) oder als Ausruf. Rest bestätigt. Nächster Halt: Musterseite (b).

### Content method

**Aufbau.** Ein Kapitel `ich-du-er`, fünf Seiten (Wiederholung + 4 Kompetenzen, Reihenfolge wie unter Notes). Abschnitts-ids auf jeder Seite gleich: `einstieg`, `erklaerung`, `merke` (wo nötig), `woerter`, `uebung`, `rueckblick`. Titel sagen, was der Abschnitt auf der Seite tut.

**Zeigerkarte (Vue `Zeigerkarte`, kein Übungsbaustein).** Eine Karte mit ein oder zwei lateinischen Sätzen als Wortkästchen; das Pronomen ist farbig umrandet (Stamm voll, Endung gestrichelt wie im Regal), ein gebogener Pfeil führt zu seinem Bezugswort. Steht das Bezugswort nicht im Satz (ego, tū), zeigt der Pfeil auf ein Namensschild über der Karte („schreibt: Julia“). Darunter der deutsche Satz mit demselben Pfeil und ein Satz in Worten („eam zeigt zurück auf amīcam: weiblich, Singular“). Knopf „Anderes Pronomen ▶“ (oder „Wer schreibt? ▶“) schaltet zwischen Varianten desselben Satzes: Lernhandlung auf Seite 1: der Schreiber wechselt, ego zeigt auf eine andere Person; Seite 2: eum/eam/id wechseln mit dem Bezugswort (Geschlecht und Zahl kommen vom Bezugswort); Seite 3: meus/mea wechseln mit dem Nomen, der Besitzer-Pfeil bleibt; Seite 4: suum ↔ eius, der Pfeil springt vom Subjekt auf eine andere Person, der deutsche Pfeil bleibt mehrdeutig (gestrichelt auf beide). Daten: Sätze und Varianten stehen im Block der Seite (Props), keine Datei. Tastatur: Knopf mit Text, Zustand per `aria-live`; der Pfeil ist zusätzlich als Satz da (nicht nur Bild). 360 px: Wörter brechen um, der Pfeil wird neu berechnet; passt er nicht, steht er als Satz. `nojs`: Satz, Pronomen, Bezugswort, deutsche Übersetzung als Text. Er zeigt nur Erklärsätze, nie einen Übungssatz. Später: Variante „nah/fern“ (hic/ille) und Pfeil über die Satzgrenze (qui) – nur als Ausblick im Content-Guide.

**Übungsbaustein `ZeigerSetzen` (Vue, emittiert `answer`).** Ein Satz (oder zwei) als Wortkästchen, ein Pronomen markiert; Lernende tippen (oder wählen mit Tab/Enter) das Wort, auf das es zeigt; für ego/tū steht ein Namensschild als wählbares Kästchen dabei. „Prüfen“ zeigt den Pfeil. `reason` nennt die Regel am Merkmal des falsch gewählten Worts: anderes Geschlecht oder andere Zahl („eam ist weiblich Singular, servum ist männlich“), Subjekt statt anderer Person bei eius, andere Person statt Subjekt bei suus/sē. Aufgaben stehen als Liste im Block (je Satz, Pronomen-Index, richtiges Wort, typische falsche Wörter mit Meldung); `generate` wählt nach Seed. Prüft: nur das gewählte Wort. Kann nicht: Übersetzungen prüfen, freie Sätze. Rückfall, falls der Creator ihn nicht will: `single-choice` „Worauf zeigt …?“ mit den Wörtern des Satzes als Optionen.

**Bilder.** Je Seite eine Wachstafel als SVG im Einstieg (selbst gezeichnet, Schrift ≥ 24 bei 640 px, Namen 30, unten ≥ 50 px frei): Seite 1 Julias Brief, Seite 2 Marcus’ Nachricht über den Hund, Seite 3 Julias Antwort, Seite 4 die Nachricht mit „sein“. Sie zeigen nur den Einstiegstext, keine Lösung. Im Rückblick der Seite 4 eine Übersicht „Deine Zeigerkarten nach Kapitel 1“ (SVG: ego/tū → Sprecher/Angesprochener, is → zurück, meus → Besitzer + KNG, suus/sē → Subjekt, eius → ein anderer), jede Pfeilart in der Legende.

**Muster (aus lernapps-exercise-patterns, Fremdsprachen).**
- Formentabelle: `language-task` `table`, `form: { accents: ok }`, Spalten [Fall, Form], Singular und Plural getrennt; bei is/meus Zelle „m. · f. · n.“ nur dort, wo nicht abgefragt; abgefragt wird je Tabelle ein Geschlecht (z. B. „ea · weiblich · Singular“).
- Form wählen: `language-task` `choice` mit `distractors` („Mārcus amīcam videt. [Eam] salūtat.“, distractors Eum, Id).
- Form bilden / übersetzen: `write` mit `cue` („mit dir“ → tēcum; „noster · amīca · Akk. Sg.“ → nostram), `mistakes` wie Lernende schreiben (cum tē, nostrām, nosteram).
- Alle Möglichkeiten: `multiple-choice` (nōbīs, eī, meī, sē), jede Option mit `info`, das die Regel nennt.
- Zuordnen: `matching` (Form ↔ deutsch, Pronomen ↔ Bezugswort), rechts ≤ 35 Zeichen.
- Wahr/falsch mit `hint` (Geschlecht vom Bezugswort, nicht vom Deutschen; suus richtet sich nach dem Besitz).
- Bezugswort finden: `ZeigerSetzen` (oder `single-choice`).
- Übersetzung wählen: `single-choice` („Iūlia amīcam eius videt“ → „Julia sieht seine/ihre Freundin (die eines anderen)“).
- Keine `open-task`, kein `generated`, kein `scope`.

**Pro Seite (Einstieg · Wechsel · Belohnung · Geschichte; Übungen leicht → schwer).**
0. `das-brauchst-du` (recap): „Kannst du das schon?“ Fall/Zahl/Geschlecht, Stamm + Endung, Endungen a- und o-Fach kurz, bonus/bona/bonum (KNG); Link zum Deklinationsbaukasten. 1 Übung (`single-choice`: Welche Form passt zu amīca – bona/bonus/bonum?). Geschichte: Marcus findet eine Wachstafel von Julia.
1. `personalpronomen`: Einstieg Wachstafel Julias auf Deutsch: „Ich vermisse dich!“ – Wer ist „ich“, wer „du“? (Antwort: Julia und Marcus – Grund: Zeiger zeigen auf den Schreiber). Erklärung Zeigerkarte (Schreiber wechselt), Tabellen ego/tū (Sg.) und nōs/vōs (Pl.), mēcum. Merke: zwei Genitive, nostrī (memoria nostrī „die Erinnerung an uns“) und nostrum (ūnus nostrum „einer von uns“), ebenso vestrī/vestrum; Ablativ mē, tē, nōbīs. Wörter: videt, amat, vocat, exspectat, cum, et, Mārcus, Iūlia. Übungen: matching Form ↔ deutsch; table nōs/vōs; choice Lücke (Mārcus [tē] exspectat); multiple-choice nōbīs/mē alle Möglichkeiten; write „mit mir/mit euch“ → mēcum/vōbīscum; ZeigerSetzen (wer ist ego?). Belohnung: „Du kannst Julias Brief lesen.“ Weiter: Der Hund ist weg – wer ist „er“?
2. `is-ea-id`: Einstieg deutscher Satz „Marcus sucht den Hund. Er ruft ihn.“ – Auf wen zeigt „ihn“? Erklärung Zeigerkarte (eum/eam/id wechseln mit dem Bezugswort), Regel Geschlecht+Zahl vom Bezugswort, Fall aus dem eigenen Satz; Tabellen Sg./Pl.; is mit Nomen = „dieser“. Merke: nach dem lateinischen Geschlecht wählen, deutsch frei übersetzen (via f. … eam → „ihn“, der Weg); eī doppelt. Wörter: catulus, via, templum, forum, vīlla, servus, quaerit, intrat. Übungen: ZeigerSetzen; choice Lücken (Eum/Eam/Id); matching Form ↔ Bestimmung; true-false „id übersetzt man immer mit es“ (hint templum); multiple-choice eī alle Möglichkeiten; write übersetzen „ea puella“ → „dieses Mädchen“ / „eius“ → „sein/ihr“ (single-choice). Belohnung: „Du findest jedes er, sie, es.“ Weiter: Wem gehört der Hund?
3. `possessivpronomen`: Einstieg Julias Antwort „Mein Hund? Nein, das ist dein Hund!“ – meus oder mea für „mein Hund (catulus m.)“? Erklärung Zeigerkarte mit zwei Pfeilen (Besitzer, KNG), Tabellen meus Sg./Pl. (m. · f. · n.), noster wie pulcher, Vok. mī. Wörter: amīca, liber, epistula, tabula, fīlia, equus. Übungen: matching Besitzer ↔ Possessiv; choice KNG-Lücken; table tuus (f.); write cue (noster · amīca · Akk. Sg.); multiple-choice nostrum und meī alle Möglichkeiten (Gen. von nōs/ego oder Form von noster/meus); true-false „Julia sagt amīcus mea“. Belohnung: „Du weißt, wem was gehört.“ Weiter: „sein“ – aber wessen?
4. `reflexivpronomen`: Einstieg zwei deutsche Sätze „Quintus ist bei Marcus. Marcus füttert seinen Hund.“ – Wessen Hund? (nicht sicher: beides möglich). Erklärung Zeigerkarte suum ↔ eius; sē/sibi = sich; sēcum; Tabelle suī/sibi/sē; eius/eōrum/eārum bleiben unverändert. Merke: suus → Subjekt, eius → ein anderer; suus richtet sich nach dem Besitz. Wörter: Quīntus, Cornēlia, līberī, equus, cēna, nōn, dat, laudat, dēfendit. Übungen: single-choice Übersetzung; ZeigerSetzen (suam/eius); choice Lücke nach Bedeutung (Julia sieht ihre eigene Freundin → suam); matching Satz ↔ Bedeutung; write sēcum/sē; true-false „suus richtet sich nach dem Besitzer“. Rückblick des Kapitels: Bild „Deine Zeigerkarten nach Kapitel 1“, Ausblick auf hic/ille (Kap. 2).

**Wortschatz.** Erklärwörter je Seite ≠ Übungswörter derselben Seite; jedes Wort vorher im Wortblock mit Bedeutung (Nomen mit Genitiv und Genus wie #529, Verben als 3. Person Sg. mit Bedeutung „er/sie sieht“). Gleiche Bedeutung wie in #529, wo das Wort dort vorkommt.

**Später ein Kapitel anfügen.** Neuer Ordner `src/<kapitel>/`, neue Seiten nach demselben Aufbau; die Zeigerkarte bekommt neue Pfeilarten (nah/fern, über die Satzgrenze) als Prop-Werte; ZeigerSetzen braucht nichts Neues.

**Was die App nicht kann.** Kein Hören/Sprechen; Schreibaufgaben prüfen nur Listen richtiger Antworten; die Zeigerkarte prüft nichts; ZeigerSetzen prüft nur das angetippte Wort, keine Übersetzung.

## Code

<!--
- Build the app, locally on `work`, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
- What you cannot decide: choose, write it under "Key decisions" with "(guess)", go on.
- The creator asks for a change: say your reading in one sentence first, then change every place it holds for
  (`feedback-applied-everywhere`).
-->

### Tasks

- [x] Load skill `lernapps-cli`. Create the app as its section "Create" says:
      `npx --no -- lernapps create --archetype explainer`.
- [x] Fill the content guide `.agents/skills/app-content/SKILL.md` from "Notes" and "Content method": every heading,
      no "FILL IN" left. Commit it before any content.
- [x] Load skill `lernapps-explainer`.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool:
      `.agents/skills/lernapps-explainer/references/blocks.md` and
      `.agents/skills/lernapps-explainer/references/exercises.md`. A foreign language: also
      `references/language-tasks.md` in the same folder. A component in the plan: also `references/components.md`.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Musterseite is-ea-id: Zeigerkarte und ZeigerSetzen (Vue, Logik, Tests), Wachstafel-SVG, Seite mit Einstieg, Erklärung, Merke, Wortblock, mind. 5 Übungen; zeigt das ganze Muster einer Seite
<!-- tasks: pattern (1 added): the one page or screen that is the pattern for the others -->
- [x] **Checkpoint:** the pattern page. Load skill `lernapps-learner-check` and do its learner check on the page. Fix
      what it finds. Then show the creator the page and ask whether the others may follow it. Stop and wait. A
      change: change the pattern first.
      Creator: Musterseite is/ea/id: Ja, freigegeben – mit einer Korrektur, dann die übrigen Seiten nach diesem Muster. Fehler in is-zeiger: „Mārcus viās et templa videt. Ea intrat.“ geht nicht; ersetzen durch „… Ea laudat.“ → templa. Bitte alle Sätze der App einmal auf Subjekt–Prädikat-Kongruenz prüfen und das als Prüfpunkt in den Brief des Fachprüfers aufnehmen. Nächster Halt: Veröffentlichen (c).
- [x] Wiederholungsseite das-brauchst-du (recap der vier #529-Bausteine, Link auf den Deklinationsbaukasten); zeigt den Einstieg ins Kapitel
- [x] Seite personalpronomen (ego, tū, nōs, vōs, mēcum …); zeigt Zeigerkarte mit wechselndem Schreiber
- [x] Seite possessivpronomen (meus … vester, Vok. mī, Stolperstein nostrum/nostrī); zeigt Zeigerkarte mit zwei Pfeilen
- [x] Seite reflexivpronomen (sē, sibi, sēcum, suus vs. eius/eōrum) und Rückblick-SVG Deine Zeigerkarten; zeigt suum ↔ eius
<!-- tasks: pages (4 added): the other pages or screens, after the pattern -->
- [x] Update the content guide so that it describes the app as built (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every screen and state, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.
      Compare each with its sketch.
- [x] Do the whole-app check of skill `lernapps-learner-check`. Fix what it finds and write under "Notes" what you
      fixed.

## Commit

<!--
- Put the app on GitHub, publish it with the creator's yes, then list it. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
- The creator asked to stop before publishing (a trial): stop here and say so.
-->

### Tasks

- [x] Load skill `lernapps-explainer-self-assessment`. Add the self-assessment as it says, or write under "Key
      decisions" why the app has none. Commit.
- [x] Load skill `lernapps-github`. Set up the repository and Pages as it says. Ask for the repository's name and
      every click only the creator can make, in one message.
- [x] Push `work`, open the preview pull request and see its checks to green, as skill `lernapps-github` says.
- [x] **Checkpoint:** publish. Show what the app does and the preview link from the comment "Vorschau der App". Ask
      whether it may go online. Stop and wait for the yes.
      Creator: Danke – PR, CI (app ✓, preview ✓ auf 3ccb9db), Vorschau (200), Speicher-ID latein-pronomen selbst geprüft. Entry, Rules learned und neue Tooling-Funde übernehme ich. Der Merge liegt jetzt beim Menschen. — Danach: PR #1 ist gemerged (Squash, main = 927ecb9; Deploy läuft).
- [x] (skipped: Der Mensch hat PR #1 selbst als Squash nach main gemergt (927ecb9); laut Bauauftrag merge ich nicht selbst) Load skill `lernapps-commit`. Publish as skill `lernapps-github` says: `work` into `main` as one squash commit,
      the run of `Pages` watched to its end.
- [x] Open the address the job `deploy` printed and confirm that the app shows. Never use a derived address.
- [x] Load skill `lernapps-listing`. Write the entry under "Entry draft" as it says, with the creator's answer to
      "Finding the app".
- [x] Fill the retrospective.
- [x] Commit this plan on `main` and push it: the listing check and the review read it there.
- [x] **Checkpoint:** list. Open the listing pull request as skill `lernapps-listing` says, without asking first: the
      pull request is the review. See it to "bestanden", then show the creator the pull request and its result.
      Creator: Den Katalogeintrag stelle ich. (Creator; Listing-PR in lernapps/apps macht der Creator)
- [x] If the plan changed since its last push, commit it on `main` and push again.

### Entry draft

<!-- YAML valid against the entry schema the listing skill names. Only known values, never invented. -->

```yaml
# yaml-language-server: $schema=https://lernapps.net/apps/schemas/entry.v1.schema.json
title: "Zeigerkarten: lateinische Pronomen"
subject: latein
strand: latein/formenlehre
grades: [6, 7, 8]
summary: >-
  Jedes Pronomen ist ein Pfeil auf sein Bezugswort. Mit Zeigerkarten bestimmst du ego, tū, nōs, vōs, is, ea, id,
  meus, noster, suus und sē, findest, worauf sie zeigen, und unterscheidest „sein eigenes“ (suus) von „das eines anderen“ (eius).
  Für Latein als zweite Fremdsprache, erstes und zweites Lernjahr.
url: https://rdmueller.github.io/latein-pronomen/
creator: { name: "Ralf D. Müller", url: "https://github.com/rdmueller" }
keywords: [Latein Pronomen, is ea id, suus eius, Reflexivpronomen, Personalpronomen, Possessivpronomen, Latein Klasse 6]
source: https://github.com/rdmueller/latein-pronomen
fitness: { account: false, install: false, storage: device, thirdParty: none, checked: false }
```

## Retrospective

<!-- At the end of Commit, before the listing pull request. Facts, short, no names. Read by review and evals. -->

### Phases reached

commit; Checkpoints research+Plan (zusammen, mit Korrektur nostrum), Musterseite (mit Korrektur „Ea intrat“), Veröffentlichen bestanden; PR #1 vom Menschen gemergt (927ecb9), Pages-Lauf grün, App live unter https://rdmueller.github.io/latein-pronomen/ (alle Seiten und Selbsteinschätzung bei 360 px geprüft). Listing macht der Creator.

### Creator turns after the plan

3: (1) Musterseite freigegeben mit Korrektur „Ea intrat“ → „Ea laudat“ und Kongruenzprüfung; (2) Veröffentlichen-Checkpoint angenommen, Merge beim Menschen; (3) Merge gemeldet, Deploy/Retro/Plan-PR beauftragt.

### Where I had to guess

- Sprache nur Deutsch (guess, später bestätigt).
- Geschichte Marcus/Julia mit Wachstafeln, Hund catulus (guess, bestätigt); Quintus und Cornelia als Nebenfiguren selbst ergänzt.
- Tabellen 2 Spalten mit „m. · f. · n.“ in einer Zelle (guess).
- ego/mihi/tibi/sibi ohne Länge am Ende (guess, bestätigt).
- Kein `scope` (guess). Selbsteinschätzung: je Seite ZeigerSetzen + „alle Möglichkeiten“ + Wahl-Aufgabe (guess).
- Planaufgabe `lernapps skills --archetype` übersprungen: init hatte den Archetyp schon gesetzt.
- Signatur von `unanswered` nicht dokumentiert: aus der Build-Meldung abgeleitet (`unanswered(props, lang)`).
- Kein Grundwortschatz Latein (404): Wörter aus dem Wortschatz von #529, jedes in Wiktionary geprüft.
- Stop-Hook verlangte Pushes vor Commit; Planregel „push nothing before Commit“ befolgt.
- Veröffentlichen und Listing nicht selbst: laut Bauauftrag merged der Mensch, den Katalogeintrag stellt der Creator; Plan-Commit als PR von `increment/retro-v1` statt direkt auf `main`.
