function openBrowser(browserName) {
    console.log(`Opening ${browserName}...`);
    // Code to open the browser goes here
}

function closeBrowser(browserName) {
    console.log(`Closing ${browserName}...`);
    // Code to close the browser goes here
}

function openApp(appName) {
    console.log(`Opening ${appName}...`);
    // Code to open the app goes here
}

function closeApp(appName) {
    console.log(`Closing ${appName}...`);
    // Code to close the app goes here
}

function login() {
    console.log("Logging in...");
    // Code to perform login goes here
}

openBrowser("Chrome");
openApp("MyApp");
login();
closeApp("MyApp");
closeBrowser("Chrome");

openBrowser("Firefox");
openApp("Google Search");
login();
closeApp("Google Search");
closeBrowser("Firefox");