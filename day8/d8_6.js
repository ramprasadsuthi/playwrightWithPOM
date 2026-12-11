const readlineSync = require("readline-sync");

let students = ["Raja", "Mary", "Latha", "Kishore", "Navya", "Rishi", "Nidhi", "Madhu"];

let sname = readlineSync.question("Enter a Name: ");
let isFound = false;

for(let value of students) {
    if(sname === value) {
        console.log(`Yes student ${value} found`);
        isFound = true;
        break;
    }
    //console.log("Searching next record..");
}

if(!isFound) {
   console.log("There is no student as " + sname);
}
