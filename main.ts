// The Router's Alibi — make.fun bounty u-adzinsyariif-the-router-s-alibi-28df300e
//
// Writes one funny line, spoken in the voice of a WiFi router explaining
// why it dropped the connection at exactly the wrong moment, to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
//
// Node 22, standard library only. Deterministic: the same line every run,
// no network, no model call, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The router's alibi, revised: it panicked and claims self-defence, then
// throws the microwave under the bus — a flimsier, funnier excuse than
// "I did you a favour", with the turn landing in the last sentence.
const LINE =
  "I didn't drop your call — I saw your boss join and panicked. It was self-defence, honestly. Ask the microwave, it saw everything.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

// Enforce the bounty gate ourselves before writing: UTF-8 text, 1-140
// characters, not only whitespace, a single line.
const chars = [...LINE].length;
if (chars < 1 || chars > 140) {
  throw new Error(`gate: line is ${chars} characters, must be 1-140`);
}
if (LINE.trim().length === 0) {
  throw new Error("gate: line is blank");
}
if (LINE.includes("\n")) {
  throw new Error("gate: line must be a single line");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE, "utf8");
console.log(`wrote ${chars} characters to ${outFile}`);
