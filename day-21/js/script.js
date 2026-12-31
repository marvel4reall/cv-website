console.log("Day 21 connected!");

// 11. Arithmetic operators and shortcuts
let points = 10;
console.log(points + 5);
console.log(points - 3);
console.log(points * 2);
console.log(points / 2);
console.log(points % 3);

points += 5;
console.log(points);

points++;
console.log(points);

// 12. Comparison operators
console.log(10 > 5);
console.log(10 < 5);
console.log(10 >= 10);
console.log(10 <= 9);
console.log(10 === 10);
console.log(10 !== 5);

// 13. Voting checker
const age = Number(prompt("Enter your age"));

if (age >= 18) {
  console.log("You can vote.");
} else {
  console.log("You are too young to vote.");
}

// 14. Grade program
const score = Number(prompt("Enter your score"));

if (score >= 70) {
  console.log("Grade A");
} else if (score >= 60) {
  console.log("Grade B");
} else if (score >= 50) {
  console.log("Grade C");
} else if (score >= 40) {
  console.log("Grade D");
} else {
  console.log("Grade F");
}

// 15. Logical operators
const username = prompt("Enter username");
const password = prompt("Enter password");

if (username === "marvel" && password === "1234") {
  console.log("Login successful");
} else {
  console.log("Wrong username or password");
}

const day = prompt("Enter a day");

if (day === "Saturday" || day === "Sunday") {
  console.log("It is the weekend");
} else {
  console.log("It is a weekday");
}

const isOnline = true;
console.log(!isOnline);