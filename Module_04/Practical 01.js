// Create an async function

async function displayMessage() {

    return "Welcome to Async JavaScript";

}

displayMessage()
    .then((message) => {
        console.log(message);
    });


// Use await to wait for a Promise

async function promise() {
    const newPromise = await new Promise((res, rej) => {
        setTimeout(() => {
            res("data load successfully")
        }, (2000))
    })

    console.log(newPromise)
}

promise()

// Handle errors using try-catch

function handleErr() {
    let num = -10
    try {
        if (num > 0) {
            console.log("number is positive")
        } else {
            console.log("number is negative")
        }
    } catch (err) {
        console.log(err)
    }
}

handleErr()


// Create multiple asynchronous operations

function task1() {

    return new Promise((resolve) => {

        setTimeout(() => {
            resolve("Task 1 completed");
        }, 1000);

    });

}
function task2() {

    return new Promise((resolve) => {

        setTimeout(() => {
            resolve("Task 2 completed");
        }, 2000);

    });

}
function task3() {

    return new Promise((resolve) => {

        setTimeout(() => {
            resolve("Task 3 completed");
        }, 3000);

    });

}
task1().then(console.log)
task2().then(console.log)
task3().then(console.log)


// Use Promise.all()

const p1 = Promise.resolve("Task 1");
const p2 = Promise.resolve("Task 2");
const p3 = Promise.resolve("Task 3");

Promise.all([p1, p2, p3])

    .then((results) => {
        console.log(results);
    })

    .catch((error) => {
        console.log(error);
    });


// Use Promise.allSettled()

Promise.allSettled([p1, p2, p3])

    .then((results) => {

        results.forEach((result) => {
            console.log(result);
        });

    });

// Use Promise.race()


const promise1 = new Promise((resolve) => {
    setTimeout(() => resolve("Task 1"), 3000);
});

const promise2 = new Promise((resolve) => {
    setTimeout(() => resolve("Task 2"), 1000);
});

const promise3 = new Promise((resolve) => {
    setTimeout(() => resolve("Task 3"), 2000);
});

Promise.race([promise1, promise2, promise3])
    .then((result) => {
        console.log("Winner:", result);
    });


// Use Promise.any()

Promise.any([p1, p2, p3])

    .then((result) => {
        console.log(result);
    })

    .catch((error) => {
        console.log(error);
    });


// Demonstrate sequential asynchronous execution


function task(name, time) {

    return new Promise((resolve) => {

        setTimeout(() => {
            console.log(name);
            resolve();
        }, time);

    });

}

async function run(){
    await task("task1",1000)
    await task("task2",2000)
    await task("task3",3000)
}

run()

// Demonstrate parallel asynchronous execution


async function runTasks() {

    await Promise.all([

        task("Task 1 completed", 2000),

        task("Task 2 completed", 1000),

        task("Task 3 completed", 3000)

    ]);

    console.log("All tasks completed");

}

runTasks()


// Understand Event Loop execution using console logs

console.log("Start");

setTimeout(() => {
    console.log(" Timer");
}, 0);

Promise.resolve().then(() => {
    console.log(" Promise");
});

console.log(" End");


// Compare setTimeout and Promise execution order

setTimeout(() => {
    console.log("setTimeout executed");
}, 0);

Promise.resolve().then(() => {
    console.log("Promise executed");
});
