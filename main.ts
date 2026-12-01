// food-combo-20261201 — make.fun entry
// "Defend Your Weirdest Food Combo in One Line"
// (u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870)
//
// The program writes one original sentence defending a strange food
// pairing to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Node 22 stdlib only: no network, no randomness, no secrets.
// The output is a fixed string, so every run is byte-identical.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one tight sentence (151 characters, verified below by
// the gate check, which counts Unicode code points, not UTF-16 units).
// Combo: sambal on vanilla ice cream — an original pairing, defended
// with a concrete reason (cold cream tames the chili's heat while the
// heat makes the vanilla taste richer) and a wink at the end.
const ENTRY =
  "Sambal on vanilla ice cream works because the cold cream tames the chili fire while the heat makes the vanilla taste richer, like a dare that pays off.";

// Gate: the entry must be UTF-8 text of 1 to 199 characters,
// not only white space.
const length = [...ENTRY].length;
if (length < 1 || length > 199) {
  throw new Error(`entry length ${length} is outside the 1-199 gate`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only white space");
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
console.log(`wrote ${length} characters to ${outPath}`);
