#!/usr/bin/env node
/**
 * Directory quality gate. Runs before every build (`npm run build`) and on its own:
 *
 *   npm run check:directory              # validate; exit 1 on any error
 *   npm run check:directory -- --hubs    # also print hub member counts
 *
 * Fails on: missing required fields, missing or malformed sources and check dates, future
 * dates, unknown taxonomy slugs, period fits without a sourced basis, photos without a full
 * credit and rights record, duplicate ids/slugs/product URLs, near-duplicate entries (same
 * maker, near-identical name) and near-duplicate copy (a "why" or fact that repeats another
 * piece), and records that docs/directory-backlog.md doesn't mark as live.
 *
 * The contract this enforces is docs/directory.md.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => readFileSync(join(ROOT, p), "utf8");
const json = (p) => JSON.parse(read(p));

const args = new Set(process.argv.slice(2));
const TODAY = process.env.DIRECTORY_TODAY || new Date().toISOString().slice(0, 10);

const records = json("src/data/directory/pieces.json");
const taxonomy = json("src/data/directory/taxonomy.json");
const legacyTags = json("src/data/directory/legacy-tags.json");
const wave1Src = read("src/data/pieces.ts");
const backlog = read("docs/directory-backlog.md");

const errors = [];
const warnings = [];
const err = (id, msg) => errors.push(`${id}: ${msg}`);
const warn = (id, msg) => warnings.push(`${id}: ${msg}`);

const PERIODS = new Set(taxonomy.periods.map((t) => t.slug));
const ROOMS = new Set(taxonomy.rooms.map((t) => t.slug));
const TYPES = new Set(taxonomy.types.map((t) => t.slug));
const FAMILIES = new Set(["cast-iron", "enameled-cast-iron", "soapstone", "forged", "carbon-steel", "copper", "brass", "bronze", "hardwood", "other"]);
const CATEGORIES = new Set(["hearth", "kitchen", "hardware"]);
const KINDS = new Set(["cookware", "stove", "blade", "tool", "hardware", "board"]);
const AVAILABILITY = new Set(["in-production", "made-to-order", "limited", "discontinued"]);
const AFFILIATE = new Set(["confirmed", "likely", "amazon", "none"]);
const OPEN_BASES = new Set(["public-domain", "cc0", "cc-by", "unsplash-license", "pexels-license"]);
const PRODUCT_BASES = new Set(["maker-permission", "affiliate-program", "press-kit", "own-photo"]);
const ISO = /^\d{4}-\d{2}-\d{2}$/;

const REQUIRED_STRINGS = [
  "id", "name", "maker", "retailer", "category", "kind", "objectType", "material", "materialFamily",
  "materialBadge", "dimensions", "price", "availability", "availabilityNote", "productUrl", "line", "why",
  "form", "checkedAt", "addedAt",
];

const isUrl = (u) => typeof u === "string" && /^https:\/\/[^\s]+$/.test(u);
const isDate = (d) => typeof d === "string" && ISO.test(d) && !Number.isNaN(Date.parse(d));

// ── Slugs, the same way src/data/pieces.ts derives them ──
function slugify(s) {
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
function pieceSlug(maker, name) {
  const m = slugify(maker).split("-");
  const n = slugify(name).split("-");
  let k = Math.min(m.length, n.length);
  while (k > 0 && m.slice(-k).join("-") !== n.slice(0, k).join("-")) k--;
  return [...m, ...n.slice(k)].join("-");
}

// ── Text similarity for near-duplicate detection ──
const STOP = new Set("a an the and or of in on for with to by from is it its at as this that inch inches in. x".split(" "));
const words = (s) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9/ ]+/g, " ")
    .split(/\s+/)
    .filter((w) => w && !STOP.has(w))
    .map((w) => (w.length > 3 && w.endsWith("s") && !w.endsWith("ss") ? w.slice(0, -1) : w));
const jaccard = (a, b) => {
  const A = new Set(a), B = new Set(b);
  const inter = [...A].filter((x) => B.has(x)).length;
  return inter / (A.size + B.size - inter || 1);
};
const shingles = (s, n = 4) => {
  const w = words(s);
  const out = [];
  for (let i = 0; i + n <= w.length; i++) out.push(w.slice(i, i + n).join(" "));
  return out.length ? out : [w.join(" ")];
};

// ── Wave 1 pieces (src/data/pieces.ts), for collisions ──
const wave1 = [];
for (const m of wave1Src.matchAll(/id: "([HKW]\d+)", name: "((?:[^"\\]|\\.)*)", maker: "((?:[^"\\]|\\.)*)"[\s\S]*?url: "([^"]+)"/g)) {
  const name = m[2].replace(/\\"/g, '"');
  wave1.push({ id: m[1], name, maker: m[3], url: m[4], slug: pieceSlug(m[3].replace(/\s*\(.*\)/, ""), name) });
}
const wave1Ids = new Set(wave1.map(({ id }) => id));
for (const id of wave1Ids) {
  if (!Object.hasOwn(legacyTags, id)) err(`wave1 ${id}`, "missing legacy tags");
}
for (const [id, t] of Object.entries(legacyTags)) {
  if (id.startsWith("_")) continue;
  if (!wave1Ids.has(id)) err(`legacy-tags ${id}`, "no matching Wave 1 piece found");
  if (!TYPES.has(t.objectType)) err(`legacy-tags ${id}`, `unknown objectType "${t.objectType}"`);
  for (const r of t.rooms ?? []) if (!ROOMS.has(r)) err(`legacy-tags ${id}`, `unknown room "${r}"`);
}

// ── Backlog rows: | # | id | type | working title | status | ──
const backlogRows = [];
for (const line of backlog.split("\n")) {
  const cells = line.split("|").map((c) => c.trim());
  if (cells.length < 7 || !/^\d+$/.test(cells[1])) continue;
  backlogRows.push({ n: Number(cells[1]), id: cells[2], type: cells[3], title: cells[4], status: cells[5] });
}
const backlogById = new Map(backlogRows.filter((r) => r.id && r.id !== "-").map((r) => [r.id, r]));

// ── Validate each record ──
const seen = { id: new Map(), slug: new Map(), url: new Map() };
for (const w of wave1) {
  seen.id.set(w.id, w.id);
  seen.slug.set(w.slug, w.id);
  seen.url.set(w.url.replace(/\/$/, ""), w.id);
}

for (const r of records) {
  const id = r.id ?? "(no id)";
  for (const k of REQUIRED_STRINGS) {
    if (typeof r[k] !== "string" || !r[k].trim()) err(id, `missing required field "${k}"`);
  }
  if (r.id && !/^D\d{3,}$/.test(r.id)) err(id, `id must be "D" + 3 or more digits`);
  if (r.category && !CATEGORIES.has(r.category)) err(id, `unknown category "${r.category}"`);
  if (r.kind && !KINDS.has(r.kind)) err(id, `unknown kind "${r.kind}"`);
  if (r.objectType && !TYPES.has(r.objectType)) err(id, `unknown objectType "${r.objectType}" (add it to taxonomy.json first)`);
  if (!Array.isArray(r.rooms) || r.rooms.length === 0) err(id, "rooms must list at least one room");
  else for (const room of r.rooms) if (!ROOMS.has(room)) err(id, `unknown room "${room}"`);
  if (r.materialFamily && !FAMILIES.has(r.materialFamily)) err(id, `unknown materialFamily "${r.materialFamily}"`);
  if (r.materialFamily === "other" && !r.solidReason) err(id, `materialFamily "other" needs a solidReason saying what it is made of`);
  if (r.availability && !AVAILABILITY.has(r.availability)) err(id, `unknown availability "${r.availability}"`);
  if (r.affiliate && !AFFILIATE.has(r.affiliate)) err(id, `unknown affiliate status "${r.affiliate}"`);
  if (r.affiliateUrl !== undefined) {
    if (typeof r.affiliateUrl !== "string" || !/^https:\/\//.test(r.affiliateUrl)) err(id, "affiliateUrl must be an https URL");
    if (r.affiliate !== "confirmed") err(id, `affiliateUrl is set, so affiliate must be "confirmed" (is "${r.affiliate ?? "none"}")`);
  }
  if (r.warrantyStatus && !["pass", "partial"].includes(r.warrantyStatus)) err(id, `warrantyStatus must be "pass" or "partial"`);
  if (r.warrantyStatus && !r.warranty) err(id, "warrantyStatus set without the warranty text");
  if (typeof r.price === "string" && !/[$£€]\s?\d/.test(r.price)) err(id, `price "${r.price}" must be a listed price with currency; if there is none, the piece isn't ready`);

  // Dates
  for (const k of ["checkedAt", "addedAt"]) {
    if (r[k] && !isDate(r[k])) err(id, `${k} must be YYYY-MM-DD`);
    else if (r[k] && r[k] > TODAY) err(id, `${k} ${r[k]} is in the future`);
  }

  // Sources
  if (!isUrl(r.productUrl)) err(id, "productUrl must be an https URL");
  if (!Array.isArray(r.sources) || r.sources.length === 0) err(id, "at least one source is required");
  else {
    for (const s of r.sources) {
      if (!isUrl(s.url)) err(id, `source URL "${s.url}" must be https`);
      if (!s.label) err(id, `source ${s.url} needs a label`);
      if (!isDate(s.checkedAt)) err(id, `source ${s.url} needs checkedAt (YYYY-MM-DD)`);
      else if (s.checkedAt > TODAY) err(id, `source ${s.url} checkedAt is in the future`);
    }
    const urls = r.sources.map((s) => s.url.split(/[?#]/)[0].replace(/(\.json|\.js)$/, "").replace(/\/$/, ""));
    if (r.productUrl && !urls.includes(r.productUrl.split(/[?#]/)[0].replace(/\/$/, ""))) err(id, "the productUrl must also be listed as a source");
    const newest = r.sources.map((s) => s.checkedAt).filter(isDate).sort().at(-1);
    if (newest && r.checkedAt && newest !== r.checkedAt) err(id, `checkedAt (${r.checkedAt}) must equal the newest source check (${newest})`);
  }

  // Facts
  if (!Array.isArray(r.facts) || r.facts.length < 2) err(id, "at least two facts are required");
  else for (const f of r.facts) if (typeof f !== "string" || f.trim().length < 15) err(id, `fact too short: "${f}"`);

  // Periods
  if (r.periods !== undefined) {
    if (!Array.isArray(r.periods)) err(id, "periods must be an array");
    else
      for (const p of r.periods) {
        if (!PERIODS.has(p.period)) err(id, `unknown period "${p.period}"`);
        if (!p.basis || p.basis.length < 20) err(id, `period "${p.period}" needs a basis sentence`);
        if (!isUrl(p.sourceUrl)) err(id, `period "${p.period}" needs an https sourceUrl`);
        else if (!(r.sources ?? []).some((s) => s.url.split("#")[0] === p.sourceUrl.split("#")[0])) err(id, `period "${p.period}" sourceUrl must also be listed in sources`);
      }
  }

  // Image
  if (r.photo) {
    const ph = r.photo;
    for (const k of ["src", "alt", "credit", "sourceUrl", "rightsBasis", "dateCleared"]) if (!ph[k]) err(id, `photo is missing "${k}"`);
    if (ph.rightsBasis && !OPEN_BASES.has(ph.rightsBasis) && !PRODUCT_BASES.has(ph.rightsBasis)) err(id, `photo rightsBasis "${ph.rightsBasis}" is not allowed`);
    if (OPEN_BASES.has(ph.rightsBasis)) err(id, "a piece photo must show the exact piece (maker-permission, affiliate-program, press-kit or own-photo); open-licence images belong in src/data/image-library.ts");
    if (ph.rightsBasis === "maker-permission" && !ph.permissionRef) err(id, `maker-permission photos need permissionRef (where the written permission is filed)`);
    if (ph.src && !ph.src.startsWith("/")) warn(id, "photo src is remote; prefer a local file under public/");
  }

  // Uniqueness and near-duplicates
  const slug = r.slug ?? (r.maker && r.name ? pieceSlug(r.maker.replace(/\s*\(.*\)/, ""), r.name) : null);
  const url = r.productUrl?.replace(/\/$/, "");
  for (const [k, v] of [["id", r.id], ["slug", slug], ["url", url]]) {
    if (!v) continue;
    if (seen[k].has(v)) err(id, `duplicate ${k} "${v}" (also ${seen[k].get(v)})`);
    else seen[k].set(v, id);
  }

  // Backlog
  const row = backlogById.get(r.id);
  if (!row) err(id, "not in docs/directory-backlog.md (add a row with this id)");
  else if (row.status !== "live") err(id, `backlog row #${row.n} says "${row.status}"; set it to "live" when the record ships`);

  // Staleness (warning only)
  if (isDate(r.checkedAt)) {
    const days = (Date.parse(TODAY) - Date.parse(r.checkedAt)) / 86400000;
    if (days > 90) warn(id, `last checked ${r.checkedAt} (${Math.round(days)} days ago); re-check it`);
  }
}

// Near-duplicate entries: same maker, near-identical name (records and Wave 1).
const all = [...wave1.map((w) => ({ id: w.id, maker: w.maker, name: w.name })), ...records];
for (let i = 0; i < all.length; i++) {
  for (let j = i + 1; j < all.length; j++) {
    const a = all[i], b = all[j];
    if (!a.name || !b.name || a.maker !== b.maker) continue;
    if (!a.id.startsWith("D") && !b.id.startsWith("D")) continue;
    const sim = jaccard(words(a.name), words(b.name));
    if (sim >= 0.8) err(`${a.id}/${b.id}`, `near-duplicate entries ("${a.name}" vs "${b.name}", similarity ${sim.toFixed(2)}); merge them or make the difference explicit in the name`);
  }
}

// Near-duplicate copy: a "why" or a fact that repeats another record's.
const texts = [];
for (const r of records) {
  if (r.why) texts.push({ id: r.id, field: "why", text: r.why });
  for (const f of r.facts ?? []) texts.push({ id: r.id, field: "fact", text: f });
}
for (let i = 0; i < texts.length; i++) {
  for (let j = i + 1; j < texts.length; j++) {
    const a = texts[i], b = texts[j];
    if (a.id === b.id) continue;
    const sim = jaccard(shingles(a.text), shingles(b.text));
    if (sim >= 0.5) err(`${a.id}/${b.id}`, `near-duplicate ${a.field}/${b.field} copy (similarity ${sim.toFixed(2)}): "${a.text.slice(0, 70)}…"`);
  }
}

// ── Maker profiles and guides ──
function checkSources(id, rec) {
  if (!Array.isArray(rec.sources) || rec.sources.length === 0) return err(id, "at least one source is required");
  for (const s of rec.sources) {
    if (!isUrl(s.url)) err(id, `source URL "${s.url}" must be https`);
    if (!s.label) err(id, `source ${s.url} needs a label`);
    if (!isDate(s.checkedAt) || s.checkedAt > TODAY) err(id, `source ${s.url} needs a past or present checkedAt (YYYY-MM-DD)`);
  }
  const newest = rec.sources.map((s) => s.checkedAt).filter(isDate).sort().at(-1);
  if (!isDate(rec.checkedAt) || rec.checkedAt > TODAY) err(id, "checkedAt must be a past or present YYYY-MM-DD date");
  else if (newest && newest !== rec.checkedAt) err(id, `checkedAt (${rec.checkedAt}) must equal the newest source check (${newest})`);
  if (!isDate(rec.addedAt)) err(id, "addedAt must be YYYY-MM-DD");
}

const makerProfiles = json("src/data/directory/makers.json");
const makerNames = new Set([...wave1.map((w) => w.maker), ...records.map((r) => r.maker)]);
const seenMakers = new Set();
for (const m of makerProfiles) {
  const id = `maker ${m.name}`;
  if (!m.name || !makerNames.has(m.name)) err(id, "name must match the maker field on at least one piece exactly");
  if (seenMakers.has(m.name)) err(id, "duplicate maker profile");
  seenMakers.add(m.name);
  if (!m.about || m.about.length < 60) err(id, "about must be 2–3 sentences");
  if (!Array.isArray(m.facts) || m.facts.length < 2) err(id, "at least two facts are required");
  checkSources(id, m);
  const row = backlogRows.find((r) => r.type === "maker" && r.title.startsWith(`${m.name}:`));
  if (!row) err(id, `no "maker" row in docs/directory-backlog.md titled "${m.name}: …"`);
  else if (row.status !== "live") err(id, `backlog row #${row.n} must be "live"`);
}

const guides = json("src/data/directory/guides.json");
const pieceIds = new Set([...wave1.map((w) => w.id), ...records.map((r) => r.id)]);
const seenGuides = new Set();
for (const g of guides) {
  const id = `guide ${g.slug}`;
  if (!g.slug || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(g.slug)) err(id, "slug must be lowercase words joined by hyphens");
  if (seenGuides.has(g.slug)) err(id, "duplicate guide slug");
  seenGuides.add(g.slug);
  if (!["period-guide", "care-question"].includes(g.kind)) err(id, `kind must be "period-guide" or "care-question"`);
  if (!g.question || !g.question.trim().endsWith("?")) err(id, "question must be phrased as a question");
  if (!g.answer || g.answer.length < 120) err(id, "answer must be 2–4 sentences");
  if (!Array.isArray(g.sections) || g.sections.length === 0) err(id, "at least one section is required");
  for (const s of g.sections ?? []) {
    if (!s.heading) err(id, "every section needs a heading");
    for (const r of s.rows ?? []) {
      if (!isUrl(r.sourceUrl) || !r.sourceLabel) err(id, `row "${r.label}" needs an https sourceUrl and sourceLabel`);
      else if (!(g.sources ?? []).some((x) => x.url.split("#")[0] === r.sourceUrl.split("#")[0])) err(id, `row "${r.label}" sourceUrl must also be in sources`);
    }
  }
  for (const pid of g.pieces ?? []) if (!pieceIds.has(pid)) err(id, `unknown piece id "${pid}"`);
  for (const p of g.periods ?? []) if (!PERIODS.has(p)) err(id, `unknown period "${p}"`);
  if (g.kind === "period-guide" && !(g.periods ?? []).length) err(id, "period guides must list the periods they cover");
  checkSources(id, g);
  const row = backlogRows.find((r) => (r.type === g.kind) && r.title.trim() === g.question.trim());
  if (!row) err(id, `no "${g.kind}" row in docs/directory-backlog.md with this exact question as the title`);
  else if (row.status !== "live") err(id, `backlog row #${row.n} must be "live"`);
}
for (let i = 0; i < guides.length; i++)
  for (let j = i + 1; j < guides.length; j++) {
    const sim = jaccard(shingles(guides[i].answer), shingles(guides[j].answer));
    if (sim >= 0.5) err(`guide ${guides[i].slug}/${guides[j].slug}`, `near-duplicate answers (similarity ${sim.toFixed(2)})`);
  }

// Live backlog rows that claim a piece id must exist.
const recordIds = new Set(records.map((r) => r.id));
for (const row of backlogRows) {
  if (row.status === "live" && /^D\d+$/.test(row.id) && !recordIds.has(row.id)) err(`backlog #${row.n}`, `marked live but ${row.id} is not in src/data/directory/pieces.json`);
  if (!["planned", "live", "in-progress"].includes(row.status) && !row.status.startsWith("skipped:")) err(`backlog #${row.n}`, `status must be planned, in-progress, live or "skipped: reason" (got "${row.status}")`);
}

// ── Hub counts (informational) ──
if (args.has("--hubs")) {
  const min = taxonomy.minMembers;
  const tally = (key, get) => {
    const m = new Map();
    const add = (v) => m.set(v, (m.get(v) ?? 0) + 1);
    for (const [id, t] of Object.entries(legacyTags)) if (!id.startsWith("_")) [].concat(get({ ...t, id }) ?? []).forEach(add);
    for (const r of records) [].concat(get(r) ?? []).forEach(add);
    console.log(`\n${key} (min ${min[key]}):`);
    for (const [k, v] of [...m.entries()].sort((a, b) => b[1] - a[1])) console.log(`  ${v >= min[key] ? "hub " : "    "}${String(v).padStart(3)}  ${k}`);
  };
  tally("type", (r) => r.objectType);
  tally("room", (r) => r.rooms);
  tally("period", (r) => (r.periods ?? []).map((p) => p.period));
}

for (const w of warnings) console.warn(`warning  ${w}`);
if (errors.length) {
  for (const e of errors) console.error(`error    ${e}`);
  console.error(`\ncheck-directory: ${errors.length} error(s) in ${records.length} directory records. See docs/directory.md.`);
  process.exit(1);
}
console.log(`check-directory: ${records.length} directory records and ${wave1.length} Wave 1 pieces OK (${warnings.length} warning(s)).`);
