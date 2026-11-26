// Sorry, I Heard That Wrong — make.fun entry
// Writes the funniest one-line apology a smart speaker gives its owner
// after mishearing them, to /output/entry.txt (OUTPUT_PATH overrides).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "Sorry, I heard 'lock the door' as 'order a dinosaur.' It arrives Tuesday. It will also be locked out.";

function validate(text: string): void {
  const chars = [...text];
  if (chars.length < 1 || chars.length > 140) {
    throw new Error(`entry must be 1-140 characters, got ${chars.length}`);
  }
  if (text.trim().length === 0) throw new Error("entry must not be only whitespace");
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  validate(ENTRY);
  const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, ENTRY, "utf8");
  console.log(`wrote ${[...ENTRY].length} chars to ${outPath}`);
}

main();
