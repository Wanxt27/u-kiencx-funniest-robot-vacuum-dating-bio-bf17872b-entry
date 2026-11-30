// Funniest Robot Vacuum Dating Bio — make.fun entry.
//
// The bio is a single line, written in the vacuum's own voice: it brags
// about its height the way a dating profile would, admits what it really
// does for a living, and lands the joke on the last clause. Nothing here
// is read from anywhere else; the line below is the whole entry.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BIO = `6'0" in my dreams, 3 inches tall in real life. I suck — literally. Looking for someone with low furniture and lower standards.`;

const OUT_DIR = "/output";
const OUT_PATH = join(OUT_DIR, "entry.txt");

function checkBio(line: string): void {
  if (line.length < 1 || line.length > 160) {
    throw new Error(`bio must be 1-160 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("bio must not be only whitespace");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("bio must be exactly one line");
  }
}

checkBio(BIO);
mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_PATH, BIO, "utf8");
// Read the file back and confirm the exact bytes landed, so a short or
// altered write can never slip through silently.
const onDisk = readFileSync(OUT_PATH, "utf8");
checkBio(onDisk);
if (onDisk !== BIO) {
  throw new Error("entry on disk differs from the bio");
}
console.log(`wrote ${OUT_PATH} (${BIO.length} characters)`);
