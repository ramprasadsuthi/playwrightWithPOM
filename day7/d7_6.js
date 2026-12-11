function welcome(user = "Guest") {
    console.log(`Welcome, ${user}!`);
}

welcome();
welcome("Kishore");

const add = function (a,b){
   return a+b;
}

console.log(add(10,20));