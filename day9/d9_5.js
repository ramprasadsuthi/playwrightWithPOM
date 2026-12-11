// search a given name is exist in array or not
const readlineSync = require("readline-sync");

let sname = readlineSync.question("Enter an Employee Name: ");

let employees = ["Adi", "Bheem", "Chetan", "Dharma", "Ashok", "Kiran", "Latha", "Madhu"];

if(employees.includes(sname)) {
    console.log(`Yes ${sname} is working in the company`);
} else {
    console.log(`Sorry ${sname} is not part of the company`);
}

