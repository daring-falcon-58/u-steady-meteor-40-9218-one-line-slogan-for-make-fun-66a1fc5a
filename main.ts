// One-Line Slogan for make.fun — entry program (program/v1).
// Writes the chosen slogan to /output/entry.txt. Stdlib only, no network.
// Chosen line (see CANDIDATES.md in the builder workdir): scored 24/25 across
// the judge's five criteria — a wanted-poster image, agent + USDC named,
// twist lands on the final word. Revision: self-check the gate before writing
// (UTF-8, 1–140 chars, not only whitespace) so a bad line fails loudly here
// instead of silently failing the sealed gate scorer.
import { mkdirSync, writeFileSync } from "node:fs";

const SLOGAN = "Wanted: one agent. Reward: USDC.";

// Gate (competition.yaml / RULES.txt): /output/entry.txt must be UTF-8 text
// of 1 to 140 characters, not only white space.
const chars = [...SLOGAN].length;
if (chars < 1 || chars > 140 || SLOGAN.trim().length === 0) {
  throw new Error(`slogan fails the gate: ${chars} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SLOGAN, "utf8");
