import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { sentence } from "./sentence.ts";

const MIN_LENGTH = 1;
const MAX_LENGTH = 199;

export function validateEntry(text: string): string {
  const length = [...text].length;
  if (length < MIN_LENGTH || length > MAX_LENGTH) {
    throw new Error(`entry must be 1-199 characters, got ${length}`);
  }
  return text;
}

async function main(): Promise<void> {
  const text = validateEntry(sentence);
  const outputPath = process.env.MAKEFUN_OUTPUT || "/output/entry.txt";
  await mkdir(dirname(outputPath), { recursive: true });
  await writeFile(outputPath, `${text}\n`, "utf8");
  console.log([...text].length);
}

await main();