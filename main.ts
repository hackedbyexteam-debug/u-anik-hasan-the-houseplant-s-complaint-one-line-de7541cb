import { mkdirSync, writeFileSync } from "node:fs";

// The Houseplant's Complaint, One Line — v1
// A thirsty houseplant texts its owner after a week without water.
// Deadpan, dry, accusing — not a plea, not a pun, no photosynthesis.
// Strongest word kept last ("obituary"): the twist lands on the final beat.

const ENTRY =
  "Day seven without water. My soil cracked, my leaves curled, and your 'low-maintenance' label just wrote my obituary.";

const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${ENTRY.length}`);
}
const words = ENTRY.trim().split(/\s+/);
if (words.length > 20) {
  throw new Error(`entry must be at most 20 words, got ${words.length}`);
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync(OUT, { recursive: true });
writeFileSync(OUT + "/entry.txt", ENTRY, "utf8");
