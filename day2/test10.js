// 0 - False
// 1 - True
// OR will be TRUE when any conditions return TRUE (1) otherwise it will be FALSE
let passport = true;
let isAadharAvailable = true;
if(passport || isAadharAvailable) {
    console.log("Eligible for Travel");
}