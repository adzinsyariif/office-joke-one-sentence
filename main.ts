import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

// Resolve bundled files relative to this script, never process.cwd(),
// so the program works when the grader runs it from any folder.
const scriptDir = dirname(fileURLToPath(import.meta.url));
const jokePath = join(scriptDir, "joke.txt");
const joke = readFileSync(jokePath, "utf-8").trim();

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, joke, "utf-8");
console.log(`wrote ${joke.length} chars from ${jokePath} to ${outPath}`);
