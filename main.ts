// Late Again: The One-Line Excuse-Off.
// Writes one funny, believable excuse for arriving late to /output/entry.txt.
// Node 22 stdlib only. No network, no build step.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const parts = [
  "I was ready,",
  "then my reflection",
  "asked for five more minutes.",
];
const line = parts.join(" ");

// Gate: one line, 1-140 characters, not only whitespace.
if (line.length < 1 || line.length > 140 || line.trim().length === 0) {
  throw new Error(`entry line fails gate: ${line.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
