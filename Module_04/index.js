import express from 'express'
const app = express()
const PORT = 3000;
const HostName = "127.0.0.1";

// Create a synchronous program.


console.log("Program started");
console.log("Task 1");
console.log("Task 2");
console.log("Task 3");
console.log("Program ended");


// Create an asynchronous program using setTimeout. 


console.log("Frist Hello");

setTimeout(() => {
    console.log("hello World");
}, 2000);

console.log("Last Hello");


// Demonstrate the execution order of multiple timers. 

console.log("Start");

setTimeout(() => {
    console.log("Timer 1");
}, 3000);

setTimeout(() => {
    console.log("Timer 2");
}, 1000);

setTimeout(() => {
    console.log("Timer 3");
}, 2000);

console.log("End");


// Create a callback-based function. 


function greet(name, callback) {
    console.log("Hello " + name);

    callback()
}

function message() {
    console.log("Welcome to Node.js");
}

greet("Rahul", message);


// Create a calculator using callbacks.


function calculator(a, b, callback) {
    return callback(a, b);
}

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
    if (b === 0) {
        return "Cannot divide by zero";
    }

    return a / b;
}

console.log("Addition:", calculator(10, 5, add));
console.log("Subtraction:", calculator(10, 5, subtract));
console.log("Multiplication:", calculator(10, 5, multiply));
console.log("Division:", calculator(10, 5, divide));



// Create a delayed greeting application. 

function greeting(){
    setTimeout(()=>{
        console.log("delayed Greeting")
    },(3000))
}
greeting()


// Create a Promise manually


const manualPromise = new Promise((res,rej)=>{
    let success = true;
    if(success){
        res("success true")
    }else{
        rej("success false")
    }
})

manualPromise.then((result)=>{
    console.log(result)
}).catch((err)=>{
    console.log(err)
})


// Demonstrate fulfilled and rejected promises

const promise1 = Promise.resolve("Promise Fulfilled");

const promise2 = Promise.reject("Promise Rejected");

promise1.then((result) => {
    console.log(result);
});

promise2.catch((error) => {
    console.log(error);
});


// Handle Promise rejection


const myPromise = new Promise((resolve, reject) => {

    reject("Something went wrong!");

});

myPromise
    .then((result) => {
        console.log(result);
    })
    .catch((error) => {
        console.log("Error:", error);
    });


    // Implement Promise chaining

    Promise.resolve(10)

    .then((num) => {
        console.log("Initial:", num);
        return num + 5;
    })

    .then((num) => {
        console.log("After addition:", num);
        return num * 2;
    })

    .then((num) => {
        console.log("Final result:", num);
    })

    .catch((error) => {
        console.log(error);
    });


    // Create a Promise-based calculator


    function calculator1(a, b, operator) {

    return new Promise((resolve, reject) => {

        let result;

        switch (operator) {

            case "+":
                result = a + b;
                break;

            case "-":
                result = a - b;
                break;

            case "*":
                result = a * b;
                break;

            case "/":
                if (b === 0) {
                    reject("Cannot divide by zero");
                    return;
                }
                result = a / b;
                break;

            default:
                reject("Invalid operator");
                return;
        }

        resolve(result);
    });
}

calculator1(20, 10, "+")
    .then((result) => console.log("Result:", result))
    .catch((error) => console.log("Error:", error));



    // Convert a callback function into a Promise

    function getData(callback) {

    setTimeout(() => {
        callback(null, "Data received successfully");
    }, 2000);

}

function getDataPromise() {

    return new Promise((resolve, reject) => {

        getData((error, data) => {

            if (error) {
                reject(error);
            } else {
                resolve(data);
            }

        });

    });

}

getDataPromise()
    .then((data) => console.log(data))
    .catch((error) => console.log(error));


app.listen(PORT,HostName,()=>{
    console.log(`server started on ${HostName}:${PORT} port sucessfuly`)
})