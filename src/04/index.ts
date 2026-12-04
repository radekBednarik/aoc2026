import { readInput } from "../common/io.ts";

const rawInput = await readInput("./src/04/input.txt");
const inputArr = rawInput.split("\n").map((row) => row.split(""));
const colors = ["r", "0", "y", "g", "b", "v"];

console.log(inputArr);
