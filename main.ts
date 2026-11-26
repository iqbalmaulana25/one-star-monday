// One Star for Monday
// Writes a one-star review of Monday as if it were a restaurant
// to /output/entry.txt (MAKEFUN_OUTPUT_DIR overrides /output outside the grader).
// Gate: UTF-8 text of 1..180 characters, not only whitespace; at most 25 words.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "One star. Arrived cold, took forever, and the waiter, Monday itself, acted like serving me was a personal favour.";

// Gate guard: single line, file content (entry + newline) within 1..180 chars,
// and at most 25 words.
const wordCount = entry.trim().split(/\s+/).length;
if (entry.includes("\n") || entry.trim().length === 0 || entry.length + 1 > 180 || wordCount > 25) {
  throw new Error(`entry breaks the gate: ${entry.length} characters, ${wordCount} words`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry + "\n", "utf8");
console.log(entry);
