import { readFileSync } from "fs";

// const arr = readFileSync("test.txt", "utf8").split("\n");
const arr = readFileSync("input.txt", "utf8").split("\n");

let currentPos = 50;
let zeroCount = 0;
arr.forEach((n) => {
  if (!n) return;
  const direction = n.substring(0, 1);
  const num = parseInt(n.substring(1, n.length));
  const lastPos = currentPos;

  console.log("currentPos:", currentPos);
  console.log("zeroCount: ", zeroCount);
  console.log("Number: ", n);

  currentPos = direction === "L" ? currentPos - num : currentPos + num;

  console.log("currentPos after:", currentPos);
  console.log();

  zeroCount += Math.floor(num / 100);

  currentPos %= 100;
  if (currentPos < 0) currentPos += 100;

  if (direction === "L" && lastPos < currentPos && lastPos !== 0) zeroCount++;
  else if (direction === "R" && lastPos > currentPos && lastPos !== 0)
    zeroCount++;
  else if (currentPos === 0) zeroCount++;
});

console.log(zeroCount);
