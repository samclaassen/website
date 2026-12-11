/**
 * Piece ids referenced by the ranked lists, gift guides and comparisons, read from their source
 * files. Shared by scripts/check-prices.mjs and scripts/directory-due.mjs.
 */
import { readFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");

/** The data files that quote pieces: src/data/lists/*.ts and src/data/compare/*.ts (not types). */
export function copyFiles() {
  const out = [];
  for (const dir of ["src/data/lists", "src/data/compare"]) {
    for (const f of readdirSync(join(ROOT, dir))) {
      if (f.endsWith(".ts") && f !== "types.ts" && f !== "index.ts") out.push(join(dir, f));
    }
  }
  return out;
}

/** Every "D123"-style id mentioned in those files. */
export function listedIds() {
  const ids = new Set();
  for (const f of copyFiles()) {
    const s = readFileSync(join(ROOT, f), "utf8");
    for (const m of s.matchAll(/"(D\d{3,})"/g)) ids.add(m[1]);
  }
  return ids;
}
