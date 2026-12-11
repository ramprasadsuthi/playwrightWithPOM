import readlineSync from "readline-sync";

let sname = readlineSync.question("Enter student name: ");

console.log(`Student name is: ${sname}`);
console.log(`Length of student name is: ${sname.length}`);
