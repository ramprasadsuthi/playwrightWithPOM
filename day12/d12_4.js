// Function that returns a Promise
function getData() {
    return new Promise((resolve, reject) => {
        console.log("Fetching data...");
        setTimeout(() => {
            let success = true;
            if (success) {
                resolve("Data received successfully");
            } else {
                reject("Failed to fetch data");
        }
        }, 2000);
        console.log("Test statement");
});
}
// Async function
async function test() {
    console.log("Test started");
    // Wait for the Promise to complete
    let data = await getData();
    console.log(data);
    console.log("Test completed");
 }
// Calling the async function
 test();