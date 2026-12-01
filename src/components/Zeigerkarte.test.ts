import { expect, test } from "vite-plus/test";
import { alsText, gueltig, naechste, ZONEN } from "./Zeigerkarte.ts";
import type { Variante } from "./Zeigerkarte.ts";

const eam: Variante = {
  woerter: ["Mārcus", "amīcam", "videt.", "Eam", "laudat."],
  pronomen: 3,
  stamm: 1,
  ziel: 1,
  deutsch: "Marcus sieht die Freundin. Er lobt sie.",
  satz: "Eam zeigt zurück auf amīcam.",
};

test("the button goes through the variants and back to the first", () => {
  expect(naechste(0, 3)).toBe(1);
  expect(naechste(2, 3)).toBe(0);
  expect(naechste(0, 0)).toBe(0);
});

test("a variant needs pronoun and target in the sentence, or the name tag as target", () => {
  expect(gueltig(eam)).toBe(true);
  expect(gueltig({ ...eam, ziel: 3 })).toBe(false);
  expect(gueltig({ ...eam, ziel: 9 })).toBe(false);
  expect(gueltig({ ...eam, ziel: -1 })).toBe(false);
  expect(gueltig({ ...eam, ziel: -1, schild: "schreibt: Julia" })).toBe(true);
});

test("without JavaScript every variant is a line of text", () => {
  expect(alsText([eam, { ...eam, schild: "schreibt: Julia" }])).toBe(
    "*Mārcus amīcam videt. Eam laudat.* – Marcus sieht die Freundin. Er lobt sie. Eam zeigt zurück auf amīcam.\n\n" +
      "(schreibt: Julia) *Mārcus amīcam videt. Eam laudat.* – Marcus sieht die Freundin. Er lobt sie. Eam zeigt zurück auf amīcam.",
  );
});

test("the nearness strip has three zones from the speaker outwards", () => {
  expect(ZONEN).toEqual(["ich", "du", "fern"]);
  expect(gueltig({ ...eam, naehe: "fern" })).toBe(true);
});
