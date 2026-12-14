// Drops the alarm clock's excuse where the grader collects it.
// Forty minutes of ringing counts as a wellness check.
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const bedside = {
  outDir: process.env.MAKEFUN_OUTPUT_DIR ?? "/output",
  cap: 200,
  excuse:
    "I did ring. For forty minutes. Then I filed a missing-person report and went back to sleep out of respect.",
};

function validate(candidate: string, cap: number): string {
  const trimmed = candidate.trim();
  if (!trimmed) throw new Error("excuse must not be empty");
  if (/[\r\n]/.test(trimmed)) throw new Error("excuse must stay on one line");
  if ([...trimmed].length > cap) throw new Error(`excuse exceeds ${cap} characters`);
  return trimmed;
}

async function snooze(): Promise<void> {
  const text = validate(bedside.excuse, bedside.cap);
  await mkdir(bedside.outDir, { recursive: true });
  await writeFile(join(bedside.outDir, "entry.txt"), `${text}\n`, "utf8");
}

await snooze();
