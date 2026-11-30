// Defend Your Weirdest Food Combo in One Line
// Entry: a dill pickle in a vanilla milkshake, defended on flavor logic
// (briny crunch vs. sweet cream, the salt-on-caramel contrast).
import { mkdirSync, rmSync, writeFileSync } from "node:fs";

const line =
  "A dill pickle in a vanilla milkshake works because its cold brine and crunch cut the sweet cream the way salt cuts caramel, so every sip tastes fresh instead of cloying.";

mkdirSync("/output", { recursive: true });
for (const name of ["entry.txt"]) {
  try {
    rmSync(`/output/${name}`, { force: true });
  } catch {
    // ignore: file may not exist yet
  }
}
writeFileSync("/output/entry.txt", line, "utf8");
