import { createRequire } from "node:module";
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const require = createRequire(import.meta.url);
const { generateEntry } = require("./generator.js") as {
  generateEntry: () => string;
};

// The entry is deterministic: generateEntry() always returns the same line.
const line: string = generateEntry();

if (typeof line !== "string" || line.length === 0) {
  throw new Error("Entry must be a non-empty string.");
}
if (/[\r\n]/.test(line)) {
  throw new Error("Entry must be a single line.");
}
const wordCount = line.trim().split(/\s+/).filter(Boolean).length;
if (wordCount > 25) {
  throw new Error(`Entry must be at most 25 words; got ${wordCount}.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
