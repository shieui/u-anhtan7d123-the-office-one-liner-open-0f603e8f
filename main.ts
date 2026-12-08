import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "The printer on the third floor has been 'temporarily out of service' since 2019, making it the longest-serving employee in the building.";
const OUT = "/output/entry.txt";

// Strict input validation: the entry must be exactly one short office joke.
if (LINE.length === 0 || LINE.length > 280) {
  throw new Error(`joke line must be 1-280 chars, got ${LINE.length}`);
}
if (/[\n\r]/.test(LINE)) {
  throw new Error("joke line must be a single line");
}
if (/[\u0000-\u001f]/.test(LINE)) {
  throw new Error("joke line must contain no control characters");
}
if (!LINE.endsWith(".")) {
  throw new Error("joke line must end with a period");
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUT, LINE, "utf8");

// Read-back byte-identity verify: the file on disk must be byte-identical
// to the validated joke line, with no trailing newline or extra bytes.
const back = readFileSync(OUT);
if (!back.equals(Buffer.from(LINE, "utf8"))) {
  throw new Error("read-back verify failed: /output/entry.txt differs from the joke line");
}
if (back.length !== Buffer.byteLength(LINE, "utf8")) {
  throw new Error("read-back verify failed: /output/entry.txt has an unexpected byte length");
}
