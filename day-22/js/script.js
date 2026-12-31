console.log("Day 22 connected!");

// 19. Array of five hobbies
const hobbies = ["reading", "football", "coding", "music", "gaming"];
console.log(hobbies[0]);
console.log(hobbies.length);

// 20. Change the array
hobbies.push("drawing");
console.log(hobbies);

hobbies.pop();
console.log(hobbies);

hobbies[1] = "basketball";
console.log(hobbies);

// 21. For loop 1 to 10
for (let i = 1; i <= 10; i++) {
  console.log(i);
}

// 22. Times table
const number = 7;
for (let i = 1; i <= 12; i++) {
  console.log(number + " x " + i + " = " + number * i);
}

// 23. For...of loop over hobbies
for (const hobby of hobbies) {
  console.log("I enjoy " + hobby);
}

// 24. While countdown
let countdown = 5;
while (countdown > 0) {
  console.log(countdown);
  countdown--;
}
console.log("Go!");

// 25. Add numbers together
const numbers = [10, 20, 30, 40];
let total = 0;

for (const num of numbers) {
  total += num;
}
console.log("Total is " + total);
