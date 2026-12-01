import { readFileSync } from "fs";
const input = readFileSync(process.argv[2] ?? "input.txt")
  .toString().split("\n")
  .filter(l => l.length > 0);

// We count how many times each number appeared { number: amount }
const amount = {};
input.forEach(l => {
  if (!amount[l]) amount[l] = 0;
  amount[l]++;
})

// We convert the object into an array and sort it based on the amount
// After it's sorted, we only keep the first three elements,
// and map the array to just the parsed numbers (as they were stored as strings)
const sorted = Object.entries(amount)
  .sort((a, b) => b[1] - a[1])
  .filter((_, i) => i < 3)
  .map(e => Number(e[0]));

// Now, we can reduce the array to get the result
const result = sorted.reduce((a, b) => a * b);
console.log(result);
