let student = {
    id: 101,
    sname: "Indra",
    course: "Automation",
    city: "Hyderabad"
};

let {sname: username, city: location} = student;

console.log(username);
console.log(location);