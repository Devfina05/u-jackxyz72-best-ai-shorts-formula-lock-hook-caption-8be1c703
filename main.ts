import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "0-2s: 06:00 alarm, wallet $41→$58; VO 'My AI farmed while I slept.' Loop: 'what broke 03:30?' CAP word-by-word, bold, yellow=$, low. 2-8s: 02:00/03:30/05:00 1 line each; 8-14s re-hook fail; 14-24s fix; 24-30s payoff+'tomorrow: cash out?' CapCut+ElevenLabs. Daily: same hook.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
console.log(`Wrote ${ENTRY.length} chars to /output/entry.txt`);
