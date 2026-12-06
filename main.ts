import { mkdirSync as lakeMk, writeFileSync as lakeWr } from "node:fs";

const lakeLines = [
  "Name: The One That Got Away",
  "Hook: Every fish that escapes your hook learns from it, so the better you fish, the warier the lake grows — and the legend that slipped you in spring waits, smarter.",
  "Core loop: In the first 30 seconds you cast into the reeds, watch the bobber, and strike on the third twitch; land it or lose it, either way the lake remembers your lure, spot and hour.",
  "Why replay: The fish adapt to your habits, so yesterday's killer lure goes dead and quiet spots wake up; seasons reshuffle who bites, escaped fish return warier and heavier, and your journal of near-misses makes every session a rematch you chose.",
];

const lakeDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
lakeMk(lakeDir, { recursive: true });
lakeWr(lakeDir + "/entry.txt", lakeLines.join("\n") + "\n", "utf8");
