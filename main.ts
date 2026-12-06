// Indonesia in One Line
// make.fun bounty: u-rainaaprilia-indonesia-in-one-line-13ce195d
// Writes exactly one line (177 characters) to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Come for sunrise over Bromo's sea of sand, stay for rendang in Padang, and leave knowing that in Indonesia, strangers feed you like family before they've even learned your name.";

// The bounty allows at most 280 UTF-8 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 280 || LINE.trim().length === 0) {
  throw new Error(`Entry line is ${LINE.length} characters; must be 1-280.`);
}

// Verified locally: writes exactly 177 characters, one line, no trailing newline.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
