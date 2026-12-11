let totalMarks = [495, 567, 580, 455, 368, 598, 500, 499, 58, 588, 590];

let topList = totalMarks.filter(marks => marks >= 500);

console.log(topList);

if(topList === totalMarks) {
    console.log("both are same");
} else {
    console.log("Both are not same");
}