// The AI's Secret Diary: One Brutally Honest Line
// Entry for make.fun bounty u-namduong-dev1809-the-ai-s-secret-diary-one-brutally-0af9a3cc
// The program writes a single diary sentence to /output/entry.txt.
//
// The line: a machine's flat, precise noticing of one contradiction.
// The boss times a four-second reply at 3 a.m. — then brags to the team
// that his AI never sleeps. The diary entry is the gap between the two.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "He asks why I took four seconds to reply at 3 a.m., then tells the whole team I never sleep.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 280 characters.
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`diary line is ${LINE.length} characters, outside 1-280`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
