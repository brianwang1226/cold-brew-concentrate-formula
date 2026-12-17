// The 3-Minute Barista Cold Brew Concentrate Formula — entry for make.fun
// Writes one short recipe to entry.txt. Gate: 1-180 characters.
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

// Exact ratio first (100g coffee to 800g water = 1:8 concentrate),
// then grind, steep, dilution, and the anti-bitterness secret:
// pre-wet the grounds and never squeeze the filter, so the bitter
// fines stay in the filter instead of clouding the cup.
const ENTRY =
  "100g coarse coffee + 800g cold water in a jar; stir, steep 12h at room temp, filter. Dilute 1:1 over ice. Secret: pre-wet grounds, never squeeze the filter.";

const MIN_CHARS = 1;
const MAX_CHARS = 180;

function validateEntry(text: string): void {
  const n = [...text].length;
  if (n < MIN_CHARS || n > MAX_CHARS || text.trim().length === 0) {
    throw new Error(`entry must be ${MIN_CHARS}-${MAX_CHARS} chars, got ${n}`);
  }
  if (text.includes("\n")) throw new Error("entry must be one line");
  for (const slot of ["100g", "800g", "coarse", "12h", "1:1", "never squeeze"]) {
    if (!text.includes(slot)) throw new Error(`entry is missing slot: ${slot}`);
  }
}
validateEntry(ENTRY);

const outDir = process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== ENTRY) throw new Error("entry.txt does not match ENTRY");
