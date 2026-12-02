import { readInput } from "../common/io.ts";

const rawInput = await readInput("./src/02/input.txt");
const inputArr = rawInput.split("");
const pattern = ["r", "o", "y", "g", "b", "v"];

function computeDistance(inputArr: string[]) {
  let totalDistance = 0;
  let lastPatternIndex = 0;

  for (let i = 0; i < inputArr.length; i++) {
    const color = inputArr[i];
    if (!color)
      throw new Error(`Entry with index ${i} not found in the program!`);
    const index = pattern.indexOf(color);

    if (lastPatternIndex < index) {
      totalDistance += index - lastPatternIndex;
    } else {
      const sum = pattern.length - lastPatternIndex + index;

      totalDistance += sum;
    }

    lastPatternIndex = index;
  }

  return totalDistance;
}

function rearrange(inputArr: string[]) {
  const rearranged = [];

  // first do r
  rearranged.push(...inputArr.filter((c) => c === "r"));

  // then the rest reversed
  for (const color of pattern.slice(1).toReversed()) {
    const filtered = inputArr.filter((c) => c === color);

    rearranged.push(...filtered);
  }

  return rearranged;
}

console.log("Part One: ", computeDistance(inputArr));
console.log("Day two: ", computeDistance(rearrange(inputArr)));
