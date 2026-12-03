import {
    add,
    subtract,
    multiply,
    divide,
    square
} from "./Practical 01.mjs";

console.log("Addition:", add(20, 10));
console.log("Subtraction:", subtract(20, 10));
console.log("Multiplication:", multiply(20, 10));
console.log("Division:", divide(20, 10));
console.log("Square:", square(5));


import {
    getCurrentDate,
    getCurrentTime,
    getCurrentDateTime,
    getCurrentYear
} from "./Practical 01.mjs";

console.log("Current Date:", getCurrentDate());

console.log("Current Time:", getCurrentTime());

console.log("Date and Time:", getCurrentDateTime());

console.log("Current Year:", getCurrentYear());



// Create a system information CLI application


import os from "node:os";
import readline from "node:readline/promises";
import { stdin, stdout } from "node:process";

const rl = readline.createInterface({
    input: stdin,
    output: stdout
});

async function systemInfo() {
    while (true) {
        console.log(`
================================
       SYSTEM INFORMATION
================================
1. Operating System
2. CPU Information
3. Memory Information
4. Platform Information
5. Exit
================================
`);

        const choice = await rl.question("Enter choice: ");

        switch (choice) {
            case "1":
                console.log("OS:", os.type());
                console.log("Release:", os.release());
                console.log("Hostname:", os.hostname());
                break;

            case "2":
                console.log("CPU Cores:", os.cpus().length);
                console.log("CPU Model:", os.cpus()[0].model);
                break;

            case "3":
                console.log(
                    "Total Memory:",
                    (os.totalmem() / 1024 ** 3).toFixed(2),
                    "GB"
                );

                console.log(
                    "Free Memory:",
                    (os.freemem() / 1024 ** 3).toFixed(2),
                    "GB"
                );
                break;

            case "4":
                console.log("Platform:", process.platform);
                console.log("Architecture:", process.arch);
                console.log("Node Version:", process.version);
                break;

            case "5":
                console.log("Thank you!");
                rl.close();
                return;

            default:
                console.log("Invalid choice!");
        }
    }
}

systemInfo().catch(error => {
    console.error(error);
    rl.close();
});


// Create a custom event using the EventEmitter class



import { EventEmitter } from "node:events";

const myEmitter = new EventEmitter();

// Create an event listener
myEmitter.on("studentRegistered", (name, course) => {
    console.log("Student Registered Successfully!");
    console.log("Student Name:", name);
    console.log("Course:", course);
});

// Trigger the event
myEmitter.emit("studentRegistered", "Rahul", "BCA");



// Build an application using multiple Node.js core modules


import path from "node:path";
import fs from "node:fs";
import { fileURLToPath } from "node:url";

// Current file information
const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

// System information
const system = {
    fileName: path.basename(filename),
    directory: dirname,
    platform: os.platform(),
    architecture: os.arch(),
    hostname: os.hostname(),
    cpuCores: os.cpus().length,
    totalMemory: (os.totalmem() / 1024 ** 3).toFixed(2) + " GB",
    freeMemory: (os.freemem() / 1024 ** 3).toFixed(2) + " GB",
    nodeVersion: process.version,
    processId: process.pid
};

// Display information
console.log("===== NODE.JS SYSTEM REPORT =====");

console.log(system);

// Save report to a JSON file
const reportPath = path.join(dirname, "system-report.json");

fs.writeFileSync(
    reportPath,
    JSON.stringify(system, null, 2)
);

console.log("\nSystem report saved successfully!");
console.log("Report Location:", reportPath);