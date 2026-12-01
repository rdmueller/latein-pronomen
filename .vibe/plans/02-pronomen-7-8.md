---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks. Never change a key or a value by hand.
# Archetype, as in the app's first plan. Allowed values: explainer, interactive, quiz.
archetype: explainer
# Current phase. Allowed values: explore, plan, code, commit.
phase: commit
# prePushFailures: failed pre-push runs of this increment, written by the hook.
prePushFailures: 0
# failedChecks: failed rules and runs, written by lernapps check and the hooks.
failedChecks: { checks-pass: 1 }
---

# Increment: pronomen-7-8

<!--
For you, the assistant. One increment of a published app: new competencies, chapters, pages, rounds, questions, or a
correction. The process is in AGENTS.md; this plan holds the method.
- `npx --no -- lernapps plan next` prints the task to do now, `plan done` ticks it and prints the next one.
- You write only below Goal, Key decisions, Notes, Answers, Content method and Retrospective, in the creator's
  language. Delete the comment of a section once the section is filled.
- The first version's decisions stand: archetype, content method, content guide. Never change an earlier plan.
- Work on the branch `increment/<NN>-<short name>`. Until Commit everything is local: push nothing.
-->

*Started 2026-12-01. Explore, Plan, Code, Commit.*

## Goal

Lernende im 3. und 4. Lernjahr Latein (meist Klasse 8 und 9) bestimmen hic, iste, ille, ipse und idem sowie qui, quis, aliquis, quīdam und quisque. Sie sagen mit der Zeigerkarte, worauf das Pronomen zeigt: nah, beim Angesprochenen, fern; auf dasselbe; über die Satzgrenze aufs Bezugswort; auf das Gesuchte; auf jemand Unbestimmten.

## Key decisions

- Inkrement 7-8 auf Branch `increment/7-8` (creator), nicht `increment/<NN>-<name>`, wie die Planvorlage sagt.
- Zwei neue Kapitel nach der Karte (creator): 2 `dieser-jener` „Dieser, jener, selbst, derselbe“ (demonstrativpronomen, ipse-und-idem), 3 `welcher-wer` „Welcher, wer, irgendwer“ (relativpronomen, interrogativpronomen, indefinitpronomen). Eine Seite je Kompetenz.
- iste kommt vor, weil die Kompetenz der Karte es nennt („hic, ille und iste“) (guess).
- Zeigerkarte wächst um ein optionales Feld `naehe` (ich · du · fern): ein Streifen mit drei Zonen zeigt, wo das Gemeinte steht. Gebraucht für hic/iste/ille; Kapitel 1 bleibt unverändert (guess).
- ZeigerSetzen bleibt, wie es ist. Neu sind nur Sätze über die Satzgrenze (Relativum) und Frage → Antwort (Interrogativum). Das Bauteil kann beides schon (guess).
- Keine neue Wiederholungsseite: Kapitel 2 braucht is-ea-id, Kapitel 3 braucht kasus-numerus-genus (beide in Kapitel 1). Jede erste Seite eines Kapitels erklärt kurz, was sie braucht (Regel „ohne Wiederholungsseite verständlich“) (guess).
- Geschichte für Kl. 8/9 als Nachrichten auf Wachstafeln, dieselben Figuren (Marcus, Julia, Quintus, Cornelia, erfunden). Kapitel 2: Marcus führt Julia durch Rom (hoc templum – illud forum). Kapitel 3: Rätsel „Wer hat Julias Wachstafel genommen?“ (quis? – der, der …) (guess).
- īdem (m.) mit langem ī, idem (n.) kurz, wie Wiktionary; illīus, ipsīus, istīus mit langem ī (Schulbuchschreibung; Wiktionary: schwankend) (guess).
- quīdam: adjektivisch quoddam, substantivisch quiddam (Wiktionary); aliquis/aliquid substantivisch, aliquī/aliqua/aliquod adjektivisch – nur so weit, wie die Seite es braucht (guess).
- Indefinita nach sī, nisi, nē, num: draußen, die Karte verlangt es nicht (creator: „nur, wenn die Karte es verlangt“).
- Relativsatz als Satzbau nur verlinkt: https://lernapps.net/apps/map/latein/c/relativsatz/ (#532) (creator).
- Katalog: `grades: [6, 7, 8, 9]`, summary um Kapitel 2 und 3 ergänzt (creator).
- Kein `scope` (wie Version 1).
- Verben in allen Personen, wo der Satz es verlangt (Formen aus #531 Kap. 1–4); die Regel „nur 3. Person“ aus Version 1 gilt hier nicht (creator).
- Geschichte bestätigt: dieselben Figuren, Rundgang (Kap. 2), Rätsel um die Wachstafel (Kap. 3); Ton für Kl. 8/9: kurze, pfiffige Nachrichten, nicht kindlich. Ortsangaben lieber allgemein („der Tempel dort drüben“) als falsch; echte Inschriften/Zitate nur mit Quelle (creator).
- aliquī (adjektivisch) nur, wenn eine Übung es braucht; sonst aliquis/aliquid (guess).

## Notes

### Neue Kompetenzen nach Kapitel (Strang `latein/formenlehre`, latein.json geöffnet 2026-12-01)

- Kapitel 2 `dieser-jener` „Dieser, jener, selbst, derselbe“ (7-8):
  1. `demonstrativpronomen` (7-8, Schritt 1, braucht is-ea-id): „Ich kann die Demonstrativpronomen hic, ille und iste erkennen und ihre Bedeutung unterscheiden.“
  2. `ipse-und-idem` (7-8, Schritt 1, braucht is-ea-id): „Ich kann die Pronomen ipse (selbst) und idem (derselbe) erkennen und übersetzen.“
- Kapitel 3 `welcher-wer` „Welcher, wer, irgendwer“ (7-8):
  1. `relativpronomen` (Schritt 1, braucht kasus-numerus-genus): „Ich kann das Relativpronomen qui, quae, quod in allen Formen erkennen.“
  2. `interrogativpronomen` (Schritt 2, braucht relativpronomen): „Ich kann die Fragepronomen quis, quid und qui, quae, quod erkennen und übersetzen.“
  3. `indefinitpronomen` (Schritt 3, braucht interrogativpronomen): „Ich kann die Indefinitpronomen aliquis, quidam und quisque erkennen und übersetzen.“
- Alle fünf sind Lücken (practisedBy leer). Voraussetzungen alle in der App (Kapitel 1).

### Wie Lernende hinkommen und welche Fehlvorstellung das Feedback fängt

- `demonstrativpronomen`: Die Zeigerkarte zeigt zusätzlich die Nähe: hic – hier bei mir (dieser hier), iste – da bei dir (dieser da, oft abwertend), ille – dort, weit weg (jener; auch „der berühmte“). Sie leiten die Formen von ille/iste aus is, ea, id ab: Gen. Sg. -īus (illīus wie eius), Dat. Sg. -ī (illī wie eī), sonst a-/o-Endungen. hic ist anders: huius, huic (nicht „-īus/-ī“), hunc, hanc, hōc, hāc (creator). Bedeutungsfarben je höchstens ein Satz, nur am Beispiel: iste oft abwertend („dieser da!“), ille „jener berühmte“ (creator). Stolpersteine (mit allen Möglichkeiten, nie „heißt nicht X, sondern Y“): haec (Nom. Sg. f. oder Nom./Akk. Pl. n.), illī (Dat. Sg. oder Nom. Pl. m.), illa/illā, hoc/hōc, illud (Nom./Akk. Sg. n.) neben illum. Fehlvorstellung: ille heißt „er“ (kann es, aber meist „jener“); hic…ille im Text: hic = das Nähere/Letztgenannte.
- `ipse-und-idem`: ipse betont (Mārcus ipse – Marcus selbst) und steht beim Wort, das es betont; idem = is + -dem (eadem, eundem, eōrundem: m vor d wird n) zeigt zurück auf dasselbe. Fehlvorstellungen: ipse mit sē verwechseln (Mārcus sē laudat „lobt sich“ vs. Mārcus ipse laudat „Marcus selbst lobt“); eundem für eum halten (übersehenes -dem); idem (n.) und īdem (m.) verwechseln; ipsum = Neutrum nur.
- `relativpronomen`: Der Pfeil springt über die Satzgrenze zurück aufs Bezugswort. Wie bei is: Geschlecht und Zahl vom Bezugswort, den Fall aus dem eigenen (Relativ-)Satz. Formen: quī, quae, quod; cuius; cui; quem, quam, quod; quō, quā, quō; Pl. quī, quae, quae; quōrum, quārum, quōrum; quibus; quōs, quās, quae. Stolpersteine: quae (Nom. Sg. f.; Nom. Pl. f.; Nom./Akk. Pl. n.), quī (Nom. Sg./Pl. m.), quibus (Dat./Abl. Pl.), quod (Nom./Akk. Sg. n.). Fehlvorstellung: der Fall des Relativpronomens richte sich nach dem Bezugswort. Den Relativsatz als Satzbau nur verlinken. Hinweis: quod kommt in #532 auch als „weil“ vor; hier entscheidet der Satz, ob es ein Bezugswort im Neutrum Singular gibt (creator).
- `interrogativpronomen`: Die Zeigerkarte zeigt Frage und Antwort: quis/quid zeigt auf das Gesuchte (Schild: die Antwort). quis? quid? stehen allein (wer? was?), quī, quae, quod beim Nomen (welcher?, quī puer? – welcher Junge?). Formen sonst wie beim Relativum (cuius, cui, quem …). Fehlvorstellung: quis für ein Relativpronomen halten; quid mit quod verwechseln.
- `indefinitpronomen`: Baukasten aus quis + Vorsilbe/Nachsilbe: ali|quis (irgendwer), quī|dam (ein gewisser: bekannt, aber nicht genannt), quis|que (jeder). Der quis-Teil wird gebeugt, -dam/-que bleiben (Stamm/Endung-Bild). Zeigerkarte: Schild „irgendwer, unbekannt“, „ein bestimmter, Name nicht genannt“, „jeder einzelne“. Fehlvorstellung: quīdam = „irgendeiner“ (es meint einen bestimmten); quisque = „wer auch immer“; Formen im Inneren (quendam, quōrundam/quārundam: m vor d → n, cuiusdam). aliquis: Neutrum Pl. aliqua (nicht *aliquae*), ebenso f. Sg. von aliquī. quisque: quidque (substantivisch) / quodque (adjektivisch); echtes Beispiel suum cuique (creator).

### Umfang

- Drin: hic, iste, ille (alle Formen), ipse, īdem/eadem/idem (alle Formen), quī/quae/quod (alle Formen), quis/quid und quī/quae/quod als Fragewort, aliquis/aliquid, quīdam/quaedam/quoddam (quiddam), quisque/quidque – je die Formen, die die Seite braucht, Tabellen vollständig im Singular und Plural.
- Draußen: Relativsatz und relativischer Satzanschluss als Satzbau (#532, nur Link), Fragesätze als Satzbau, Indefinita nach sī/nisi/nē/num, quisquam/ūllus/nēmō, uter/uterque, AcI (#534). Kapitel 1 bleibt unverändert.
- Wörter: Nomen aller Deklinationen aus #529 (auch u-, e-Deklination, i-Stämme), je mit Bedeutung im Wortblock; Verben in allen Personen aus #531 Kap. 1–4, wo der Satz es verlangt; Relativsätze im Indikativ.

### Prüfungen in Code (was behoben wurde)

- Musterseite, Fachprüfung: ille im Satz gegen die Regel; Besonderheiten ill|e, ill|ud ergänzt; „ähnlich wie eius“; H|oc nicht zerlegt; Aussprache; Störer-Meldungen.
- Musterseite, Lernenden-Check: ZeigerSetzen markierte „magnum.“ statt „illud“ (Index, per Skript alle Paare der App geprüft); hic/ille-Aufgaben mit gleichem Geschlecht; Zonen als Leiste; Fall beim Nomen; Einstieg.
- Musterseite, Creator: Sinn gegen Regel („Haec pulchra, illa longa“ umgedreht); dem-naehe sagt, wer spricht.
- Kapitel 2/3, Fachprüfung: Meldung am falschen Wort (rel); falsche Regel „Bezugswort direkt davor“; qua|e zerlegt; Frage ohne Antwort (frag) entfernt; Zuordnen übers Verb lösbar; quīdam aus quī gebaut; eundem/eandem natürlicher; ipse-Zuordnen per Buchstaben lösbar → Bestimmung; urbem quandam statt epistulam quandam; īdem/īsdem als Formen; Wörter ergänzt.
- Kapitel 2/3, Lernenden-Check: Geschichte (Julia war beim Rundgang dabei → fragt nach Quintus; Rätsel ohne Widerspruch, der Junge hatte seine eigene Tafel); idem zeigte auf ein Maskulinum; Relativsatz mit Störwort direkt davor; Nebenformen eumdem/quemdam als Hinweis statt still richtig; Ton („ausgedacht“ nur einmal).
- Bewusst gelassen: Lösungs-Pfeil bleibt nach „Lösung“ auf dem gewählten Wort (Laufzeit zeigt die Lösung als Text); Tabellen melden nur „nicht richtig“ je Zeile (Laufzeit); Figuren 12/11 Jahre alt (aus Kapitel 1).
- „suum cuique“ nicht verwendet: deutsch „Jedem das Seine“ stand am Tor des KZ Buchenwald (guess).

### Geänderter Katalogeintrag (den Listing-PR stellt der Creator)

Creator zum Checkpoint „list“: „Eintrag im Fork aktualisiert, Listing-Prüfung bestanden; Listing-PR öffnet der Mensch.“ (Katalog-commit 3e092c9)

```yaml
grades: [6, 7, 8, 9]
summary: >-
  Jedes Pronomen ist ein Pfeil auf sein Bezugswort. Mit Zeigerkarten bestimmst du ego, tū, nōs, vōs, is, ea, id,
  meus, noster, suus und sē, unterscheidest „sein eigenes“ (suus) von „das eines anderen“ (eius), zeigst mit hic,
  iste und ille auf Nahes und Fernes, mit ipse und idem auf „selbst“ und „derselbe“, findest das Bezugswort von quī,
  quae, quod, fragst mit quis und quī nach dem Gesuchten und unterscheidest aliquis, quīdam und quisque. Für Latein
  als zweite Fremdsprache, erstes bis viertes Lernjahr.
```

### Quellen

- Lernlandkarte latein.json (geöffnet 2026-12-01), map/latein.yaml (relativsatz für den Link).
- Wiktionary (en), Formentabellen geöffnet 2026-12-01: hic, ille (illī̆us), iste, ipse (ipsī̆us), idem (īdem, eiusdem, eundem, eōrundem, iīsdem/eīsdem), quī, quis, aliquis, aliquī, quīdam (quoddam/quiddam, quendam), quisque. Die Wörter der Übungen prüfe ich in Code.
- Content-Guide und Plan 01 (Bildsprache, Muster, Regeln).

## Explore

<!--
- All content questions belong here; Plan maps the answers onto the app. Ask; write no code.
- Skip what earlier answers or the app already tell. At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Read the README of the archetype's template (its path is in skill `lernapps-app`): what the app can do now.
      Tell the creator what is new, if it matters for this increment.
- [x] npx --no -- lernapps update (Tooling 0.21.x, app-templates 0.36.0), eigener Commit mit grünem lernapps check
- [x] Load the content guide `.agents/skills/app-content/SKILL.md` and read the earlier plans in `.vibe/plans/`: what
      the app teaches, how its content is made, what is open.
- [x] Interview, one topic per question, the creator's words under "Answers": which competencies, chapters or rounds,
      for which school years; hurdles and examples; the amount; any change of look and feel or of terms. No answer:
      ask once more, then write your assumption with "(guess)".
- [x] Load skill `lernapps-content-research`. Research what the content guide does not cover. Write under "Notes":
      the new competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" the didactic approach per competency and the scope (in, out, data range).
- [x] (skipped: Die Zeigerkarte bekommt nur ein Feld dazu, Muster und Seitenaufbau stehen im Content-Guide) The increment needs a kind of content the guide does not cover (a new page structure, screen, component or kind
      of exercise): load skills `lernapps-explainer-design` and `lernapps-exercise-patterns`. Else skip this task.
- [x] **Checkpoint:** research. Show in plain words: the new competencies by chapter, the didactic approach, the
      scope, every "(guess)", the sources and what is unchecked. Stop and wait. Changes: change them, then ask again.
      Creator: Go für Recherche und Plan, mit Ergänzungen: hic ist anders (huius, huic; -īus/-ī gilt für ille, iste, ipse); Bedeutungsfarben iste/ille je höchstens ein Satz; eadem/eādem als Stolperstein; quod-Hinweis (#532 „weil“); aliquis Neutrum Pl. aliqua, quōrundam, quisque mit quidque/quodque, suum cuique; Verben in allen Personen aus #531 erlaubt. Geschichte: ja, dieselben Figuren, Rundgang und Rätsel, Ton für Kl. 8/9 pfiffig, Ortsangaben lieber allgemein, Inschriften nur mit Quelle. Weiter mit der Musterseite demonstrativpronomen.

### Answers

- Competencies and chapters: „Kapitel 2 `dieser-jener` „Dieser, jener, selbst, derselbe“: `demonstrativpronomen`, `ipse-und-idem`; Kapitel 3 `welcher-wer` „Welcher, wer, irgendwer“: `relativpronomen`, `interrogativpronomen`, `indefinitpronomen`. So wie in deinem Content-Guide geplant.“ (creator)
- School years: „die Entry-Änderung: `grades: [6, 7, 8, 9]`“; Prüfer „Lernende Kl. 8/9“ (creator).
- Hurdles: „Genitiv auf -īus und Dativ auf -ī ehrlich als Besonderheit zeigen“; „ipse „selbst“ gegen idem „derselbe“ …, dabei die Verwechslung mit is klar machen“; „Kongruenz in Genus und Numerus mit dem Bezugswort, der Kasus kommt aus dem Relativsatz“ (creator).
- Amount: zwei Kapitel, fünf Seiten; „Kapitel 1 nicht inhaltlich ändern, außer ein Fund betrifft alle Seiten“ (creator).
- Look and terms: „Zeigerkarten und `ZeigerSetzen` wachsen weiter, Kapitel 2 bekommt ein eigenes Rückblick-Bild“ (creator); Begriffe wie im Content-Guide.

## Plan

<!--
- Map the new content onto the app with the guide's patterns. The creator confirms the plan in one read.
- After the yes you work on your own.
-->

### Tasks

- [x] Load skill `lernapps-content-growth`. Add the tasks of Code as slices, one per competency, in the guide's
      order, one call each: `npx --no -- lernapps plan add --at slices "<task>"`. Say in each which sub-agent may
      write it in parallel, if any.
- [x] Write "Content method": the guide's patterns, figures and components per slice. Anything new: map it as skill
      `lernapps-explainer-design` says, and say why the guide's patterns do not fit.
- [x] Draw a sketch of each new component or interactive exercise, in `.vibe/sketches/`.
- [x] Show the creator, short: goal, new competencies by chapter, slices; in plain words what learners see and do and
      what is new. At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Go für Recherche und Plan, mit Ergänzungen (siehe Checkpoint research). Weiter mit der Musterseite demonstrativpronomen.

### Content method

**Aufbau.** Zwei neue Kapitel, je eine Seite pro Kompetenz, Abschnitte wie in Kapitel 1 (`einstieg`, `erklaerung`, `merke`, `woerter`, `uebung`, `rueckblick`). Präfixe: `dem-`, `ipse-`, `rel-`, `frag-`, `indef-`. Selbsteinschätzung je Kapitel (je Seite ZeigerSetzen + „alle Möglichkeiten“ + eine Wahl-Aufgabe).

**Zeigerkarte, neu: `naehe`.** Optionales Feld je Variante: `ich`, `du` oder `fern`. Über dem Satz steht dann ein Streifen mit drei Zonen „hier bei mir · da bei dir · dort, weit weg“; die Zone des Gemeinten ist markiert (Farbe + „●“), dazu ein Satz in Worten. Lernhandlung auf der Seite demonstrativpronomen: Lernende schalten hoc templum → istud templum → illud templum und sehen, dass der Pfeil aufs selbe Nomen zeigt, aber die Zone wandert. Ohne `naehe` bleibt die Karte wie in Kapitel 1. Text-Props neu: `texte.zonen` (drei Beschriftungen). Kein Übungsbaustein; zeigt nie einen Übungssatz.

**Zeigerkarte, sonst unverändert genutzt.** ipse/idem: Pfeil auf das betonte Wort bzw. zurück auf dasselbe; Relativum: Pfeil über die Satzgrenze (zwei Teilsätze in `woerter`, Komma als eigenes Satzzeichen am Wort); Interrogativum: Schild „Antwort: …“ als Ziel; Indefinitum: Schild „irgendwer – unbekannt“, „ein bestimmter – Name nicht genannt“, „jeder einzelne“.

**ZeigerSetzen.** Unverändert. Neue Satzarten: Relativsatz (Bezugswort im Hauptsatz, Störwort mit gleichem Fall wie das Relativpronomen), Frage → Antwort (Ziel ist das Wort der Antwort im Fall des Fragewortes), hic/ille im Text (hic = das zuletzt Genannte). Regeln aus Kapitel 1: kein Buchstabenvergleich, kein Einheitstrick, Kongruenz prüfen.

**Muster (aus dem Content-Guide).** matching, table (ein Geschlecht, Sg. oder Pl.), choice mit deutschem Satz, write mit cue, multiple-choice „alle Möglichkeiten“, true-false mit hint, single-choice Übersetzung. Neu ist nur eine Auswahl-Übung „nah – bei dir – fern“ als `single-choice`.

**Pro Seite (Einstieg · Wechsel · Belohnung · Geschichte).**
1. `demonstrativpronomen`: Einstieg Wachstafel „Marcus führt Julia durchs Forum: Dieser Tempel hier ist neu, jener dort ist alt.“ – Welcher Tempel steht näher? Erklärung Zeigerkarte mit Zonen (hoc/istud/illud templum), Tabellen hic und ille (iste wie ille), -īus/-ī als Besonderheit. Übungen: ZeigerSetzen (hic…ille im Text), choice (Form nach KNG), multiple-choice haec/illī, table ille f. Pl., single-choice Nähe, true-false „ille heißt immer er“. Weiter: Marcus selbst? → ipse.
2. `ipse-und-idem`: Einstieg „Der Kaiser selbst kommt? – Nein, derselbe Mann wie gestern.“ Erklärung ipse (betonend, beim Wort) und idem = is + -dem (Baukasten e|ius|dem, e|un|dem). Merke: ipse ≠ sē; eundem ≠ eum; eadem (Nom. Sg. f. oder Nom./Akk. Pl. n.) / eādem (Abl. Sg. f.) (creator). Übungen: ZeigerSetzen (idem zeigt zurück), matching is ↔ idem, choice ipse-Formen, write eundem/eādem, multiple-choice eīdem, true-false sē/ipse. Rückblick Kapitel 2 mit Bild „Deine Zeigerkarten nach Kapitel 2“.
3. `relativpronomen`: Einstieg Rätsel-Tafel „Julias Wachstafel ist weg. Quintus schreibt: Der Junge, den ich gesehen habe, trug eine Tafel.“ – Auf wen zeigt „den“? Erklärung Pfeil über die Satzgrenze, Regel wie bei is, Tabellen Sg./Pl., Link Relativsatz. Übungen: ZeigerSetzen, choice (Fall aus dem Relativsatz), multiple-choice quae/quibus, table, matching, true-false Fall vom Bezugswort.
4. `interrogativpronomen`: Einstieg „Wer hat die Tafel? Welcher Junge?“ Erklärung Frage-Antwort-Karte, quis/quid allein vs. quī/quae/quod beim Nomen, Formen wie Relativum. Übungen: ZeigerSetzen (Antwort im Fall des Fragewortes), choice quis/quī, matching Frage ↔ Antwort, multiple-choice quem/cui, true-false, single-choice Übersetzung.
5. `indefinitpronomen`: Einstieg „Irgendwer hat sie, ein gewisser Junge – jeder verdächtigt jeden.“ Erklärung Baukasten quis + ali-/-dam/-que, Zeigerkarte mit unbestimmten Schildern, Tabellen (aliquis, quīdam Sg.). Übungen: matching Bedeutung, choice, write quendam, multiple-choice, ZeigerSetzen (nur wo eindeutig: quisque zeigt auf alle), true-false quīdam = irgendeiner. Rückblick Kapitel 3 mit Bild „Deine Zeigerkarten nach Kapitel 3“; Auflösung des Rätsels.

**Was die App nicht kann.** Kein Hören/Sprechen; Schreibaufgaben prüfen Listen; Zeigerkarte prüft nichts; ZeigerSetzen prüft nur das angetippte Wort.

## Code

<!--
- Build locally on the branch, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
- What you cannot decide: choose, write it under "Key decisions" with "(guess)", go on.
- The creator asks for a change: say your reading in one sentence first.
-->

### Tasks

- [x] `git switch -c increment/<NN>-<short name>` from `main`. Commit this plan on it.
- [x] Load skill `lernapps-cli`. Update the app as its section "Update" says. Commit the update alone and fix its
      findings before any content. The update replaces the `lernapps-*` skills: read again those you use.
- [x] Load skill `lernapps-explainer` and the content guide.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool:
      `.agents/skills/lernapps-explainer/references/blocks.md` and
      `.agents/skills/lernapps-explainer/references/exercises.md`. A foreign language: also
      `references/language-tasks.md` in the same folder. A component in the plan: also `references/components.md`.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Slice demonstrativpronomen (Musterseite, Kapitel 2 dieser-jener): Zeigerkarte mit Feld naehe, Seite mit hic/iste/ille, Wachstafel, Übungen; selbst, kein Sub-Agent (neues Muster)
- [x] Slice ipse-und-idem (Kapitel 2) mit Rückblick-Bild Kapitel 2; selbst, nach der Musterseite
- [x] Slice relativpronomen (Kapitel 3 welcher-wer): Pfeil über die Satzgrenze, Link Relativsatz; selbst
- [x] Slice interrogativpronomen (Kapitel 3): Frage-Antwort-Karte; selbst
- [x] Slice indefinitpronomen (Kapitel 3) mit Rückblick-Bild Kapitel 3; selbst (Kapitel 3 baut aufeinander auf, daher kein Parallelbau)
<!-- tasks: slices (5 added): one per competency, as written in Plan -->
- [x] **Checkpoint:** the pattern page, after the first slice. A slice in a pattern the app already has: show it to
      the creator and go on. A new pattern: load skill `lernapps-learner-check`, do its learner check, fix what it
      finds, then ask the creator whether the others may follow it, and wait.
      Creator: Musterseite freigegeben, mit zwei Korrekturen (Sinn stützt die Regel bei hic/ille; dem-naehe: sagen, wer spricht). Danach dürfen ipse-und-idem, relativ-, interrogativ- und indefinitpronomen diesem Muster folgen.
- [x] Update the content guide so that it describes the app as it is now (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every changed screen, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.

## Commit

<!--
- Publish with the creator's yes. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
-->

### Tasks

- [x] If pages or exercises changed, load skill `lernapps-explainer-self-assessment` and update the self-assessment
      as it says. Commit.
- [x] Load skill `lernapps-github`. Push the branch, open the preview pull request and see its checks to green, as it
      says.
- [x] **Checkpoint:** publish. Show what the increment adds and the preview link. Ask whether it may go online. Stop
      and wait for the yes.
      Creator: Ja, darf online. suum cuique: Deine Entscheidung ist richtig. Lass es weg, auch nicht mit Kontext. Ich gebe PR #3 an den Menschen zum Squash-Merge. Nach dem Merge: Live-Prüfung wie gehabt, Plan-PR auf main-Basis, main-SHA an mich.
- [x] (skipped: Der Mensch hat PR 3 selbst als Squash nach main gemergt (3e092c9); laut Bauauftrag merge ich nicht selbst) Load skill `lernapps-commit`. Publish as skill `lernapps-github` says: the pull request squash-merged into
      `main`, the run of `Pages` watched to its end.
- [x] Open the address the job `deploy` printed and confirm the new content. Never use a derived address.
- [x] The app is listed and its entry changes (school years, summary): load skill `lernapps-listing` and write the
      changed entry. Else skip this task.
- [x] Fill the retrospective.
- [x] Commit this plan on `main` and push it. A push of only `.vibe/` publishes nothing.
- [x] (skipped: Den Listing-PR in lernapps/apps stellt laut Bauauftrag der Creator; der geänderte Eintrag steht unter Notes) The entry changed: open the pull request to the catalog as skill `lernapps-listing` says, without asking first,
      and see it to "bestanden". Else skip this task: `npx --no -- lernapps plan skip "entry unchanged"`.
- [x] **Checkpoint:** list. Tell the creator the result: the pull request and its result, or, when the entry did not
      change, that the catalog takes over the app by itself. Tick it with their reply.
      Creator: Fachlich geprüft, das stimmt: … die Entry-Änderung. (Den Listing-PR stellt laut Bauauftrag der Creator.)
- [x] If the plan changed since its last push, commit it on `main` and push again.

## Retrospective

<!-- At the end of Commit. Facts, short, no names. Read by review and evals. -->

### Phases reached

commit; Checkpoints Recherche+Plan (mit Ergänzungen), Musterseite (mit zwei Korrekturen), Veröffentlichen bestanden; PR #3 vom Menschen gemergt (3e092c9), Pages-Lauf grün, live geprüft (alle neuen Seiten und Selbsteinschätzungen bei 360 px, keine JS-Fehler). Listing macht der Creator.

### Creator turns after the plan

2: (1) Musterseite freigegeben mit Korrekturen (Sinn gegen Regel bei hic/ille; sagen, wer spricht); (2) Veröffentlichen freigegeben, suum cuique weglassen.

### Where I had to guess

- Branch `increment/7-8` statt `increment/<NN>-<name>` (Vorgabe des Creators), Planaufgabe abgehakt.
- iste aufgenommen, weil die Karte es nennt; aliquī nur im Merke (Plural aliqua).
- Nähe-Leiste als optionales Feld der Zeigerkarte; ZeigerSetzen unverändert.
- īdem/idem, illīus/ipsīus/istīus mit Längen; Nebenformen eumdem/quemdam als Fehler mit Hinweis.
- suum cuique weggelassen (Buchenwald), vom Creator bestätigt.
- „ille = jener berühmte“ weggelassen, weil kein Beispiel es braucht.
- Der Pfeil nach „Lösung“ bleibt auf dem gewählten Wort: Übungsbausteine erfahren nicht, dass die Lösung gezeigt wurde (Tooling-Fund).
