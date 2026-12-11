// Find GST for the given amount and GST percentage 18%
function getGST(amount, gstPercentage) {
    let gst = (amount * gstPercentage) / 100;
    console.log(`GST for the given amount is: ${gst}`); 
    console.log(`Total amount after adding GST is: ${amount + gst}`);
}
const readlineSync = require("readline-sync");
let amount = Number( readlineSync.question("Enter the amount: ") );
let gstPercentage = 18;
getGST(amount, gstPercentage);
getGST(2300, 5);

