let student = {
    sname: "Rama Krishna",
    rollno: 101,
    rank: 1,
    college: "GITAM University", 
    city: "Visakhapatnam"
}

for (let key in student) {
    console.log(`${key} : ${student[key]}`);    
}