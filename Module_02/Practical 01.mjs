// Display the current file name. 

import { fileURLToPath, pathToFileURL } from "node:url";

const filename = fileURLToPath(import.meta.url);

console.log("Current File Name:", filename);


// Display the current directory path.


import path from "node:path";

const filename1 = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename1);

console.log("Current Directory:", dirname);


// Print Node.js process information

console.log("Process ID:", process.pid);
console.log("Node Version:", process.version);
console.log("Node Versions:", process.versions);
console.log("Architecture:", process.arch);
console.log("Platform:", process.platform);
console.log("Working Directory:", process.cwd());
console.log("Process Uptime:", process.uptime(), "seconds");


// Display environment variables. 

console.log("Environment Variables:");
console.log(process.env);
console.log("Operating Environment:", process.env.NODE_ENV);
console.log("User Home:", process.env.HOME || process.env.USERPROFILE);


// Read command-line arguments using process.argv. 


const args = process.argv;
console.log("Command Line Arguments:");
console.log(args);
console.log("Node Path:", args[0]);
console.log("File Path:", args[1]);
console.log("User Argument:", args[2]);


// Create a program using the path module

// Join multiple directory paths.


const result = path.join(
    "student",
    "documents",
    "projects",
    "app.js"
);

console.log("Joined Path:", result);


// Extract file extensions. 

const file1 = "index.html";
const file2 = "app.js";
const file3 = "style.css";

console.log(path.extname(file1));
console.log(path.extname(file2));
console.log(path.extname(file3));

// Extract file names from paths. 

const filePath = "/home/student/project/app.js";

const filename2 = path.basename(filePath);

console.log("File Name:", filename2);

// Display CPU information


import os from "node:os";

const cpus = os.cpus();

console.log("Total CPU Cores:", cpus.length);

cpus.forEach((cpu, index) => {
    console.log(`CPU ${index + 1}:`);
    console.log("Model:", cpu.model);
    console.log("Speed:", cpu.speed, "MHz");
});


//  Display available system memory. 


const totalMemory = os.totalmem();
const freeMemory = os.freemem();

console.log(
    "Total Memory:",
    (totalMemory / (1024 ** 3)).toFixed(2),
    "GB"
);

console.log(
    "Free Memory:",
    (freeMemory / (1024 ** 3)).toFixed(2),
    "GB"
);

console.log(
    "Used Memory:",
    ((totalMemory - freeMemory) / (1024 ** 3)).toFixed(2),
    "GB"
);


// Display the current platform

console.log("Current Platform:", process.platform);

// Generate a file URL using the URL module

const filePath1 = path.resolve("app.js");

const fileURL = pathToFileURL(filePath1);

console.log("File URL:", fileURL.href);


// Parse a URL into its components

const myURL = new URL(
    "https://example.com:8080/student/profile?id=101&name=Rahul"
);

console.log("Protocol:", myURL.protocol);
console.log("Hostname:", myURL.hostname);
console.log("Port:", myURL.port);
console.log("Pathname:", myURL.pathname);
console.log("Search:", myURL.search);
console.log("Hash:", myURL.hash);

console.log("Student ID:", myURL.searchParams.get("id"));
console.log("Student Name:", myURL.searchParams.get("name"));

// Create a module using ES Modules

export function greet(name) {
    return `Welcome ${name} to Node.js!`;
}

export function goodbye(name) {
    return `Goodbye ${name}!`;
}


// Build a reusable mathematical utility module


export function add(a, b) {
    return a + b;
}

export function subtract(a, b) {
    return a - b;
}

export function multiply(a, b) {
    return a * b;
}

export function divide(a, b) {
    if (b === 0) {
        return "Cannot divide by zero";
    }

    return a / b;
}

export function square(a) {
    return a * a;
}

// Build a date and time utility module


export function getCurrentDate() {
    return new Date().toLocaleDateString();
}

export function getCurrentTime() {
    return new Date().toLocaleTimeString();
}

export function getCurrentDateTime() {
    return new Date().toLocaleString();
}

export function getCurrentYear() {
    return new Date().getFullYear();
}