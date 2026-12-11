// while creating new accounts as part of testing 
// we can check different usernames (min 6 - 14 characters)
const readlineSync = require("readline-sync");

let username = readlineSync.question("Enter username: ");

let len = username.length;
console.log("The entered username length is : " + len);
console.log(username.toUpperCase());
console.log(username.toLowerCase());
if(len >=6 && len <=14) {
    console.log("Yes , its a valid username");
} else {
    console.log("Sorry, username should be min 6 and max 14 chars");
}