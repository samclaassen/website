/**
 * Directory hubs: list pages built from piece data (makers, materials, rooms, object types,
 * architectural periods, and period × type). A hub is published only when it has at least the
 * minimum number of members set in src/data/directory/taxonomy.json, so thin pages never ship.
 * See docs/directory.md, "How hubs get their members".
 */
import taxonomyJson from "@/data/directory/taxonomy.json";
import makersJson from "@/data/directory/makers.json";
import guidesJson from "@/data/directory/guides.json";
import type { DirectoryGuideRecord, DirectoryMakerRecord } from "@/data/directory/types";
import type { Piece, MaterialFamily } from "./piece-types";
import { MATERIAL_LABEL } from "./piece-types";
import { PIECES, fullName, makers, parsePrice } from "./pieces";

export interface TaxonomyTerm {
  slug: string;
  label: string;
  title: string;
  intro: string;
  range?: string;
  plural?: string;
}

interface Taxonomy {
  minMembers: Record<"maker" | "material" | "room" | "type" | "period" | "periodType", number>;
  periods: TaxonomyTerm[];
  rooms: TaxonomyTerm[];
  types: TaxonomyTerm[];
}

export const TAXONOMY = taxonomyJson as Taxonomy;
export const MIN = TAXONOMY.minMembers;

export type HubKind = "maker" | "material" | "room" | "type" | "period" | "periodType";

export interface Hub {
  kind: HubKind;
  slug: string;
  path: string;
  label: string;
  /** H1: the question or list the page answers. */
  title: string;
  description: string;
  intro: string;
  members: Piece[];
  /** For period × type hubs. */
  parent?: { label: string; path: string };
}

export const HUB_INDEX: Record<Exclude<HubKind, "periodType">, { path: string; title: string; label: string }> = {
  maker: { path: "/makers", title: "Who makes them", label: "Makers" },
  material: { path: "/materials", title: "Pieces by material", label: "Materials" },
  room: { path: "/rooms", title: "Pieces by room", label: "Rooms" },
  type: { path: "/types", title: "Pieces by type", label: "Types" },
  period: { path: "/periods", title: "Hardware by architectural period", label: "Periods" },
};

function slugify(s: string) {
  return s
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/ø/gi, "o")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const MATERIAL_SLUG: Record<MaterialFamily, string> = {
  "cast-iron": "cast-iron",
  "enameled-cast-iron": "enameled-cast-iron",
  soapstone: "soapstone",
  forged: "forged-iron",
  "carbon-steel": "carbon-steel",
  copper: "copper",
  brass: "solid-brass",
  bronze: "bronze",
  hardwood: "hardwood",
  other: "other",
};

/** Lowest and highest listed US-dollar price among the members, for the answer line. */
export function priceSpan(pieces: Piece[]) {
  const nums: number[] = [];
  for (const p of pieces) {
    const pr = parsePrice(p.price);
    if (pr?.currency === "USD") nums.push(pr.low, ...(pr.high ? [pr.high] : []));
  }
  if (!nums.length) return null;
  const fmt = (n: number) => `$${n.toLocaleString("en-US", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 })}`;
  return { low: fmt(Math.min(...nums)), high: fmt(Math.max(...nums)) };
}

const count = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

function list(items: string[]) {
  if (items.length <= 1) return items.join("");
  if (items.length === 2) return `${items[0]} and ${items[1]}`;
  return `${items.slice(0, -1).join(", ")} and ${items.at(-1)}`;
}

/** The answer paragraph at the top of every hub, written only from member data. */
export function hubAnswer(hub: Hub) {
  const ms = hub.members;
  const makerNames = [...new Set(ms.map((p) => p.maker.replace(/\s*\(.*\)/, "")))];
  const span = priceSpan(ms);
  const families = [...new Set(ms.map((p) => MATERIAL_LABEL[p.materialFamily].toLowerCase()))].filter((f) => f !== "other & mixed");
  const parts: string[] = [];
  parts.push(
    `We have checked ${count(ms.length, "piece")} ${hub.kind === "maker" ? `by ${hub.label}` : `from ${count(makerNames.length, "maker")}`}` +
      (hub.kind === "maker" ? "" : makerNames.length <= 4 ? ` (${list(makerNames)})` : "") +
      ".",
  );
  if (span) parts.push(span.low === span.high ? `Listed at ${span.low}.` : `Listed prices run from ${span.low} to ${span.high}.`);
  if (hub.kind !== "material" && families.length) parts.push(`Materials: ${list(families.slice(0, 5))}.`);
  const verified = ms.filter((p) => p.checks.maker.status === "pass").length;
  if (verified) parts.push(`${count(verified, "piece")} ${verified === 1 ? "has" : "have"} a maker's guarantee of ten years or more.`);
  if (hub.kind === "period" || hub.kind === "periodType") {
    parts.push("Each one says which original or style it follows, with the source.");
  }
  return parts.join(" ");
}

function hub(kind: HubKind, slug: string, label: string, title: string, intro: string, members: Piece[], basePath: string): Hub {
  const path = `${basePath}/${slug}`;
  return {
    kind,
    slug,
    path,
    label,
    title,
    intro,
    members,
    description:
      kind === "maker"
        ? `${label}: ${count(members.length, "piece")} checked against the maker's own pages, with prices, dimensions and sources.`
        : `${title}: ${count(members.length, "piece")} checked against the makers' and sellers' own pages, with prices, dimensions and sources.`,
  };
}

export function makerHubs(): Hub[] {
  return makers()
    .filter((m) => m.pieces.length >= MIN.maker)
    .map((m) =>
      hub(
        "maker",
        m.slug,
        m.name,
        `${m.name}: ${count(m.pieces.length, "piece")} we've checked`,
        `What ${m.name}${m.base ? `, based in ${m.base},` : ""} makes that meets our standard, with prices, materials and what we could and couldn't verify.`,
        m.pieces,
        "/makers",
      ),
    );
}

export function materialHubs(): Hub[] {
  const fams = [...new Set(PIECES.map((p) => p.materialFamily))].filter((f) => f !== "other");
  return fams
    .map((f) => {
      const members = PIECES.filter((p) => p.materialFamily === f);
      const label = MATERIAL_LABEL[f];
      return hub("material", MATERIAL_SLUG[f], label, `${label} pieces built to last`, `Every ${label.toLowerCase()} piece we've checked, across the hearth, the kitchen and the door.`, members, "/materials");
    })
    .filter((h) => h.members.length >= MIN.material);
}

export function roomHubs(): Hub[] {
  return TAXONOMY.rooms
    .map((t) => hub("room", t.slug, t.label, t.title, t.intro, PIECES.filter((p) => p.rooms?.includes(t.slug)), "/rooms"))
    .filter((h) => h.members.length >= MIN.room);
}

export function typeHubs(): Hub[] {
  return TAXONOMY.types
    .map((t) => hub("type", t.slug, t.label, t.title, t.intro, PIECES.filter((p) => p.objectType === t.slug), "/types"))
    .filter((h) => h.members.length >= MIN.type);
}

export function periodHubs(): Hub[] {
  return TAXONOMY.periods
    .map((t) => {
      const h = hub("period", t.slug, t.label, t.title, t.intro, PIECES.filter((p) => p.periods?.some((x) => x.period === t.slug)), "/periods");
      return h;
    })
    .filter((h) => h.members.length >= MIN.period);
}

/** Period × object type, e.g. /periods/victorian/interior-door-sets. */
export function periodTypeHubs(): Hub[] {
  const out: Hub[] = [];
  for (const period of periodHubs()) {
    const term = TAXONOMY.periods.find((t) => t.slug === period.slug)!;
    for (const t of TAXONOMY.types) {
      const members = period.members.filter((p) => p.objectType === t.slug);
      if (members.length < MIN.periodType) continue;
      const label = `${term.label} ${t.plural ?? t.label.toLowerCase()}`;
      out.push({
        ...hub("periodType", `${period.slug}/${t.slug}`, label, `${term.label} ${t.plural ?? t.label.toLowerCase()} still made today`, `${t.label} for ${term.label} houses${term.range ? ` (${term.range})` : ""}, each tied to the original or style it follows.`, members, "/periods"),
        parent: { label: term.label, path: period.path },
      });
    }
  }
  return out;
}

export function allHubs(): Hub[] {
  return [...makerHubs(), ...materialHubs(), ...roomHubs(), ...typeHubs(), ...periodHubs(), ...periodTypeHubs()];
}

export function hubsByKind(kind: HubKind): Hub[] {
  switch (kind) {
    case "maker":
      return makerHubs();
    case "material":
      return materialHubs();
    case "room":
      return roomHubs();
    case "type":
      return typeHubs();
    case "period":
      return periodHubs();
    case "periodType":
      return periodTypeHubs();
  }
}

export function getHub(kind: HubKind, slug: string) {
  return hubsByKind(kind).find((h) => h.slug === slug);
}

/** Published hubs a piece belongs to, for links on its page. */
export function hubsForPiece(p: Piece) {
  return allHubs().filter((h) => h.kind !== "periodType" && h.members.some((m) => m.id === p.id));
}

export function termLabel(kind: "period" | "room" | "type", slug: string) {
  const list = kind === "period" ? TAXONOMY.periods : kind === "room" ? TAXONOMY.rooms : TAXONOMY.types;
  return list.find((t) => t.slug === slug)?.label ?? slug;
}

export const MAKER_PROFILES = makersJson as unknown as DirectoryMakerRecord[];
export const GUIDES = guidesJson as unknown as DirectoryGuideRecord[];
export const GUIDES_PATH = "/guides";

export function makerProfile(name: string) {
  return MAKER_PROFILES.find((m) => m.name === name);
}

export function getGuide(slug: string) {
  return GUIDES.find((g) => g.slug === slug);
}

export function makerSlug(name: string) {
  return slugify(name);
}

export { fullName };
