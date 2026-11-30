// The logic of ZeigerSetzen.vue: the learner taps the word a marked pronoun points to. A task is one sentence of the
// block's list; an answer is the index of the tapped word (-1 for the name tag above the sentence). Pure functions,
// which the build tests over fixed seeds and every task number (the exercise contract).

/** The message for one wrong word of a task. */
export interface Falsch {
  /** The index of the wrong word (-1: the name tag). */
  index: number;
  /** What does not fit about this word, never the solution. */
  message: string;
}

/** One sentence to point in. */
export interface Aufgabe {
  /** The Latin words (one or two sentences), each with its punctuation. */
  woerter: string[];
  /** The index of the marked pronoun. */
  pronomen: number;
  /** How many characters of the pronoun are its stem. */
  stamm: number;
  /** The index of the reference word, or -1 for the name tag. */
  ziel: number;
  /** The name tag above the sentence (a person outside it, e.g. "schreibt: Julia"). */
  schild?: string;
  /** Messages for typical wrong words. */
  falsch?: Falsch[];
  /** The rule, shown for a wrong word without its own message. */
  regel: string;
  /** The German sentence, shown after "Prüfen" in the tutor's solution. */
  deutsch: string;
}

export interface Texte {
  /** The task, with {pronomen}, e.g. "Auf welches Wort zeigt {pronomen}? Tippe es an." */
  frage: string;
  /** How to use it with the keyboard, shown below the task. */
  tastatur: string;
  /** The state, with {wort}, e.g. "Gewählt: {wort}". */
  gewaehlt: string;
  /** The state before a choice. */
  keine: string;
  /** The message when the learner checks without a choice. */
  ohne: string;
}

export interface Props {
  tasks: Aufgabe[];
  texte: Texte;
}

/** The index of the tapped word; undefined while none. */
export type Answer = number;

/** The task of a task number: the block's sentences in turn. */
export function generate(seed: number, props: Props): Aufgabe {
  const n = props.tasks.length;
  const i = (((Math.trunc(seed) - 1) % n) + n) % n;
  const task = props.tasks[i] ?? props.tasks[0];
  if (!task) throw new Error("ZeigerSetzen braucht mindestens eine Aufgabe.");
  return task;
}

/** The word of an index, or the name tag. */
export const wortVon = (task: Aufgabe, index: number): string =>
  index === -1 ? (task.schild ?? "") : (task.woerter[index] ?? "").replace(/[.,!?;:]+$/, "");

/** Whether the tapped word is the reference word. */
export function check(task: Aufgabe, answer: Answer): boolean {
  return answer === task.ziel;
}

export function solution(task: Aufgabe): Answer {
  return task.ziel;
}

/** A wrong answer: the first typical wrong word, else the first word that is neither target nor pronoun. */
export function wrong(task: Aufgabe): Answer {
  const typisch = task.falsch?.[0]?.index;
  if (typisch !== undefined && typisch !== task.ziel) return typisch;
  const frei = task.woerter.findIndex((_, i) => i !== task.ziel && i !== task.pronomen);
  return frei === -1 ? (task.ziel === -1 ? 0 : -1) : frei;
}

/** The message for a wrong word: its own, else the rule. */
export function reason(task: Aufgabe, answer: Answer, _props?: Props, _lang?: string): string | undefined {
  if (check(task, answer)) return undefined;
  return task.falsch?.find((f) => f.index === answer)?.message ?? task.regel;
}

/** The message when "Prüfen" comes before a choice. */
export function unanswered(props: Props, _lang?: string): string {
  return props.texte.ohne;
}

const frage = (task: Aufgabe, props: Props) =>
  props.texte.frage.replace("{pronomen}", task.woerter[task.pronomen] ?? "");

/** The sentence as text, the pronoun in bold. */
export function satz(task: Aufgabe): string {
  const woerter = task.woerter.map((w, i) => (i === task.pronomen ? `**${w}**` : w)).join(" ");
  return task.schild ? `(${task.schild}) ${woerter}` : woerter;
}

/** The task as a learner sees it, and its solution. */
export function describe(task: Aufgabe, props: Props, _lang: string): { task: string; solution: string } {
  return {
    task: `${frage(task, props)} ${satz(task)}`,
    solution: `${task.woerter[task.pronomen] ?? ""} zeigt auf ${task.ziel === -1 ? `das Schild „${task.schild ?? ""}“` : wortVon(task, task.ziel)}. ${task.deutsch}`,
  };
}

/** The task once, for the tutor. */
export function template(_props: Props, _lang: string): string {
  return "Satz: {Satz} – Auf welches Wort zeigt {Pronomen}?";
}

export function params(task: Aufgabe, _props: Props, _lang: string): Record<string, string> {
  return { Satz: satz(task), Pronomen: task.woerter[task.pronomen] ?? "" };
}

/** Per about.mistakes the word it gives: the first typical wrong word of the task. */
export function mistakes(task: Aufgabe, _props?: Props): (Answer | undefined)[] {
  const typisch = task.falsch?.[0]?.index;
  return [typisch !== undefined && typisch !== task.ziel ? typisch : undefined];
}

export function show(answer: Answer, task: Aufgabe, _props?: Props, _lang?: string): string {
  return wortVon(task, answer);
}

/** What the exercise is, for a tutor. */
export const about = {
  task: "Ein lateinischer Satz steht als Reihe von Wortknöpfen da, ein Pronomen ist farbig umrandet. Das Kind tippt das Wort an, auf das das Pronomen zeigt (sein Bezugswort), und drückt „Prüfen“. Danach erscheint ein Pfeil vom Pronomen zum gewählten Wort.",
  answer: "Ein angetipptes Wort des Satzes oder das Namensschild darüber.",
  correct:
    "Richtig, wenn es das Bezugswort ist: bei is, ea, id das Wort davor mit gleichem Geschlecht und gleicher Zahl; bei ego, tū der Schreiber oder Angesprochene; bei suus, sē das Subjekt; bei eius ein anderer als das Subjekt.",
  mistakes: [
    "Ein anderes Wort gewählt, meist eines mit anderem Geschlecht oder anderer Zahl, oder bei suus und eius das falsche von Subjekt und anderer Person.",
  ],
};
