// The Worst Excuse for Replying "K" to a Three-Paragraph Message
// make.fun competition: u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707
//
// Someone poured their heart into three paragraphs. The reply was one letter.
// This program writes the excuse — one line, no trailing newline — to
// /output/entry.txt (or $OUTPUT_DIR/entry.txt when OUTPUT_DIR is set).
//
// Deterministic and self-contained: no network, no file reads, no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ENTRY =
  "I read it twice, nodded like a therapist, then sent k — my thumbs have a union, and they went on strike at paragraph two.";

// The gate allows 1–280 characters on a single line. Fail loudly here rather
// than shipping an entry the scorer would refuse.
if (ENTRY.length < 1 || ENTRY.length > 280 || ENTRY.includes("\n")) {
  throw new Error(`entry is ${ENTRY.length} chars; must be one line of 1–280 chars`);
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, ENTRY, "utf8");
