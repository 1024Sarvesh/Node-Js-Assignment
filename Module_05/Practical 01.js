// Create a text file using Node.js

const fs = require('fs');
fs.writeFileSync('hello.txt', 'Hello Node.js!');
console.log('File created successfully');

// Read a text file

const data = fs.readFileSync('hello.txt', 'utf8');

console.log('File Content:');
console.log(data);

// Write content into a file

const content = 'Welcome to Node.js File System';
fs.writeFileSync('message.txt', content);
console.log('Content written successfully');

// Append content to an existing file

fs.appendFileSync(
    'message.txt',
    '\nLearning File System Module'
);

console.log('Content appended successfully');

// Rename a file


fs.renameSync('message.txt', 'new-message.txt');
console.log('File renamed successfully');

// Delete a file

fs.unlinkSync('new-message.txt');
console.log('File deleted successfully');

// Create a directory

fs.mkdirSync('MyFolder');
console.log('Directory created successfully');

// Remove a directory

fs.rmdirSync('MyFolder');
console.log('Directory removed successfully');

// Read all files inside a directory

const files = fs.readdirSync('.');

console.log('Files inside directory:');

files.forEach((file) => {
    console.log(file);
});

// Check whether a file exists

if (fs.existsSync('hello.txt')) {
    console.log('File exists');
} else {
    console.log('File does not exist');
}

// Get file statistics

const stats = fs.statSync('hello.txt');
console.log('File Size:', stats.size, 'bytes');
console.log('Is File:', stats.isFile());
console.log('Is Directory:', stats.isDirectory());
console.log('Created:', stats.birthtime);
console.log('Modified:', stats.mtime);


// Copy one file to another location

fs.copyFileSync(
    'hello.txt',
    'hello-copy.txt'
);

console.log('File copied successfully');


// Read a file using asynchronous methods

fs.readFile('hello.txt', 'utf8', (error, data) => {
    if (error) {
        console.log('Error:', error.message);
        return;
    }
    console.log('File Content:');
    console.log(data);
});
console.log('Reading file...');


// Compare synchronous and asynchronous file operations

console.log('Synchronous Start');

const data1 = fs.readFileSync('hello.txt', 'utf8');

console.log(data1);

console.log('Synchronous End');


console.log('\nAsynchronous Start');

fs.readFile('hello.txt', 'utf8', (error, data) => {

    if (error) {
        console.log(error.message);
        return;
    }

    console.log(data)
})


// Create a student record file

const student = {
    id: 1,
    name: 'Rahul',
    age: 21,
    course: 'BCA'
};

fs.writeFileSync(
    'student.txt',
    JSON.stringify(student, null, 2)
);
console.log('Student record saved successfully');


// Store multiple student records in JSON


const students = [
    {
        id: 1,
        name: 'Rahul',
        age: 21,
        course: 'BCA'
    },
    {
        id: 2,
        name: 'Amit',
        age: 22,
        course: 'MCA'
    },
    {
        id: 3,
        name: 'Priya',
        age: 20,
        course: 'BBA'
    }
];
fs.writeFileSync(
    'students.json',
    JSON.stringify(students, null, 2)
);
console.log('All student records saved');

// Read and parse JSON data

const data2 = fs.readFileSync('students.json', 'utf8');
const students1 = JSON.parse(data2);
console.log('Student Records:');
students1.forEach((student) => {
    console.log('ID:', student.id);
    console.log('Name:', student.name);
    console.log('Age:', student.age);
    console.log('Course:', student.course);
    console.log('----------------');
});


// Update a JSON record

const data3 = fs.readFileSync('students.json', 'utf8');

const students2 = JSON.parse(data3);

const student1 = students2.find((s) => s.id === 1);

if (student1) {

    student1.name = 'Rahul Sharma';
    student1.age = 22;

    fs.writeFileSync(
        'students.json',
        JSON.stringify(students2, null, 2)
    );

    console.log('Student updated successfully');

} else {

    console.log('Student not found');

}


// Delete a JSON record

const data4 = fs.readFileSync('students.json', 'utf8');

let students3 = JSON.parse(data4);

students3 = students3.filter((student) => student.id !== 2);

fs.writeFileSync(
    'students.json',
    JSON.stringify(students, null, 2)
);

console.log('Student deleted successfully');