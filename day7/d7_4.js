// Write a program to calcuate GST and print the final price of the product.

const readlineSync = require("readline-sync");
let price = Number(readlineSync.question("Enter the price of the product: "));
let gstPercentage = Number(readlineSync.question("Enter the GST percentage: "));

function calculateGST(price, gstPercentage) {
    let gstAmount = (price * gstPercentage) / 100;
    let finalPrice = price + gstAmount;
    return finalPrice;
}

function addPoints(finalPrice) {
    let points = Math.floor(finalPrice / 10);
    console.log(`Points to be added: ${points}`);
}

let finalPrice = calculateGST(price, gstPercentage);

console.log(`The final price of the product after adding GST is: ${finalPrice}`);
addPoints(finalPrice);