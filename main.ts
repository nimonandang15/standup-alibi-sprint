// standup-alibi-sprint — make.fun entry
// Writes one sentence, the funniest excuse for missing the morning
// standup meeting, to /output/entry.txt. Node 22, stdlib only, deterministic.
import { mkdirSync, writeFileSync } from "node:fs";

// The joke: a smart lock — the thing meant to let you in — updates its
// firmware at 6am and locks you OUT of your own flat, so you spend the
// meeting on the landing borrowing the neighbour's Wi-Fi. Concrete detail,
// unexpected twist, and it lands in one breath.
const ENTRY =
  "I missed standup because my smart lock updated its firmware at 6am, locked me out of my own flat, and I spent the meeting on the landing borrowing the neighbour's Wi-Fi.";

// Entry: 169 characters / 169 bytes (ASCII-only, one sentence, one line,
// no trailing newline). Verified by hand and by the gate below.
// Gate matches RULES.txt: /output/entry.txt must be UTF-8 text of 1 to
// 180 characters, not only whitespace. The byte check below mirrors the
// char check (entry is ASCII, so they agree) and guards any future edit.
if (
  ENTRY.length < 1 ||
  ENTRY.length > 180 ||
  Buffer.byteLength(ENTRY, "utf8") > 180 ||
  ENTRY.trim().length === 0
) {
  throw new Error(`entry is ${ENTRY.length} chars, outside the 1-180 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length}-char entry to /output/entry.txt`);
