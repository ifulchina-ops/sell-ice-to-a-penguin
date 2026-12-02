import { mkdirSync, writeFileSync, readFileSync } from "node:fs";

// One line that sells ice to a penguin.
// Angle: the buyer is already dressed for a wedding — black-and-white
// plumage reads as a tuxedo — yet penguins propose with a pebble,
// which this pitch demotes to beach gravel. Worse, a colony proposal
// happens in front of thousands of witnesses, so a refusal is public.
// Ice fixes both problems: it sparkles like a diamond tonight, and
// if she says no it melts before the colony can gossip. The line
// stacks setup, contrast, and a shame-saving turn, and spends its
// characters on the laugh first and the reason to buy second.
const line =
  "You're in a tuxedo, proposing with beach gravel in front of ten thousand witnesses — buy her an ice diamond: it promises forever tonight, and if she says no, it melts before the colony can gossip.";

if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

const written = readFileSync("/output/entry.txt", "utf8");
// The judge reads the file exactly as written, so the bytes on disk
// must round-trip to the pitch above with nothing added or trimmed.
if (written !== line) {
  throw new Error("entry file does not match the pitch exactly");
}
const count = [...written].length;
if (count < 1 || count > 199) {
  throw new Error(`entry length ${count} is outside 1-199 characters`);
}
if (written.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (written !== written.trim()) {
  throw new Error("entry must not carry leading or trailing whitespace");
}

console.log(`entry written: ${count} characters`);
console.log(written);
