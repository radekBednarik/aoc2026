import {readFile} from "node:fs/promises";

export async function readInput(path: string) {
  return (await readFile(path, "utf-8")).trim();
}
