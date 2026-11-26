import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

/**
 * The joke: open-plan offices sell "collaboration" by removing walls, but
 * the punchline flips that selling point — with no walls, the most private
 * office moment (your performance review) becomes public entertainment for
 * the whole floor, "in surround sound". The turn lands in the last two
 * words, and every detail (open-plan, no walls, whole floor, performance
 * review) is recognisably office life.
 */
const LINE =
  "Our open-plan office has no walls, so now the whole floor hears my performance review in surround sound.";

function validate_entry(text: string): void {
  // Gate from RULES.txt: UTF-8 text, 1-200 characters, not only whitespace,
  // and a single line (the entry is one joke, one line).
  const bytes = Buffer.from(text, "utf8");
  if (Buffer.from(bytes).toString("utf8") !== text) {
    throw new Error("entry is not valid UTF-8");
  }
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry is ${text.length} characters, outside the 1-200 gate`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
}

validate_entry(LINE);

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, LINE, "utf8");
