console.log("Day 23 connected!");

// 28 + 33. Greet function with a default value
function greet(name = "friend") {
  const message = `Hello, ${name}!`;
  return message;
}

console.log(greet("Marvellous"));
console.log(greet("Gift"));
console.log(greet());

// 29 + 32. Add as an arrow function
const add = (a, b) => a + b;

const sum = add(10, 5);
console.log(sum);
console.log(add(20, 30));

// 30. Discount calculator
function calculateDiscount(price, percent) {
  return price - (price * percent) / 100;
}

console.log(calculateDiscount(5000, 10));
console.log(calculateDiscount(10000, 25));

// 31. isAdult used inside if
function isAdult(age) {
  return age >= 18;
}

console.log(isAdult(17));
console.log(isAdult(20));

if (isAdult(20)) {
  console.log("You can vote.");
} else {
  console.log("You are too young to vote.");
}
