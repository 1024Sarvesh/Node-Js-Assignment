import { add,subtract } from "./Practical 02.js";

add()
subtract()


// Write a program to print Hello World. 
console.log("Hello World")

// Print your name, age and profession using Node.js.


const name = "Sravesh";
const age = 19;
const profession = "Student";

console.log("Name:", name);
console.log("Age:", age);
console.log("Profession:", profession);


// Create a program to display system information. 

import {type,platform,arch,hostname,totalmem,freemem,cpus,uptime,} from 'node:os'
console.log(type())
console.log(platform())
console.log(arch())
console.log(hostname())
console.log(totalmem())
console.log(freemem())
console.log(cpus().length)
console.log(uptime())


//  Perform basic mathematical operations using Node.js.

const a = 20;
const b = 10;

console.log(a + b);
console.log(a - b);
console.log(a * b);
console.log(a / b);
console.log(a % b);


//  Create a simple calculator. 


const operator = "+";

let result;

switch (operator) {
    case "+":
        result = a + b
        break;

    case "-":
        result = a - b
        break;

    case "*":
        result = a * b
        break;

    case "/":
        result = b !== 0 ? a / b : "Cannot divide by zero";
        break;

    default:
        result = "Invalid operator";
}

console.log(result)


// Write a program to check even or odd numbers. 

const number = 15;

if (number % 2 === 0) {
    console.log(number, "is Even");
} else {
    console.log(number, "is Odd");
}

//  Create a program to find the largest of three numbers. 


const num1 = 25;
const num2 = 50;
const num3 = 35;

if (num1 >= num2 && num1 >= num3) {
    console.log(num1);
} else if (num2 >= num1 && num2 >= num3) {
    console.log(num2);
} else {
    console.log(num3);
}


//  Generate multiplication tables. 

const multiply = 5;

for (let i = 1; i <= 10; i++) {
    console.log(`${multiply} x ${i} = ${multiply * i}`);
}


// Create a program to calculate simple interest.


const principal = 10000;
const rate = 5;
const time = 2;

const interest = (principal * rate * time) / 100;

console.log(interest)

//  Work with JavaScript arrays in Node.js. 


const students = ["Rahul", "Amit", "Priya", "Neha"];

console.log("Students:", students);
console.log("First Student:", students[0]);
students.push("Rohit");
students.pop();
console.log("Total Students:", students.length);
students.forEach((student) => {
    console.log(student);
});


// Work with objects and functions.

const student = {
    name:"sarvesh kumar",
    class:"b.sc",
    age:"19",
    city:"khamaria"
}

function objectConsole(){
    console.log(student.name)
    console.log(student.class)
    console.log(student.age)
    console.log(student.city)
}

objectConsole()
