const tasks = [];

function addTask(name) {

    tasks.push({
        id: tasks.length + 1,
        name: name,
        status: "Pending"
    });

    console.log("Task added:", name);

}

function executeTask(task, callback) {

    console.log("Executing:", task.name);

    setTimeout(() => {

        task.status = "Completed";

        callback(null, task);

    }, 2000);

}

function executeTaskPromise(task) {

    return new Promise((resolve, reject) => {

        executeTask(task, (error, result) => {

            if (error) {
                reject(error);
            } else {
                resolve(result);
            }

        });

    });

}

async function processTasks() {

    try {

        for (const task of tasks) {

            const result = await executeTaskPromise(task);

            console.log("Completed:", result.name);

        }

        console.log("\nAll tasks processed!");

        console.log("\nFinal Task List:");

        console.log(tasks);

    } catch (error) {

        console.log("Error:", error);

    }

}

// Add tasks

addTask("Learn JavaScript");

addTask("Learn Node.js");

addTask("Learn Promises");

addTask("Build Project");

// Process tasks

processTasks();