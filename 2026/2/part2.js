import { readFileSync } from "fs";
const input = readFileSync(process.argv[2] ?? "input.txt")
  .toString().replace(/\n+$/g, "").split("");

const colors = "roygbv";
// Save the current index we're on; we start at red (0)
let cur = 0;
let result = 0;
// Save the count of each character
const count = colors.split("").map(c => input.filter(i => i == c).length);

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

// Loop until all of the counts are 0
while (!count.every(c => c == 0)) {
  // Travel to the same colored point (if the count for it isn't 0)
  if (count[cur] != 0) {
    result += count[cur] * colors.length;
    // ... and set the count of this color to 0
    count[cur] = 0;
  }

  // Otherwise travel to the point furthest to the right (which has a count that's not 0)
  // NOTE: we do this because the point furthest to the right will always be the furthest from the current point (which is our goal)
  for (let i = count.length - 1; i >= 0; i--) {
    // If the count is 0, we try the next number
    if (count[i] == 0) continue;
    // We have to travel to the new color as well, so include that in the result
    result += findTravelDistance(colors.length, cur, i);
    cur = i;
    // Because we travelled to it, we shouldn't count it again
    count[cur]--;
    // Once we find a point, we have to break out of the loop
    break;
  }
}

console.log(result);
