import { COMPARISONS } from "@/data/compare";
import type { ComparePage } from "@/data/compare/types";
import type { Comparison, ProseBlock } from "@/data/lists/types";
import { PIECES, fullName } from "./pieces";
import { BIFL_LISTS, FIELD_LABEL, checkedRangeLabel, fieldValue, listPath } from "./lists";
import { stripLinks } from "./guides";

export { COMPARISONS };
export type { ComparePage };

export const COMPARE_PATH = "/compare";

export const COMPARE_GROUP_LABEL: Record<ComparePage["group"], string> = {
  kitchen: "The kitchen",
  hearth: "The hearth",
  hardware: "The door and the house",
};

export function comparePath(c: Pick<ComparePage, "slug">) {
  return `${COMPARE_PATH}/${c.slug}`;
}

export function getComparison(slug: string) {
  return COMPARISONS.find((c) => c.slug === slug);
}

const BY_ID = new Map(PIECES.map((p) => [p.id, p]));

function piece(id: string, where: string) {
  const p = BY_ID.get(id);
  if (!p) throw new Error(`Unknown piece id "${id}" in ${where} (src/data/compare).`);
  return p;
}

/** The pieces compared head to head, in order. */
export function comparePieces(c: ComparePage) {
  return (c.ids ?? []).map((id) => piece(id, `/compare/${c.slug}`));
}

/** Example pieces for a materials comparison. */
export function examplePieces(c: ComparePage) {
  return (c.examples ?? []).map((id) => piece(id, `/compare/${c.slug} examples`));
}

/** The head-to-head as a "versus" comparison, for the shared ComparisonTable. */
export function versusFor(c: ComparePage): Comparison | null {
  if (!c.ids?.length) return null;
  return {
    kind: "versus",
    id: "side-by-side",
    heading: "Side by side",
    intro: "The facts we've verified from each maker, then the differences that matter in use.",
    ids: c.ids,
    fields: c.fields ?? ["price", "material", "madeIn", "warranty", "standard"],
    rows: c.rows,
    verdict: "",
  };
}

/** "Dec 4–8, 2026" for the pieces on a comparison, or "" when it compares materials. */
export function compareCheckedLabel(c: ComparePage) {
  const ps = comparePieces(c);
  return ps.length ? checkedRangeLabel(ps) : "";
}

/** Ranked lists a comparison points to, resolved. */
export function compareLists(c: ComparePage) {
  return c.lists.map((slug) => {
    const l = BIFL_LISTS.find((x) => x.slug === slug);
    if (!l) throw new Error(`Unknown list "${slug}" in /compare/${c.slug} (src/data/compare).`);
    return l;
  });
}

/** Comparisons that point to a ranked list (for the list page's "Keep reading"). */
export function comparisonsForList(slug: string) {
  return COMPARISONS.filter((c) => c.lists.includes(slug));
}

/** Comparisons that point to a care guide. */
export function comparisonsForGuide(slug: string) {
  return COMPARISONS.filter((c) => c.care.includes(slug));
}

function blockText(b: ProseBlock) {
  return b.type === "list" ? b.items.join(" ") : b.text;
}

/** Everything a comparison says, as plain text (for word counts). */
export function comparePlainText(c: ComparePage) {
  const parts: string[] = [c.title, c.question, c.answer];
  for (const r of c.rows) parts.push(r.label, ...r.values);
  for (const ch of c.choose) parts.push(ch.side, ch.text);
  for (const s of c.sections) parts.push(s.heading, ...s.blocks.map(blockText));
  parts.push(...c.faqs.map((f) => `${f.question} ${f.answer}`));
  return stripLinks(parts.join("\n"));
}

export function compareWordCount(c: ComparePage) {
  return comparePlainText(c).split(/\s+/).filter(Boolean).length;
}

/** The comparison as Markdown, for /llms-full.txt. */
export function compareMarkdown(c: ComparePage, siteUrl: string) {
  const ps = comparePieces(c);
  const lines: string[] = [
    `## ${c.title}`,
    "",
    `URL: ${siteUrl}${comparePath(c)}`,
    `Updated: ${c.updated}.${ps.length ? ` Prices and availability checked ${checkedRangeLabel(ps)}.` : ""}`,
    "",
    `**${c.question}**`,
    "",
    stripLinks(c.answer),
    "",
  ];
  const heads = ps.length ? ps.map(fullName) : (c.sides ?? []);
  lines.push(`| | ${heads.join(" | ")} |`, `| --- | ${heads.map(() => "---").join(" | ")} |`);
  if (ps.length) {
    for (const f of c.fields ?? ["price", "material", "madeIn", "warranty", "standard"]) {
      lines.push(`| ${FIELD_LABEL[f]} | ${ps.map((p) => fieldValue(p, f)).join(" | ")} |`);
    }
  }
  for (const r of c.rows) lines.push(`| ${r.label} | ${r.values.map(stripLinks).join(" | ")} |`);
  lines.push("");
  for (const ch of c.choose) lines.push(`- Choose ${ch.side} if ${stripLinks(ch.text)}`);
  lines.push("");
  for (const s of c.sections) {
    lines.push(`### ${s.heading}`, "");
    for (const b of s.blocks) {
      if (b.type === "h3") lines.push(`**${stripLinks(b.text)}**`, "");
      else if (b.type === "list") lines.push(...b.items.map((i) => `- ${stripLinks(i)}`), "");
      else lines.push(stripLinks(b.text), "");
    }
  }
  lines.push("### Questions", "");
  for (const f of c.faqs) lines.push(`Q: ${f.question}`, `A: ${stripLinks(f.answer)}`, "");
  const lists = compareLists(c);
  if (lists.length) lines.push(`Related: ${lists.map((l) => `${l.title} (${siteUrl}${listPath(l)})`).join("; ")}`, "");
  return lines.join("\n");
}
