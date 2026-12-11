import readlineSync from "readline-sync";

let a = readlineSync.question("Enter first number: ");
let b = readlineSync.question("Enter second number: ");

let sum = Number(a) + Number(b);
console.log(`Sum of ${a} and ${b} is: ${sum}`);
