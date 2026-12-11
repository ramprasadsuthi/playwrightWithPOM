// array of roll numbers, search a specific roll number in the array using for loop
let rollNumbers = [101, 102, 103, 104, 105];
let searchRollNumber = 102;
let isFound = false;

for (let i=0; i<rollNumbers.length; i++) {
    if(rollNumbers[i] === searchRollNumber) {
        console.log(`Roll number ${searchRollNumber} found at index ${i}`);
        isFound = true;
        //break;
        continue;
        console.log(`Hello I am inside if block`);
    }
    console.log(`Current index is ${i}`);
}

if(!isFound) {
    console.log(`Roll number ${searchRollNumber} not found in the array`);
}

