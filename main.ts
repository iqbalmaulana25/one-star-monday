// One Star for Monday
// A one-star review of Monday as if it were a restaurant,
// written to /output/entry.txt (MAKEFUN_OUTPUT_DIR overrides /output outside the grader).
// Gate: UTF-8 text of 1..180 characters, not only whitespace; at most 25 words.
// The complaint is a real diner's: cold food, slow service, and a bill that
// charges for the weekend Monday itself just took away.
import { mkdirSync, writeFileSync } from "node:fs";

// Setup: the cold food and the slow waiter, who is Monday itself.
const setup = "One star. The soup arrived cold, took forever, and the waiter, Monday itself,";
// Punchline: the bill charges for the weekend just lost.
const punch = "billed me for the weekend it just ruined.";
const entry = `${setup} ${punch}`;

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
