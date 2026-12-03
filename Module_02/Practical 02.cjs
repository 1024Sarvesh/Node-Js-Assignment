// Create a custom CommonJS module

function sayHello(name) {
    return `Hello ${name}!`;
}

module.exports = sayHello;

// Export multiple functions from one file


function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    return b !== 0 ? a / b : "Cannot divide by zero";
}

module.exports = {
    add,
    subtract,
    multiply,
    divide
};

// Compare CommonJS and ES Modules


// const fs = require("node:fs");

// module.exports = fs;

// import fs from "node:fs";

// export default fs;


