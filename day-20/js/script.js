console.log("Hello, JavaScript!");

// Variables about me
const myName = "Marvellous";
let age = 19;
const city = "Benin City";
const isStudent = true;

// Data types
console.log(`My Name is ${myName}`);
console.log(typeof myName);

console.log(age);
console.log(typeof age);

console.log(isStudent);
console.log(typeof isStudent);

// Template literal
const message = `I am ${myName}, I am ${age} years old, and I live in ${city}.`;
console.log(message);

// Math
const currentYear = 2026;
const birthYear = currentYear - age;
console.log(`I was born around ${birthYear}.`);

console.log(10 + 5);
console.log(10 - 5);
console.log(10 * 5);
console.log(10 / 5);
console.log(10 % 3);
console.log(5 * 5)

// Changing a let variable
age = age + 1;
console.log(`Next year I will be ${age}.`);