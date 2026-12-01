// The logic of Zeigerkarte.vue: the variants of one pointer card and the sentences that say where the arrow points.
// Pure, so that the test can run it without a browser.

/** One version of the sentence on the card. */
export interface Variante {
  /** The Latin words of the sentence (one or two sentences), each with its punctuation. */
  woerter: string[];
  /** The index of the pronoun in woerter. */
  pronomen: number;
  /** How many characters of the pronoun are its stem (solid frame); the rest is the ending (dashed frame). */
  stamm: number;
  /** The index of the reference word in woerter, or -1 for the name tag above the sentence. */
  ziel: number;
  /** The German sentence. */
  deutsch: string;
  /** Where the arrow points, in words. */
  satz: string;
  /** The name tag above the sentence for this variant, e.g. "schreibt: Julia". */
  schild?: string;
  /** Where the meant thing stands: near the speaker, near the one spoken to, far away (hic, iste, ille). */
  naehe?: "ich" | "du" | "fern";
}

/** The zones of the nearness strip, from the speaker outwards. */
export const ZONEN = ["ich", "du", "fern"] as const;

/** The variant after `index`, from the last back to the first. */
export const naechste = (index: number, anzahl: number): number => (anzahl <= 0 ? 0 : (index + 1) % anzahl);

/** Whether a variant is well formed: the pronoun and the target are words of it, and differ. */
export function gueltig(v: Variante): boolean {
  const imSatz = (i: number) => Number.isInteger(i) && i >= 0 && i < v.woerter.length;
  const zielOk = v.ziel === -1 ? v.schild !== undefined : imSatz(v.ziel);
  return imSatz(v.pronomen) && zielOk && v.ziel !== v.pronomen && v.stamm >= 0;
}

/** The text of the card without JavaScript: each variant as Latin sentence, German sentence and arrow in words. */
export function alsText(varianten: readonly Variante[]): string {
  return varianten
    .map((v) => `${v.schild ? `(${v.schild}) ` : ""}*${v.woerter.join(" ")}* – ${v.deutsch} ${v.satz}`)
    .join("\n\n");
}
