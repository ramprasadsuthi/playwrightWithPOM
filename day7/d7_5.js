// write a function to generate a random number between 1 and 1000
function generateRandomNumber() {
    return Math.floor(Math.random() * 1000) + 1;
}

let userID = "user-" + generateRandomNumber();
console.log(userID);
