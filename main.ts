// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Bitcoin beats AI stocks in the next 12 months: AI firms run a capex treadmill to defend margins; Bitcoin just sits still, fixed-supply, getting scarcer.";

if (line.length < 1 || line.length > 180) {
  throw new Error(`line length ${line.length} outside 1..180`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(`${line.length} chars: ${line}`);
