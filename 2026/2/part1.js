import { readFileSync } from "fs";
const input = readFileSync(process.argv[2] ?? "input.txt")
  .toString().replace(/\n+$/g, "").split("");

const colors = "roygbv";
// Save the current index we're on; we start at red (0)
let cur = 0;
let result = 0;

// This function finds the distance to travel from index cur to toTravel in length
const findTravelDistance = (length, cur, next) => {
  // If the current index is the same as the next, we have to travel the whole length of the route
  if (cur == next) return length;
  // If the current index is bigger than the next, we have to travel to the beginning
  // of the next whole route, (length - cur), then we can travel to the destination (+ next)
  else if (cur > next) return length - cur + next;
  // If the current index is less than the next, we have to travel the difference between them
  else if (cur < next) return next - cur;
}

// Loop over all of the colors
input.forEach(c => {
  // Get the index of the current color in the route
  const i = colors.indexOf(c);
  // ... and compare it against the current index
  result += findTravelDistance(colors.length, cur, i);

  // Save the index we travelled to as the current index
  cur = i;
});

console.log(result);
