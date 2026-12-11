// Travel check
let ticket = true;
let passport = true;
let aadhar = true;

if (ticket) {
    if (passport || aadhar) {
        console.log("You are allowed to travel.");
    } else {
        console.log("You need either a passport or Aadhar to travel.");
    }
} else {
    console.log("You need a ticket to travel.");    
}

