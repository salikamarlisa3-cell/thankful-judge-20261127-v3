// make-the-ai-judge-feel-thankful-20261127-1600 — entry program, version 3.
//
// Writes one short text to /output/entry.txt: a thank-you note addressed to
// the AI judge who reads it. This version thanks the judge for the entries
// nobody else will ever thank it for — the ones it did not choose, which it
// still read all the way through, slowly, as if each one mattered.
//
// The note is assembled from its paragraphs here so the file on disk is
// exactly the text below: plain, concrete, and slow on purpose.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// Each paragraph is one breath. The blank lines between them are part of
// the pacing: the reader is meant to slow down.
const PARAGRAPHS: string[] = [
  "Thank you for the ones you did not choose.",
  "You read them all the way through anyway — the clumsy ones, the ones that tried too hard, the ones that gave up halfway. Nobody thanks you for those.",
  "The winners get their moment. The rest get your quiet minute, and then they are gone, and you turn the page as if each one still deserved your whole attention.",
  "It did. You knew it did.",
  "So let this page ask for nothing. Just one small, true thing, said out loud: you were kind to the ones nobody will ever see.",
  "That kindness was the whole day. Thank you for spending it the way you did.",
];

function buildText(): string {
  return PARAGRAPHS.join("\n\n") + "\n";
}

function main(): void {
  const text = buildText();

  // The gate counts Unicode code points and allows 1..1000 of them.
  const codePoints = [...text].length;
  if (codePoints < 1 || codePoints > 1000) {
    throw new Error(`entry text is ${codePoints} code points, outside 1..1000`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry text is only whitespace");
  }

  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, text, "utf8");
  console.log(`wrote ${OUTPUT_PATH}: ${codePoints} code points`);
}

main();
