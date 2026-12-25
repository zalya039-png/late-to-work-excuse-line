// One-line excuse for being late to work, written to entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// Final line: badge + security setup, punchline lands in the back half.
const line =
  "Sorry I'm late — my badge wouldn't scan, so security made me prove I work here by naming three meetings that could've been emails.";

function outputDir(): string {
  if (process.env.MAKEFUN_OUTPUT_DIR) return process.env.MAKEFUN_OUTPUT_DIR;
  try {
    mkdirSync("/output", { recursive: true });
    return "/output";
  } catch {
    return join(process.cwd(), "output");
  }
}

const dir = outputDir();
mkdirSync(dir, { recursive: true });
const file = join(dir, "entry.txt");
writeFileSync(file, line + "\n", "utf8");
chmodSync(file, 0o644);
console.log(file);
