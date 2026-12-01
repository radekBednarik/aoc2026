import { readInput } from "../common/io.ts";

const rawInput = await readInput("./src/01/input.txt");
const inputNumArr = rawInput.split("\n").map((num) => parseInt(num, 10));
const frequency = new Map<number, number>();

for (const num of inputNumArr) {
  frequency.set(num, (frequency.get(num) || 0) + 1);
}

const frequencySorted = Array.from(frequency).toSorted((a, b) => b[1] - a[1]);
const topThree = frequencySorted.slice(0, 3);
const lastThree = frequencySorted.slice(-3);

const partOneResult = topThree.reduce((acc, [id]) => {
  return acc * id;
}, 1);
const partTwoResult = lastThree.reduce((acc, [id]) => {
  return acc * id;
}, 1);

console.log("Part one: ", partOneResult);
console.log("Part two: ", partTwoResult);
