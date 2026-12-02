import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// One-line excuse for replying "k" to a three-paragraph message.
// At most 280 characters, single line, no links.
const MAX_CHARS = 280;

const answerPath = join(dirname(fileURLToPath(import.meta.url)), "answer.txt");
const text = readFileSync(answerPath, "utf8").trim();

if (text.length < 1 || text.length > MAX_CHARS) {
  throw new Error(`excuse must be 1-${MAX_CHARS} chars, got ${text.length}`);
}
if (/[\r\n]/.test(text)) {
  throw new Error("excuse must be a single line");
}
if (!/\S/.test(text)) {
  throw new Error("excuse must not be only whitespace");
}
// One line, no links, and it must land like a punchline: end on terminal punctuation.
if (/https?:\/\/|www\./.test(text)) {
  throw new Error("excuse must not contain a link");
}
if (!/[.!?]$/.test(text)) {
  throw new Error("excuse must end with terminal punctuation");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, text + "\n", "utf8");
console.log(`wrote ${outPath} (${text.length} chars)`);
