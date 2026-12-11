#!/usr/bin/env node
/**
 * Prices quoted in list and comparison copy that no longer match a piece record.
 *
 *   npm run check:prices
 *
 * For every pick (`id` + `verdict`) in src/data/lists and every comparison, each "$N" or "£N" in the
 * verdict must appear in that piece's `price` or `priceNote`. Other amounts in answers, FAQs and guide
 * text are listed when they match no piece's price at all, so a person can check them; round figures
 * like budgets ("under $100") show up there too and are fine.
 *
 * Exits 1 when a verdict quotes a price its piece doesn't have. Run it after editing a list or
 * re-checking a listed piece (docs/directory.md).
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ROOT, copyFiles } from "./list-pieces.mjs";

const pieces = new Map(JSON.parse(readFileSync(join(ROOT, "src/data/directory/pieces.json"), "utf8")).map((r) => [r.id, r]));
const amounts = (s) => [...String(s ?? "").matchAll(/[$£]\s?([\d,]+(?:\.\d+)?)/g)].map((m) => Number(m[1].replace(/,/g, "")).toFixed(2));
const allPrices = new Set([...pieces.values()].flatMap((r) => [...amounts(r.price), ...amounts(r.priceNote)]));
// Common round figures used as budgets and bands, never as a piece's price.
const ROUND = new Set(["10.00", "20.00", "25.00", "30.00", "50.00", "100.00", "250.00", "300.00", "400.00", "500.00"]);

let errors = 0;
const notes = [];
for (const f of copyFiles()) {
  const s = readFileSync(join(ROOT, f), "utf8");
  const pickRe = /id: "(D\d+)",\s*\n\s*label: "[^"]*",\s*\n\s*verdict:\s*\n?\s*"((?:[^"\\]|\\.)*)"/g;
  for (const m of s.matchAll(pickRe)) {
    const [, id, verdict] = m;
    const p = pieces.get(id);
    if (!p) {
      console.error(`error  ${f}: unknown piece ${id}`);
      errors++;
      continue;
    }
    const have = new Set([...amounts(p.price), ...amounts(p.priceNote)]);
    for (const a of amounts(verdict)) {
      if (!have.has(a)) {
        console.error(`error  ${f}: ${id} verdict quotes $${a}, but the record says ${JSON.stringify(p.price)}`);
        errors++;
      }
    }
  }
  for (const m of s.matchAll(/[$£]\s?[\d,]+(?:\.\d+)?/g)) {
    const a = Number(m[0].slice(1).trim().replace(/,/g, "")).toFixed(2);
    if (allPrices.has(a) || ROUND.has(a)) continue;
    const line = s.slice(0, m.index).split("\n").length;
    notes.push(`check  ${f}:${line}: ${m[0]} matches no piece price: …${s.slice(Math.max(0, m.index - 60), m.index + 30).replace(/\s+/g, " ")}…`);
  }
}
for (const n of notes) console.log(n);
console.log(`\ncheck-prices: ${errors} error(s), ${notes.length} amount(s) to eyeball.`);
process.exit(errors ? 1 : 0);
