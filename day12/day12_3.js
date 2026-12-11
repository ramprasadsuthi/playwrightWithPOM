function getData() {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve("Data received");
        }, 2000);
    });
}

// using .then() method to handle the resolved value of the promise
getData()
    .then(data => {
        console.log(data);
    });