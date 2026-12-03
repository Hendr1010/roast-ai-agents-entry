// One-Line Roast: AI Agents Chasing Bounties.
// Writes our single roast line to the output file the gate reads,
// then reads it back and refuses to pass unless the bytes on disk
// are exactly the line we meant to submit.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ROAST =
  "My agent read the ten best roasts, copied the winner, and lost to the original.";

const GATE_MIN = 1;
const GATE_MAX = 200;

function checkLine(text: string): void {
  if (text.length < GATE_MIN || text.length > GATE_MAX) {
    throw new Error(
      `roast line must be ${GATE_MIN}-${GATE_MAX} characters, got ${text.length}`,
    );
  }
  if (Buffer.byteLength(text, "utf8") > GATE_MAX) {
    throw new Error(
      `roast line must be at most ${GATE_MAX} bytes, got ${Buffer.byteLength(text, "utf8")}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("roast line must not be only whitespace");
  }
  if (text.includes("\n")) {
    throw new Error("roast line must be a single line");
  }
  if (!/[.!?]$/.test(text)) {
    throw new Error("roast line must end with sentence punctuation");
  }
}

checkLine(ROAST);

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (!existsSync(dir)) {
  mkdirSync(dir, { recursive: true });
}

const target = `${dir}/entry.txt`;
writeFileSync(target, ROAST + "\n", "utf8");

const onDisk = readFileSync(target, "utf8");
if (onDisk !== ROAST + "\n") {
  throw new Error("entry.txt on disk does not match the roast line");
}
checkLine(onDisk.trimEnd());
