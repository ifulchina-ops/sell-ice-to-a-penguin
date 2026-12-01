import { mkdirSync, writeFileSync, readFileSync } from "node:fs";

// One line that sells ice to a penguin.
// Angle: penguins propose to mates with a pebble, so every rival on
// the beach brings the same grey rock. Ice is the upgrade: it looks
// like a diamond tonight, melts away cleanly if she says no, and if
// she says yes it refreezes every winter as a renewable vow. The
// pitch speaks straight to the buyer and spends its characters on
// setup, contrast, and a parallel yes/no turn.
const line =
  "Every male here is proposing with a pebble. Bring her ice instead: a diamond for tonight that melts if she says no — and refreezes as your vows every winter if she says yes.";

if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

const written = readFileSync("/output/entry.txt", "utf8");
const count = [...written].length;
if (count < 1 || count > 199) {
  throw new Error(`entry length ${count} is outside 1-199 characters`);
}
if (written.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

console.log(`entry written: ${count} characters`);
console.log(written);
