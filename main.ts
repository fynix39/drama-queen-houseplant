// Drama Queen Houseplant — make.fun entry
// Writes one dramatic line in the voice of a neglected houseplant to
// /output/entry.txt. Node 22+, standard library only, no network, no reads
// outside this repository. Deterministic: the same bytes every run.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "You watered the succulent. The succulent. The one plant on this shelf evolution built to survive a drought, and you chose it over me.";

const OUT = "/output/entry.txt";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters,
// not only white space. (The tie-break also counts bytes, so the byte
// length is checked too — for this pure-ASCII line the two agree.)
const MIN_CHARS = 1;
const MAX_CHARS = 140;
const chars = [...LINE].length;
const bytes = Buffer.byteLength(LINE, "utf8");
if (chars < MIN_CHARS || chars > MAX_CHARS) {
  throw new Error(`line is ${chars} characters, outside the 1-140 gate`);
}
if (bytes < MIN_CHARS || bytes > MAX_CHARS) {
  throw new Error(`line is ${bytes} bytes, outside the 1-140 byte gate`);
}
if (LINE.trim().length === 0) {
  throw new Error("line is only white space");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUT, LINE, "utf8");

// Verify read-back: the file must hold exactly the line, byte for byte.
const back = readFileSync(OUT, "utf8");
if (back !== LINE) {
  throw new Error("read-back mismatch: entry.txt does not hold the line");
}
console.log(`wrote ${back.length} chars (${Buffer.byteLength(back, "utf8")} bytes) to ${OUT}`);
