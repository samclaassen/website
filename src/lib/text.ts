/**
 * Small prose helpers shared by metadata and index pages.
 */

/** Words that end with a period without ending the sentence: "No. 10", "J.K. Adams", "U.S.A.", "12 in. wide". */
const ABBREVIATION =
  /(?:^|[\s(“"‘'])(?:No|Nos|St|Mt|Mr|Mrs|Ms|Dr|Jr|Sr|Co|Inc|Ltd|vs|etc|approx|in|ft|lb|lbs|oz|qt|e\.g|i\.e|[A-Z](?:\.[A-Z])*)\.$/;

/** Split prose into sentences, keeping abbreviations and initials with the words that follow them. */
export function sentences(text: string): string[] {
  const t = text.replace(/\s+/g, " ").trim();
  const out: string[] = [];
  const boundary = /[.!?]["”’)]*\s+/g;
  let start = 0;
  let m: RegExpExecArray | null;
  while ((m = boundary.exec(t))) {
    const end = m.index + m[0].trimEnd().length;
    const candidate = t.slice(start, end);
    if (ABBREVIATION.test(candidate)) continue;
    out.push(candidate.trim());
    start = m.index + m[0].length;
  }
  const rest = t.slice(start).trim();
  if (rest) out.push(rest);
  return out;
}

/** The first sentence of a piece of prose (the whole text if it has no sentence break). */
export function firstSentence(text: string): string {
  return sentences(text)[0] ?? text;
}
