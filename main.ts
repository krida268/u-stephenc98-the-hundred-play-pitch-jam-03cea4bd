import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const pitchLines = [
  "Name: Mothlight",
  "Hook: You are a garden keeper who herds moths with a swinging lantern, because the night flowers only open for wings, not hands.",
  "Core loop: In the first 30 seconds you swing your lantern to gather a cloud of moths, steer the swarm around a spiderweb and a sprinkler, and brush them across a moonflower until it blooms and spills light.",
  "Why replay: Every night deals a new garden layout, a new mix of moth species (fast, shy, heavy, light-drunk), and shifting wind gusts, so the route you mastered yesterday strands tonight's swarm — and each bloomed flower permanently adds a rarer species to tomorrow's mix.",
];

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), pitchLines.join("\n") + "\n", "utf8");
