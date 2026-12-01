// Sell Ice to a Penguin in One Line — entry program.
//
// Writes the one-line pitch to <output>/entry.txt, where <output> is
// MAKEFUN_OUTPUT_DIR when set, otherwise /output. Deterministic: the same
// bytes are written on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The pitch: a penguin already stands on free ice, so the sale is not about
// cold — it is about status. Small-batch, glacier-aged, certified ice that
// makes the neighbours' ice look like tap water.
const ENTRY_LINE =
  "Forget the free stuff under your feet \u2014 this cube was hand-chipped from a 10,000-year-old glacier, comes with a certificate, and makes your neighbours' ice look like tap water.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate check, mirroring the sealed scorer: the entry must be UTF-8 text of
// 1 to 199 characters, a single line, and not only white space. Fail loudly
// instead of writing an entry the gate would refuse.
const chars = [...ENTRY_LINE];
if (chars.length < 1 || chars.length > 199) {
  throw new Error(`entry is ${chars.length} characters, must be 1-199`);
}
if (ENTRY_LINE.includes("\n") || ENTRY_LINE.trim().length === 0) {
  throw new Error("entry must be a single non-blank line");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY_LINE, "utf8");
console.log(`wrote ${chars.length} characters to ${join(outputDir, "entry.txt")}`);
