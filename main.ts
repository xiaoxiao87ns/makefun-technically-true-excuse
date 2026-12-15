// Technically True: The Late Excuse Open
// Gate: write output/entry.txt, UTF-8, 1-180 characters, single line,
// non-blank. The excuse must rest on a claim that can really be true.
// Version 3 (final): back to the kitchen straight line, shortened for
// door delivery. Two short sentences; the claim (the route really did pass
// through the kitchen) can really be true, and "just happened to" carries
// the deadpan joke. See docs/candidates.md.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "I came straight here. The straight line from home just happened to pass through my kitchen.";

function charCount(text: string): number {
  return [...text].length;
}

function assertGate(text: string): void {
  const n = charCount(text);
  if (n < 1 || n > 180) {
    throw new Error(`gate: length ${n} outside 1-180`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate: line is blank");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("gate: line is not a single line");
  }
}

assertGate(LINE);

const here = dirname(fileURLToPath(import.meta.url));
const outDir = join(here, "output");
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");

// Re-check the written file.
const written = readFileSync(outPath, "utf8").replace(/\n$/, "");
assertGate(written);
if (written !== LINE) {
  throw new Error("gate: written file does not match the line");
}

console.log(`Wrote ${charCount(written)} chars to output/entry.txt`);
console.log(written);
