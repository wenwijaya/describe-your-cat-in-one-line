// Describe Your Cat in One Line — make.fun entry (program/v1).
// The line is fixed text, not generated: every run writes the same
// bytes, so the program is deterministic. The gate counts 1-200
// characters; this line is 147 characters plus the trailing newline.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My black cat claims my chair the second I stand up, curls into the exact warm dent I left, and glares at me like I am the intruder in my own house.";

function main(): void {
  try {
    const outDir =
      process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "output");
    mkdirSync(outDir, { recursive: true });
    const outPath = join(outDir, "entry.txt");
    writeFileSync(outPath, LINE + "\n", "utf8");
    chmodSync(outPath, 0o644);
  } catch (err) {
    process.stderr.write("entry failed: " + String(err) + "\n");
  }
}

main();
