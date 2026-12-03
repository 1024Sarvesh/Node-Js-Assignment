
// Create a reusable utility function. 

export function add(a, b) {
    return a + b;
}

export function subtract(a, b) {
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

console.log(add(8, 5));
console.log(subtract(19, 9));
console.log(multiply(86, 4));
console.log(divide(10, 5));

//  Import and export functions between files.


// Create a basic student information program. 


const student = {
    id: 101,
    name: "Sravesh Kumar",
    age: 19,
    course: "B.Sc",
    marks: 100
};


console.log("Student ID:", student.id);
console.log("Name:", student.name);
console.log("Age:", student.age);
console.log("Course:", student.course);
console.log("Marks:", student.marks);

if (student.marks >= 40) {
    console.log("Result: Pass");
} else {
    console.log("Result: Fail");
}



// Create a simple employee information program. 


const employee = {
    id: 1001,
    name: "Sravesh Kumar",
    age: 19,
    department: "IT",
    salary: 30000,
    designation: " FullStack Web-Developer"
};


console.log("Employee ID:", employee.id);
console.log("Name:", employee.name);
console.log("Age:", employee.age);
console.log("Department:", employee.department);
console.log("Salary:", employee.salary);
console.log("Designation:", employee.designation);


// Understand how Node.js executes JavaScript files. 


console.log("hello world")
const sum1 = 20;
const sum2 = 39
let sum = sum1 + sum2
console.log(sum)

console.log("Avengers:Doomsday")