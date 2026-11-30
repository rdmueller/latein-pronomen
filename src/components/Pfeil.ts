// Shared geometry of the pointer arrow of Zeigerkarte and ZeigerSetzen: a curved path from the pronoun's box to the
// box of the word it points to. Pure: the components measure the boxes once mounted and pass them in.

/** A box relative to the component's frame, in pixels. */
export interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

/** The height of the curve above the higher of the two boxes, in pixels. */
export const BOGEN = 26;

const r = (n: number) => Math.round(n * 10) / 10;

/**
 * The SVG path of the arrow from `von` (the pronoun) to `nach` (its reference word). Both on one line: a curve above
 * both, from top centre to top centre. The target wholly above the pronoun (an earlier line or the name tag): from the
 * pronoun's top straight up and over to the target's bottom centre.
 */
export function bogen(von: Box, nach: Box, hoehe: number = BOGEN): string {
  const x1 = von.x + von.w / 2;
  const x2 = nach.x + nach.w / 2;
  if (nach.y + nach.h <= von.y) {
    const y1 = von.y;
    const y2 = nach.y + nach.h;
    const mitte = (y1 + y2) / 2;
    return `M ${r(x1)} ${r(y1)} C ${r(x1)} ${r(mitte)}, ${r(x2)} ${r(mitte)}, ${r(x2)} ${r(y2 + 2)}`;
  }
  const y1 = von.y;
  const y2 = nach.y;
  const oben = Math.max(2, Math.min(y1, y2) - hoehe);
  return `M ${r(x1)} ${r(y1)} C ${r(x1)} ${r(oben)}, ${r(x2)} ${r(oben)}, ${r(x2)} ${r(y2 - 2)}`;
}

/** A text with {name} placeholders filled in from `werte`. */
export function fill(text: string, werte: Record<string, string | number>): string {
  return text.replace(/\{(\w+)\}/g, (ganz, name: string) => (werte[name] === undefined ? ganz : String(werte[name])));
}

/** A word split into stem and ending: the first `stamm` characters are the stem; the rest (maybe empty) the ending. */
export function teile(wort: string, stamm: number): { stamm: string; endung: string } {
  const zeichen = Array.from(wort);
  const n = Math.max(0, Math.min(stamm, zeichen.length));
  return { stamm: zeichen.slice(0, n).join(""), endung: zeichen.slice(n).join("") };
}
