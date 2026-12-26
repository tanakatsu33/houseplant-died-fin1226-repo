// make.fun entry: "My Houseplant Died, One Sentence: Its Funniest Excuse".
// Writes the sentence below to <MAKEFUN_OUTPUT_DIR or /output>/entry.txt as UTF-8, with no trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY: string =
  "Your plant-sitter came twice, watered my plastic cousin in the hallway both times, and left me a coaster saying 'stay hydrated' — I obeyed in spirit, which is now also what I am.";

const MAX_CHARS = 200;
// CR, LF, VT, FF, NEL, LINE SEPARATOR, PARAGRAPH SEPARATOR.
const LINE_BREAK = /[\r\n\v\f\u0085\u2028\u2029]/;

/** Mirror the contest gate: 1..200 Unicode code points, single line. */
function assertValidEntry(text: string): void {
  const chars = [...text].length; // code points, not UTF-16 units
  if (chars === 0) {
    throw new Error("Entry is empty.");
  }
  if (chars > MAX_CHARS) {
    throw new Error(`Entry is ${chars} characters; the limit is ${MAX_CHARS}.`);
  }
  if (LINE_BREAK.test(text)) {
    throw new Error("Entry must be a single line (found a line break).");
  }
}

assertValidEntry(ENTRY);

// An empty MAKEFUN_OUTPUT_DIR counts as unset.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, { encoding: "utf8" });
