// One Line to Your Past Self Before That Trade
// Writes exactly one line to /output/entry.txt.
// Fully deterministic: no network, no randomness, no time dependence.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Don't panic-sell your Bitcoin at $41k tonight — in nine days it's back at $58k and you'll spend a year buying it back higher than you sold it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
