import { readFileSync } from "fs";

const arr = readFileSync("test.txt", "utf8").split("\n");
// const arr = readFileSync("input.txt", "utf8").split("\n");

let currentPos = 50;
let zeroCount = 0;
arr.forEach((n) => {
  const direction = n.substring(0, 1);
  const num = parseInt(n.substring(1, n.length));

  currentPos = (direction === "L" ? currentPos - num : currentPos + num) % 100;

  if (currentPos === 0) zeroCount++;
});

console.log(zeroCount);
