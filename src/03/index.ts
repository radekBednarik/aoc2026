import { readInput } from "../common/io.ts";

const rawInput = await readInput("./src/03/input.txt");
const inputArr = rawInput.split("\n").map((row) => row.split(""));
const rowsCount = inputArr.length;
const colsCount = inputArr[0]!.length;
const TREE = "#";

let squareCount = 0;

// smallest square is 2x2, so length - 1 as loop limit
for (let i = 0; i < rowsCount - 1; i++) {
  for (let j = 0; j < colsCount - 1; j++) {
    const position = inputArr[i]![j]!;

    if (position !== TREE) {
      continue;
    }

    const limit = Math.min(rowsCount - i - 1, colsCount - j - 1);

    for (let k = 1; k <= limit; k++) {
      if (
        inputArr[i]![j + k] === TREE &&
        inputArr[i + k]![j + k]! === TREE &&
        inputArr[i + k]![j]! === TREE
      ) {
        squareCount += 1;
      }
    }
  }
}

console.log("Part One: ", squareCount);
