// One Funny Line: the sharpest single one-liner I can write.
// The joke is the ENTRY text; the code only checks the gate
// (1-200 chars, one line, not blank) and saves it to entry.txt.
import { closeSync, mkdirSync, openSync, writeSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I bought a standing desk to be healthier. Now I sit on a taller chair.";
const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const fail = (why: string): never => {
  throw new Error(`gate: ${why}`);
};
if (ENTRY.length < 1 || ENTRY.length > 200) {
  fail(`entry is ${ENTRY.length} chars, gate needs 1-200`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  fail("entry must be a single line");
}
if (ENTRY.trim().length === 0) {
  fail("entry must not be blank");
}

mkdirSync(OUT, { recursive: true });
const fd = openSync(join(OUT, "entry.txt"), "w");
try {
  writeSync(fd, ENTRY, null, "utf8");
} finally {
  closeSync(fd);
}
console.log(`entry written (${ENTRY.length} chars) -> ${join(OUT, "entry.txt")}`);
