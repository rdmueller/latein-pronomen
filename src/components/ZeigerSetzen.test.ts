import { expect, test } from "vite-plus/test";
import {
  check,
  describe,
  generate,
  mistakes,
  params,
  reason,
  show,
  solution,
  unanswered,
  wrong,
} from "./ZeigerSetzen.ts";
import type { Props } from "./ZeigerSetzen.ts";

const props: Props = {
  texte: {
    frage: "Auf welches Wort zeigt {pronomen}?",
    tastatur: "Tab, Pfeiltasten, Enter",
    gewaehlt: "Gewählt: {wort}",
    keine: "Noch kein Wort gewählt.",
    ohne: "Tippe erst ein Wort an.",
  },
  tasks: [
    {
      woerter: ["Mārcus", "hortum", "et", "vīllam", "videt.", "Eam", "intrat."],
      pronomen: 5,
      stamm: 1,
      ziel: 3,
      falsch: [{ index: 1, message: "hortum ist männlich." }],
      regel: "Geschlecht und Zahl kommen vom Bezugswort.",
      deutsch: "Marcus sieht den Garten und das Landhaus. Er betritt es.",
    },
    {
      woerter: ["Ego", "tibi", "epistulam", "dō."],
      pronomen: 0,
      stamm: 0,
      ziel: -1,
      schild: "schreibt: Julia",
      regel: "ego zeigt auf den Schreiber.",
      deutsch: "Ich gebe dir einen Brief.",
    },
  ],
};

test("the task numbers go through the sentences in turn", () => {
  expect(generate(1, props)).toBe(props.tasks[0]);
  expect(generate(2, props)).toBe(props.tasks[1]);
  expect(generate(3, props)).toBe(props.tasks[0]);
  expect(generate(0, props)).toBe(props.tasks[1]);
});

test("only the reference word is right; the solution and wrong answers check as they should", () => {
  for (let seed = 1; seed <= 50; seed++) {
    const task = generate(seed, props);
    expect(check(task, solution(task))).toBe(true);
    expect(check(task, wrong(task))).toBe(false);
    for (const m of mistakes(task)) if (m !== undefined) expect(check(task, m)).toBe(false);
  }
  const eam = generate(1, props);
  expect(check(eam, 1)).toBe(false);
  expect(check(eam, 5)).toBe(false);
});

test("the name tag is the target of ego, as index -1", () => {
  const ego = generate(2, props);
  expect(check(ego, -1)).toBe(true);
  expect(wrong(ego)).toBe(1);
  expect(show(-1, ego)).toBe("schreibt: Julia");
});

test("a wrong word gets its own message, else the rule; a right one none", () => {
  const eam = generate(1, props);
  expect(reason(eam, 1)).toBe("hortum ist männlich.");
  expect(reason(eam, 0)).toBe("Geschlecht und Zahl kommen vom Bezugswort.");
  expect(reason(eam, 3)).toBeUndefined();
  expect(unanswered(props)).toBe("Tippe erst ein Wort an.");
});

test("describe and params state the sentence with the pronoun in bold", () => {
  const eam = generate(1, props);
  expect(describe(eam, props, "de")).toEqual({
    task: "Auf welches Wort zeigt Eam? Mārcus hortum et vīllam videt. **Eam** intrat.",
    solution: "Eam zeigt auf vīllam. Marcus sieht den Garten und das Landhaus. Er betritt es.",
  });
  expect(params(generate(2, props), props, "de")).toEqual({
    Satz: "(schreibt: Julia) **Ego** tibi epistulam dō.",
    Pronomen: "Ego",
  });
  expect(mistakes(eam)).toEqual([1]);
  expect(mistakes(generate(2, props))).toEqual([undefined]);
});
