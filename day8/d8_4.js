let roomnum = [101, 102, 103, 104, 201, 202, 203, 204];
let cities = ["Vizag", "Hyderabad", "Chennai", "Mumbai",  "Delhi"];

console.log(cities[1]);
console.log(roomnum[5]);

for(let i=0; i<roomnum.length; i++) {
    console.log(roomnum[i]);
};

for(let i of roomnum) {
    console.log(i);
}