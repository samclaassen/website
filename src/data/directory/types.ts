/**
 * Schema for directory records (src/data/directory/*.json). The contract, with a worked
 * example per entity type, is docs/directory.md; scripts/check-directory.mjs enforces it.
 */
import type { CreditedPhoto } from "@/lib/images";
import type { AffiliateStatus, Availability, Category, MaterialFamily, PeriodFit, PieceKind, Source } from "@/lib/piece-types";

export interface DirectoryPieceRecord {
  /** "D" + three or more digits, never reused. */
  id: string;
  name: string;
  /** Optional slug override; otherwise maker + name, as for Wave 1 pieces. */
  slug?: string;
  maker: string;
  makerBase?: string;
  retailer: string;
  category: Category;
  kind: PieceKind;
  objectType: string;
  rooms: string[];
  periods?: PeriodFit[];
  material: string;
  materialFamily: MaterialFamily;
  materialBadge: string;
  /** Overrides the default "Solid materials" reason (required when materialFamily is "other"). */
  solidReason?: string;
  solidStatus?: "unverified";
  tinned?: boolean;
  dimensions: string;
  /** As displayed on the maker's page, e.g. "$262.90", "$17.99–$22.29", "$23.34 a pair". */
  price: string;
  priceNote?: string;
  availability: Availability;
  availabilityNote: string;
  madeIn?: string;
  warranty?: string;
  warrantyStatus?: "pass" | "partial";
  warrantyReason?: string;
  warrantyBadge?: string;
  flag?: string;
  worthKnowing?: string;
  productUrl: string;
  affiliate?: AffiliateStatus;
  /**
   * Tracked affiliate link, set only once we've joined the seller's program and the network has
   * approved us. Buy buttons use it; price and stock checks keep using productUrl.
   */
  affiliateUrl?: string;
  line: string;
  why: string;
  facts: string[];
  /** Reason for the "Lasting design" test. */
  form: string;
  sources: Source[];
  checkedAt: string;
  addedAt: string;
  photo?: CreditedPhoto | null;
}

/** A maker profile, shown at the top of /makers/<slug>. `name` must match the maker on its pieces. */
export interface DirectoryMakerRecord {
  name: string;
  base?: string;
  /** Two or three sentences, every claim from the sources. */
  about: string;
  facts: string[];
  sources: Source[];
  checkedAt: string;
  addedAt: string;
}

/**
 * A guide answers one question at /guides/<slug>: a period guide ("Which cabinet pulls suit a
 * Victorian kitchen?", the pattern of /care/front-door-hardware-by-period) or a care question.
 */
export interface DirectoryGuideRecord {
  slug: string;
  kind: "period-guide" | "care-question";
  /** The H1, phrased as the question. */
  question: string;
  /** The answer, 2–4 sentences, shown first. */
  answer: string;
  sections: GuideSection[];
  /** Piece ids to show as "pieces that fit", e.g. ["D001", "W5"]. */
  pieces?: string[];
  /** Period slugs this guide covers (period guides). */
  periods?: string[];
  sources: Source[];
  checkedAt: string;
  addedAt: string;
}

export interface GuideSection {
  heading: string;
  paragraphs?: string[];
  /** Table rows: label (e.g. a period) and text, each with its source. */
  rows?: { label: string; text: string; sourceUrl: string; sourceLabel: string }[];
  steps?: string[];
}
