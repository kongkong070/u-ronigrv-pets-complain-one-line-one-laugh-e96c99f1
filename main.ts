import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line, in a cat's voice: a grievance about the human, built from one
// specific night of pet life, with a joke that lands on the first read.
const LINE =
  "You filmed my 3 a.m. zoomies, got a million views, and paid me in the same kibble.";

// The grader mounts /output as a bind mount, so never remove the directory
// itself: clear only the children inside it, then write the entry.
function clearChildren(dir: string): void {
  mkdirSync(dir, { recursive: true });
  for (const name of readdirSync(dir)) {
    rmSync(join(dir, name), { recursive: true, force: true });
  }
}

// The gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters,
// not only white space, and a single line. Refuse to write anything that
// would fail it, so a bad line never reaches the judge.
function validate(line: string): void {
  if (line.length < 1 || line.length > 140) {
    throw new Error(`entry is ${line.length} chars, must be 1-140`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry is only white space");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  validate(LINE);
  clearChildren(outDir);
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
  console.log(`wrote entry.txt (${LINE.length} chars)`);
}

main();
