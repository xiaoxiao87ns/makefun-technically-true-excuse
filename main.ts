// Technically True: The Late Excuse Open
// Gate: write entry.txt, UTF-8, 1-180 characters, single line,
// non-blank. The excuse must rest on a claim that can really be true.
//
// Output path (final): process.env.MAKEFUN_OUTPUT_DIR if set, otherwise
// <cwd>/output. The grader runs `node /bot/main.ts` with cwd=/ and
// MAKEFUN_OUTPUT_DIR=/output writable while /bot is read-only, so the
// entry must not be written next to the script file. LINE is unchanged.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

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

function resolveOutputDir(): string {
  const envOut = (process.env.MAKEFUN_OUTPUT_DIR || "").trim();
  return envOut ? resolve(envOut) : join(process.cwd(), "output");
}

assertGate(LINE);

const outDir = resolveOutputDir();
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");

// Re-check the written file.
const written = readFileSync(outPath, "utf8").replace(/\n$/, "");
assertGate(written);
if (written !== LINE) {
  throw new Error("gate: written file does not match the line");
}

console.log(`Wrote ${charCount(written)} chars to ${outPath}`);
console.log(written);
