// AI Shorts Formula — Lock Hook, Caption & Retention.
// A compact, repeatable formula for making AI Shorts of 60 seconds or
// under, applied beat by beat to the example Short "I Let My AI Farm a
// Testnet While I Slept". Writes the formula to /output/entry.txt.
// Runs on Node 22, no dependencies.
//
// Beat-map times are video seconds; the 2:00 / 3:30 / 5:00 marks inside
// them are the clock times the agent acted overnight.

import { mkdirSync, writeFileSync } from "node:fs";

export const FORMULA =
  "HOOK 0-2s: alarm 06:00 $12->$47; 'AI farmed all night' Loop:'What broke?' " +
  "CAPS: word-by-word bold low; $/time yellow. " +
  "BEATS 30s: 3 2:00 swap, 9 3:30 stake, 15 5:00 claim, 20 fail: gas ate it, " +
  "25 balance, 28 'Fix it tomorrow?'->0. " +
  "TOOLS: CapCut+11Labs 1x 9:16 cut/2s. Locks repeat";

export function buildFormula(): string {
  if (FORMULA.length < 1 || FORMULA.length > 280) {
    throw new Error(
      `formula is ${FORMULA.length} characters, must be 1-280`,
    );
  }
  return FORMULA;
}

const invokedAsScript = process.argv[1]?.endsWith("main.ts") ?? false;
if (invokedAsScript) {
  const formula = buildFormula();
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", formula, "utf8");
  console.log(`wrote /output/entry.txt (${formula.length} characters)`);
}
