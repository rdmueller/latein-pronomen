import { expect, test } from "vite-plus/test";
import { bogen, fill, teile } from "./Pfeil.ts";

test("an arrow on one line curves above both words, from top centre to top centre", () => {
  const pfad = bogen({ x: 200, y: 60, w: 40, h: 30 }, { x: 0, y: 60, w: 80, h: 30 });
  expect(pfad).toBe("M 220 60 C 220 34, 40 34, 40 58");
});

test("an arrow to a target above (name tag, earlier line) ends at the target's bottom", () => {
  const pfad = bogen({ x: 100, y: 120, w: 40, h: 30 }, { x: 0, y: 0, w: 100, h: 40 });
  expect(pfad).toBe("M 120 120 C 120 80, 50 80, 50 42");
});

test("the curve never leaves the frame at the top", () => {
  expect(bogen({ x: 50, y: 10, w: 20, h: 20 }, { x: 0, y: 10, w: 20, h: 20 })).toContain("C 60 2, 10 2");
});

test("fill replaces known placeholders and keeps unknown ones", () => {
  expect(fill("{wort} und {x}", { wort: "eam" })).toBe("eam und {x}");
});

test("teile splits stem and ending, also with long vowels", () => {
  expect(teile("eōrum", 1)).toEqual({ stamm: "e", endung: "ōrum" });
  expect(teile("id", 2)).toEqual({ stamm: "id", endung: "" });
  expect(teile("Eam", 9)).toEqual({ stamm: "Eam", endung: "" });
});
