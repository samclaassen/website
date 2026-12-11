import type { MaterialFamily } from "@/lib/piece-types";
import type { ComparisonField, Faq, ProseSection } from "@/data/lists/types";

/**
 * Head-to-head comparisons at /compare/<slug>: "Le Creuset vs. Staub", "Cast iron vs. carbon
 * steel". Each page answers one either/or question: the verdict first, then the two (or up to
 * four) sides in a table, who should choose which, the explanation, and questions.
 *
 * Writing rules (the same as the ranked lists, src/data/lists/types.ts):
 * - Piece facts (price, material, where it's made, warranty, the five tests) render from the
 *   piece data. Copy here adds only editorial judgement and widely known facts about the
 *   material or form. Any fact the copy repeats must match the piece data.
 * - A claim about a material or a maker that isn't in the piece data needs a source in
 *   `sources`, a page we have opened and checked.
 * - No winner for its own sake: say what each side is better at, and for whom.
 * - We haven't tested the pieces side by side. The page says so.
 */

export interface CompareSource {
  name: string;
  url: string;
  note?: string;
}

export interface ComparePage {
  /** URL segment under /compare, e.g. "le-creuset-vs-staub". */
  slug: string;
  /** Which part of the house, for the index page. */
  group: "kitchen" | "hearth" | "hardware";
  /** H1 and the Article headline. */
  title: string;
  /** The <title>, without the site name, when it should differ from the H1. */
  metaTitle?: string;
  /** Short title for cards and menus, e.g. "Le Creuset vs. Staub". */
  shortTitle: string;
  kicker: string;
  /** Meta description, under 160 characters. */
  description: string;
  /** The question the page answers, in the words someone would ask it. */
  question: string;
  /** The verdict, 50–90 words, shown first and used as the summary everywhere else. */
  answer: string;
  /**
   * Pieces compared head to head (2–4), shown as columns with rows rendered from the piece
   * data (`fields`) followed by the editorial `rows`, one value per piece.
   */
  ids?: string[];
  fields?: ComparisonField[];
  /**
   * For comparisons of materials or forms rather than pieces: the column headers, e.g.
   * ["Cast iron", "Carbon steel"]. `rows` then carry one value per side.
   */
  sides?: string[];
  rows: { label: string; values: string[] }[];
  /** "Choose … if": one per side (or piece), in the same order. */
  choose: { side: string; text: string }[];
  sections: ProseSection[];
  faqs: Faq[];
  /** Related ranked lists (slugs under /buy-it-for-life). */
  lists: string[];
  /** Related care guides (slugs under /care). */
  care: string[];
  /** Pieces to show as examples on a materials comparison (ids). */
  examples?: string[];
  sources?: CompareSource[];
  motif: MaterialFamily;
  /** Library image id (src/data/image-library.ts). The motif panel is used otherwise. */
  image?: string;
  /** ISO dates. */
  published: string;
  updated: string;
}
