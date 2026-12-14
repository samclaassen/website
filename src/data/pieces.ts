/**
 * Pieces: Hearth & Heat, Kitchen, Hardware.
 *
 * Every piece now lives in src/data/directory/pieces.json, one record per piece with its own
 * sources and check date (docs/directory.md). The Wave 1 shortlist (researched 2026-10-18) was
 * re-checked and moved there on 2026-12-11. This file turns records into Piece objects and
 * derives the five Standard checks.
 *
 * Writing rules for this file:
 * - `why` and `line` use only facts from the shortlist (maker, material, price, origin
 *   as listed) plus widely known facts about the material or form. No invented specs.
 * - `madeIn` and `warranty` come from the FACTS table (researched 2026-10-18); unknowns stay unset.
 * - A Standard check is "pass" only when the research supports it. Test 5 can also be
 *   "partial" (short, finish-only or return-only cover). Anything unknown is "unverified".
 * - No maker photos until image rights are cleared (see src/lib/images.ts).
 */

import directoryRecords from "./directory/pieces.json";
import legacyTagsJson from "./directory/legacy-tags.json";
import type { DirectoryPieceRecord } from "./directory/types";
import type {
  AffiliateStatus,
  Category,
  CheckKey,
  MaterialFamily,
  Piece,
  PieceKind,
  StandardCheck,
  StandardChecks,
  Tier,
} from "@/lib/piece-types";

export const PRICE_CHECKED = "2026-10-18";
export const PRICE_CHECKED_DISPLAY = "Oct 18, 2026";

/** What sort of object it is; drives the default repair and ageing reasons. */
type Kind = PieceKind;

interface Raw {
  id: string;
  name: string;
  maker: string;
  makerBase?: string;
  retailer: string;
  tier: "A" | "M" | "P";
  price: string;
  priceNote?: string;
  material: string;
  family: MaterialFamily;
  kind: Kind;
  /** Material badge text, e.g. "Solid cast iron". */
  matBadge: string;
  flag?: string;
  worth?: string;
  aff: [AffiliateStatus, string?, string?];
  url: string;
  line: string;
  why: string;
  /** Reason for the Lasting design test. */
  form: string;
  tinned?: boolean;
  warranty?: string;
  madeIn?: string;
  imageRights?: string;
  isNew?: boolean;
  checks?: Partial<Record<CheckKey, StandardCheck>>;
}

// Every Wave 1 piece was re-checked on 2026-12-11 and moved to src/data/directory/pieces.json
// as a D record with its own sources (same name and maker, so the same URL). RAW stays as an
// empty list so the derivation below, and any future hand-curated piece, keeps working.
const RAW: Raw[] = [];

// ───────────────────────────── Made in & warranty ─────────────────────────────
//
// Researched 2026-10-18. Use exactly what was found; where something is unverified it stays
// unverified (madeIn / warranty left undefined so the page says "Not yet verified").
//
// Test 5 ("Maker stands behind it"):
//   pass     lifetime / forever, 10 years or more, or lifetime repair/service
//   partial  1–5 year warranties (or shorter), finish-only cover, or a return guarantee only
//   (no w)   warranty unknown -> "Not yet verified"

type WarrantyStatus = "pass" | "partial";

interface MakerFacts {
  madeIn?: string;
  warranty?: string;
  /** Test 5 result. Omit when the warranty is unknown. */
  w?: WarrantyStatus;
  /** Test 5 reason; defaults to the warranty text. */
  reason?: string;
  /** Badge text for passing warranties. */
  badge?: string;
}

// Made-in and warranty facts for RAW pieces. Empty since the 2026-12-11 re-check: directory
// records carry madeIn, warranty and warrantyStatus themselves.
const FACTS: Record<string, MakerFacts> = {};

function makerCheck(f: MakerFacts | undefined): StandardCheck {
  if (!f?.w) {
    return { status: "unverified", reason: f?.reason ?? "Warranty and parts support not yet verified." };
  }
  const reason = f.reason ?? `${f.warranty}.`;
  return f.w === "pass" ? { status: "pass", reason, badge: f.badge ?? f.warranty } : { status: "partial", reason };
}

// ───────────────────────────── Derivation ─────────────────────────────

const TIER: Record<Raw["tier"], Tier> = { A: "accessible", M: "mid", P: "premium" };
const CATEGORY: Record<string, Category> = { H: "hearth", K: "kitchen", W: "hardware" };

function slugify(s: string) {
  return s
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/ø/gi, "o")
    .toLowerCase()
    .replace(/["'’]/g, "")
    .replace(/&|\+/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** maker + name, merging any overlap ("AGA" + "AGA Classic 100" -> "aga-classic-100"). */
function pieceSlug(maker: string, name: string) {
  const m = slugify(maker).split("-");
  const n = slugify(name).split("-");
  let k = Math.min(m.length, n.length);
  while (k > 0 && m.slice(-k).join("-") !== n.slice(0, k).join("-")) k--;
  return [...m, ...n.slice(k)].join("-");
}

const SOLID_REASON: Record<MaterialFamily, string> = {
  "cast-iron": "Solid cast iron; no plating and no nonstick coating.",
  "enameled-cast-iron": "Cast iron under a glass enamel finish; no nonstick coating.",
  soapstone: "Soapstone and cast iron, the materials of traditional stoves.",
  forged: "Solid forged metal, not cast pot metal or stamped sheet.",
  "carbon-steel": "Solid iron or carbon steel; no nonstick coating.",
  copper: "Heavy-gauge copper, not a thin plated layer.",
  brass: "Solid brass, not plated zinc or a \"brass finish\".",
  bronze: "Solid cast bronze, not plated.",
  hardwood: "Solid hardwood, not veneer or MDF.",
  other: "See notes.",
};

function defaultRepair(r: Raw): StandardCheck {
  if (r.kind === "stove") return { status: "unverified", reason: "Parts and service availability not yet verified." };
  if (r.kind === "blade") return { status: "pass", reason: "A forged blade can be sharpened for decades.", badge: "Re-sharpenable" };
  if (r.kind === "board") return { status: "pass", reason: "Can be sanded and re-oiled when it's worn.", badge: "Can be resurfaced" };
  switch (r.family) {
    case "cast-iron":
    case "carbon-steel":
      return { status: "pass", reason: "If it rusts or loses its seasoning, scrub it back and re-season it.", badge: "Re-seasonable" };
    case "enameled-cast-iron":
      return { status: "pass", reason: "One cast body with nothing to wear out, though chipped enamel isn't a home repair.", badge: "One-piece cast body" };
    case "copper":
      return r.tinned
        ? { status: "pass", reason: "The tin lining can be re-tinned when it wears through.", badge: "Re-tinnable" }
        : { status: "unverified", reason: "Copper can be polished back; we're confirming the lining and handle construction." };
    case "forged":
      return { status: "pass", reason: "Solid forged iron can be cleaned, refinished or re-worked by a smith.", badge: "Refinishable" };
    case "brass":
    case "bronze":
      return { status: "pass", reason: "Solid metal can be cleaned and refinished rather than replaced.", badge: "Refinishable" };
    default:
      return { status: "unverified", reason: "Not yet verified." };
  }
}

function defaultAges(r: Raw): StandardCheck {
  if (r.kind === "stove") return { status: "pass", reason: "Cast iron wears in rather than wearing out.", badge: "Wears in" };
  if (r.kind === "blade") return { status: "pass", reason: "A well-kept forged blade takes on a patina with use.", badge: "Takes a patina" };
  switch (r.family) {
    case "cast-iron":
      return { status: "pass", reason: "The seasoning darkens and improves with use.", badge: "Seasons with use" };
    case "carbon-steel":
      return { status: "pass", reason: "Turns dark and slick as the seasoning builds.", badge: "Seasons with use" };
    case "enameled-cast-iron":
      return { status: "pass", reason: "The cast iron underneath doesn't wear out; the enamel asks only for gentle care.", badge: "Wears in" };
    case "soapstone":
      return { status: "pass", reason: "Soapstone and cast iron wear in rather than wearing out.", badge: "Wears in" };
    case "forged":
      return { status: "pass", reason: "Iron darkens and takes on a worn, hand-finished look.", badge: "Darkens with age" };
    case "copper":
      return { status: "pass", reason: "Copper deepens in color and can be polished bright again.", badge: "Develops patina" };
    case "brass":
      return { status: "pass", reason: "Solid brass mellows with handling and can be polished back.", badge: "Mellows with handling" };
    case "bronze":
      return { status: "pass", reason: "Bronze darkens to a warm patina with handling.", badge: "Develops patina" };
    case "hardwood":
      return { status: "pass", reason: "Wood darkens and smooths with use and oil.", badge: "Darkens with age" };
    default:
      return { status: "unverified", reason: "Not yet verified." };
  }
}

function buildChecks(r: Raw): StandardChecks {
  const base: StandardChecks = {
    solid: r.family === "other"
      ? { status: "unverified", reason: "Material not yet verified." }
      : { status: "pass", reason: SOLID_REASON[r.family], badge: r.matBadge },
    repair: defaultRepair(r),
    ages: defaultAges(r),
    design: { status: "pass", reason: r.form, badge: "Traditional form" },
    maker: makerCheck(FACTS[r.id]),
  };
  return { ...base, ...r.checks };
}

const WAVE1_PIECES: Piece[] = RAW.map((r) => {
  const piece: Piece = {
    id: r.id,
    slug: pieceSlug(r.maker.replace(/\s*\(.*\)/, ""), r.name),
    name: r.name,
    maker: r.maker,
    makerBase: r.makerBase,
    category: CATEGORY[r.id[0]],
    kind: r.kind,
    tier: TIER[r.tier],
    price: r.price,
    priceNote: r.priceNote,
    material: r.material,
    materialFamily: r.family,
    status: r.flag ? "verify" : "ready",
    flag: r.flag,
    worthKnowing: r.worth,
    retailer: r.retailer,
    productUrl: r.url,
    affiliate: { status: r.aff[0], network: r.aff[1], note: r.aff[2], joined: false },
    line: r.line,
    whyHeirloom: r.why,
    checks: buildChecks(r),
    madeIn: FACTS[r.id]?.madeIn ?? r.madeIn,
    warranty: FACTS[r.id]?.warranty ?? r.warranty,
    imageRights: r.imageRights,
    photo: undefined,
    isNew: r.isNew,
    objectType: legacyTag(r.id)?.objectType,
    rooms: legacyTag(r.id)?.rooms,
  };
  return piece;
});

// ───────────────────────────── Directory pieces ─────────────────────────────
//
// Pieces added by the daily directory workflow live in src/data/directory/pieces.json, one
// record per piece, each with its own sources and check date. The contract is
// docs/directory.md; `npm run check:directory` validates every record before a build.

/** Object type and rooms for a Wave 1 piece (a function so it's usable above, during RAW.map). */
function legacyTag(id: string): { objectType: string; rooms: string[] } | undefined {
  const v = (legacyTagsJson as unknown as Record<string, unknown>)[id];
  return v && typeof v === "object" ? (v as { objectType: string; rooms: string[] }) : undefined;
}

export const DIRECTORY_RECORDS = directoryRecords as unknown as DirectoryPieceRecord[];

function tierFor(price: string): Tier {
  const n = Number((price.match(/[\d,]+(?:\.\d+)?/) ?? ["0"])[0].replace(/,/g, ""));
  if (n >= 1500) return "premium";
  if (n >= 300) return "mid";
  return "accessible";
}

function directoryPiece(d: DirectoryPieceRecord): Piece {
  const kind = d.kind as Kind;
  const raw = { family: d.materialFamily, kind, tinned: d.tinned } as Raw;
  const facts: MakerFacts = d.warrantyStatus
    ? {
        madeIn: d.madeIn,
        warranty: d.warranty,
        w: d.warrantyStatus,
        reason:
          d.warrantyReason ??
          (d.warrantyStatus === "partial" ? `A ${d.warranty?.toLowerCase()}: real, but short for a piece meant to last generations.` : undefined),
        badge: d.warrantyBadge,
      }
    : { madeIn: d.madeIn, warranty: d.warranty, reason: d.warranty ? `${d.warranty}; length or terms not yet verified.` : undefined };
  const solid: StandardCheck =
    d.solidStatus === "unverified"
      ? { status: "unverified", reason: d.solidReason ?? "Material not yet verified." }
      : d.materialFamily === "other" && !d.solidReason
        ? { status: "unverified", reason: "Material not yet verified." }
        : { status: "pass", reason: d.solidReason ?? SOLID_REASON[d.materialFamily], badge: d.materialBadge };
  const checks: StandardChecks = {
    solid,
    repair: defaultRepair(raw),
    ages: defaultAges(raw),
    design: { status: "pass", reason: d.form, badge: d.periods?.length ? "Period pattern" : "Traditional form" },
    maker: makerCheck(facts),
  };
  if (kind === "hardware" && d.materialFamily === "cast-iron") {
    checks.solid = { status: "pass", reason: "The hardware is made from cast iron.", badge: d.materialBadge };
    checks.repair = { status: "unverified", reason: "Repair and parts support not yet verified." };
    checks.ages = { status: "unverified", reason: "The wear characteristics of the finish have not been verified." };
  }
  if (d.materialFamily === "other") {
    // A steel blade, stainless or not, is sharpened rather than replaced; other mixed-material
    // pieces wait until their repair and parts support is verified.
    checks.repair =
      kind === "blade"
        ? { status: "pass", reason: "A steel blade is sharpened for decades rather than replaced.", badge: "Re-sharpenable" }
        : { status: "unverified", reason: "Repair and parts support not yet verified." };
    checks.ages = { status: "unverified", reason: "Not yet verified." };
  }
  return {
    id: d.id,
    slug: d.slug ?? pieceSlug(d.maker.replace(/\s*\(.*\)/, ""), d.name),
    name: d.name,
    maker: d.maker,
    makerBase: d.makerBase,
    category: d.category,
    kind,
    tier: tierFor(d.price),
    price: d.price,
    priceNote: d.priceNote,
    material: d.material,
    materialFamily: d.materialFamily,
    status: d.flag ? "verify" : "ready",
    flag: d.flag ?? (d.availability === "discontinued" ? "Discontinued" : undefined),
    worthKnowing: d.worthKnowing ?? (d.availability === "limited" || d.availability === "discontinued" ? d.availabilityNote : undefined),
    retailer: d.retailer,
    productUrl: d.productUrl,
    affiliate: { status: d.affiliate ?? "none", joined: Boolean(d.affiliateUrl), url: d.affiliateUrl },
    line: d.line,
    whyHeirloom: d.why,
    checks,
    madeIn: d.madeIn,
    warranty: d.warranty,
    photo: d.photo ?? undefined,
    isNew: true,
    objectType: d.objectType,
    rooms: d.rooms,
    periods: d.periods,
    dimensions: d.dimensions,
    availability: d.availability,
    availabilityNote: d.availabilityNote,
    facts: d.facts,
    sources: d.sources,
    checkedAt: d.checkedAt,
  };
}

const DIRECTORY_PIECES = DIRECTORY_RECORDS.map(directoryPiece);

export const PIECES: Piece[] = [...WAVE1_PIECES, ...DIRECTORY_PIECES];

// A duplicate slug or id would silently shadow a page; fail the build instead.
{
  const seen = new Set<string>();
  for (const p of PIECES) {
    for (const key of [`id:${p.id}`, `slug:${p.slug}`]) {
      if (seen.has(key)) throw new Error(`Duplicate piece ${key} (src/data/pieces.ts or src/data/directory/pieces.json).`);
      seen.add(key);
    }
  }
}
