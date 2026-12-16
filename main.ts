import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "Hi, it's your checking account: that 2 a.m. limited-edition air fryer is now the reason we're both pretending $3.12 is a savings plan.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE + "\n", "utf8");
chmodSync(outFile, 0o644);

// Reference import.meta.url so the entry point is anchored to this module.
void fileURLToPath(import.meta.url);
console.log(LINE);
