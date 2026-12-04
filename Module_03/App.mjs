import "dotenv/config"

import _ from "lodash";

const numbers = [10, 20, 30, 40, 50];

console.log("First Element:", _.first(numbers));

console.log("Last Element:", _.last(numbers));

console.log("Sum:", _.sum(numbers));

console.log("Reverse:", _.reverse([...numbers]));



import chalk from "chalk";

console.log(chalk.red("This is Red Text"));

console.log(chalk.green("This is Green Text"));

console.log(chalk.blue("This is Blue Text"));

console.log(chalk.yellow("This is Yellow Text"));

console.log(chalk.bold("This is Bold Text"));

console.log(chalk.bgGreen.black("Success Message"));

const PORT = process.env.PORT;
const HostName = process.env.HostName;

console.log(PORT)
console.log(HostName)


