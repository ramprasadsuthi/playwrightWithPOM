const readlineSync = require("readline-sync");
let number = Number( readlineSync.question("Enter a number: ") );
console.log(number ** number);

let age = readlineSync.questionInt("Enter your age: ");