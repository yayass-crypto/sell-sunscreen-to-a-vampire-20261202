// Sell Sunscreen to a Vampire — entry program.
// Node built-ins only. Deterministic: writes one fixed line to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt). No network, no clock.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "One coat of SPF 100 and a vampire can finally do the school run at noon instead of haunting the PTA from the car park at midnight.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

// Gate self-check: the sealed scorer requires UTF-8 text of 1–199 chars,
// not only whitespace. Fail loudly here rather than shipping a bad entry.
import { readFileSync } from "node:fs";
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== ENTRY || written.length < 1 || written.length > 199 || written.trim() === "") {
  throw new Error(`gate self-check failed: ${written.length} chars`);
}
