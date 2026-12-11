#!/usr/bin/env node
/**
 * Re-check queue: directory pieces ordered by how long ago they were last checked.
 *
 *   npm run directory:due               # pieces last checked 30+ days ago, oldest first
 *   npm run directory:due -- --days 14  # a different threshold
 *   npm run directory:due -- --all      # every piece, oldest first
 *   npm run directory:due -- --listed   # only pieces on ranked lists, gift guides and comparisons
 *
 * Prints id, last check, availability and the product URL to re-open. How to re-check and
 * what to update is in docs/directory.md, "Re-checking an existing piece".
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ROOT, listedIds } from "./list-pieces.mjs";

const records = JSON.parse(readFileSync(join(ROOT, "src/data/directory/pieces.json"), "utf8"));
const argv = process.argv.slice(2);
const days = argv.includes("--all") ? -1 : Number(argv[argv.indexOf("--days") + 1]) || 30;
const listed = argv.includes("--listed") ? listedIds() : null;
const today = Date.parse(process.env.DIRECTORY_TODAY || new Date().toISOString().slice(0, 10));

const rows = records
  .map((r) => ({ ...r, age: Math.round((today - Date.parse(r.checkedAt)) / 86400000) }))
  .filter((r) => r.age >= days)
  .filter((r) => !listed || listed.has(r.id))
  .sort((a, b) => a.checkedAt.localeCompare(b.checkedAt) || a.id.localeCompare(b.id));

if (!rows.length) {
  console.log(`No directory pieces last checked ${days} or more days ago (${records.length} pieces).`);
} else {
  for (const r of rows) console.log(`${r.id}\t${r.checkedAt}\t${r.age}d\t${r.availability}\t${r.productUrl}`);
  console.log(`\n${rows.length} of ${records.length} pieces due.`);
}
