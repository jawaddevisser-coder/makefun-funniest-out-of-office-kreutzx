// Funniest Out-of-Office — u-kreutzx-the-funniest-out-of-office-054815cf
// Writes one out-of-office line (1-140 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const MAX = 140;
const reply =
  "I'm away until Monday. My inbox is now handled by an AI that has already quit twice today.";

function emit(text: string): void {
  if (text.trim().length === 0) throw new Error("reply is blank");
  if (text.length > MAX) throw new Error(`reply is ${text.length} chars, max ${MAX}`);
  if (text.includes("\n")) throw new Error("reply must be one line");
  if (text !== text.trim()) throw new Error("reply has leading/trailing space");
  if (!/[.!?]$/.test(text)) throw new Error("reply should end with sentence punctuation");
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", text, "utf8");
  console.log(`wrote ${text.length} chars to /output/entry.txt`);
}

emit(reply);
