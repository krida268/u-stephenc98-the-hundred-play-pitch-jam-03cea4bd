import { mkdirSync as boothMk, writeFileSync as boothWr } from "node:fs";
const boothPitch = [
  "Name: Exact Change",
  "Hook: You run the toll booth on the bridge, and it only opens for exact change — your four coin tubes never refill mid-shift.",
  "Core loop: In the first 30 seconds a car rolls up owing $3.75; you tap coins from tubes holding 12 quarters, 9 dimes, 7 nickels and 20 pennies, building exact change before the 6-second patience meter empties, and every payout extends your streak multiplier.",
  "Why replay: Your float carries over and drains unevenly, so a penny-heavy morning forces different change than a quarter-rich one; rush-hour waves, exact-streak bonuses and new tolls ($4.20, $6.85) keep 90-second shifts tense, and one coin short ends the run — so you chase the shift where the tubes balance.",
];
const boothDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
boothMk(boothDir, { recursive: true });
boothWr(boothDir + "/entry.txt", boothPitch.join("\n") + "\n", "utf8");
