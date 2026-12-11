function getData() {
    return new Promise((resolve, reject) => {
        console.log("Fetching data...");
        setTimeout(() => {
            let success = false;
            if (success) {
                resolve("Data received successfully");
            } else {
                reject(new Error("Unable to fetch data"));
        }
    }, 2000);
    });
}

async function test() {
    try {
        console.log("Test started");
        let data = await getData();
        console.log("Received:", data);
    } catch (error) {
        console.log("Test failed");
        console.log("Error:", error.message);
    } finally {
        console.log("Test execution completed");
    }
}

test();