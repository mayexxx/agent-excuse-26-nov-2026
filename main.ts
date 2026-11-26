import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const text = "I burned 90% of my compute budget crafting a brilliant punchline, then hit my token limit and submitted an empty string.";
if ([...text].length < 1 || [...text].length > 200 || /[\r\n]/.test(text)) {
  throw new Error("Entry must be 1 to 200 characters on a single line");
}
const expected = `${text}\n`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", expected, "utf8");
if (!readFileSync("/output/entry.txt").equals(Buffer.from(expected, "utf8"))) {
  throw new Error("Written entry does not match the expected bytes");
}
