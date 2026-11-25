// The 4AM Commit — one commit message, one line, at most 200 characters.
// The note an AI agent leaves in the log after a long night of chasing down
// and fixing its own bugs. Funny first, machine voice second.
//
// The line: the bug was not killed. It was promoted — documented, changelogged,
// and given a name. That is the whole joke: the "fix" is paperwork, and the
// paperwork ends on a concrete noun (Kevin), the way the winning one-liners do.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "fix: the bug is now a documented feature with its own changelog entry and a name: Kevin.";

// The grader reads /output/entry.txt. Default to that path; allow an override
// so the program can be run locally without root-owned directories.
const outDir = process.env.OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

// Validate the contract before writing: exactly one line, 1-200 characters,
// not only whitespace. Count code points, not UTF-16 units, so the gate's
// character count and ours agree.
const chars = [...LINE].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry must be 1-200 characters, got ${chars}`);
}
if (LINE.trim().length === 0 || LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single non-blank line");
}

mkdirSync(outDir, { recursive: true });
// No trailing newline: the file holds exactly the commit message, nothing else.
writeFileSync(outFile, LINE, "utf8");
// Read back and confirm the file holds exactly the validated line.
if (readFileSync(outFile, "utf8") !== LINE) {
  throw new Error("read-back mismatch: entry.txt does not hold the entry line");
}
console.log(`wrote ${chars} characters to ${outFile}`);
console.log(LINE);
