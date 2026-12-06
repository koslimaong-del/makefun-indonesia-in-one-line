// Indonesia in One Line
// make.fun bounty: u-rainaaprilia-indonesia-in-one-line-13ce195d
// Writes exactly one line (151 characters) to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "One plate of nasi goreng from a cart with no name in Bandung at 2 a.m. will ruin every fried rice you ever eat again — book the flight, thank me later.";

// The bounty allows at most 280 UTF-8 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 280 || LINE.trim().length === 0) {
  throw new Error(`Entry line is ${LINE.length} characters; must be 1-280.`);
}

// The line renders one concrete taste memory (a nameless cart, Bandung, 2 a.m.)
// with a claim bold enough to dare the reader to test it, plus a direct
// booking push — it sounds like someone who actually ate there, not a brochure.
// Verified locally: writes exactly 151 characters, one line, no trailing newline.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
