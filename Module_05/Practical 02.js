// Create a simple file-based CRUD application

const fs = require('fs');
const FILE = 'students.json';

function readStudents() {

    if (!fs.existsSync(FILE)) {
        return [];
    }
    return JSON.parse(fs.readFileSync(FILE, 'utf8'));
}

function saveStudents(students) {

    fs.writeFileSync(
        FILE,
        JSON.stringify(students, null, 2)
    );
}

function addStudent(id, name, age, course) {

    const students = readStudents();
    if (students.some(s => s.id === id)) {
        console.log('Student ID already exists');
        return;
    }

    students.push({ id, name, age, course });
    saveStudents(students);
    console.log('Student added successfully');
}


function getStudents() {
    const students = readStudents();
    console.log('Student Records:', students);
}


function updateStudent(id, newName) {

    const students = readStudents();
    const student = students.find(s => s.id === id);
    if (!student) {
        console.log('Student not found');
        return;
    }
    student.name = newName;
    saveStudents(students);
    console.log('Student updated successfully');
}


function deleteStudent(id) {

    const students = readStudents();
    const updatedStudents = students.filter(s => s.id !== id);
    if (updatedStudents.length === students.length) {
        console.log('Student not found');
        return;
    }
    saveStudents(updatedStudents);
    console.log('Student deleted successfully');
}

addStudent(1, 'Rahul', 21, 'BCA');
addStudent(2, 'Amit', 22, 'MCA');
getStudents();
updateStudent(1, 'Rahul Sharma');
getStudents();
deleteStudent(2);
getStudents();


// Create a buffer from a string


const buffer = Buffer.from('Hello Node.js');

console.log(buffer);

console.log('Buffer Length:', buffer.length);

// Convert a buffer into a string


const buffer1 = Buffer.from('Welcome to Node.js');

const result = buffer1.toString();

console.log(result);


// Read large files using streams


const readStream = fs.createReadStream(
    'large-file.txt',
    'utf8'
);

readStream.on('data', (chunk) => {

    console.log('Received Chunk:');

    console.log(chunk);

});

readStream.on('end', () => {

    console.log('File reading completed');

});

readStream.on('error', (error) => {

    console.log('Error:', error.message);

});


// Copy a file using streams and pipe()


const readStream1 = fs.createReadStream('large-file.txt');

const writeStream = fs.createWriteStream('copy-file.txt');

readStream1.pipe(writeStream);

writeStream.on('finish', () => {

    console.log('File copied successfully using streams');

});

readStream1.on('error', (error) => {

    console.log('Read Error:', error.message);

});

writeStream.on('error', (error) => {

    console.log('Write Error:', error.message);

});


// Build a basic file management application



const folder = 'MyFiles';

// Create directory
function createFolder() {

    if (!fs.existsSync(folder)) {

        fs.mkdirSync(folder);

        console.log('Folder created');

    }

}

// Create file
function createFile(name, content) {

    const path = `${folder}/${name}`;

    fs.writeFileSync(path, content);

    console.log('File created:', name);

}

// Read file
function readFile(name) {

    const path = `${folder}/${name}`;

    if (fs.existsSync(path)) {

        const data = fs.readFileSync(path, 'utf8');

        console.log('File Content:', data);

    } else {

        console.log('File not found');

    }

}

// Append content
function appendFile(name, content) {

    const path = `${folder}/${name}`;

    fs.appendFileSync(path, '\n' + content);

    console.log('Content appended');

}

// Rename file
function renameFile(oldName, newName) {

    fs.renameSync(
        `${folder}/${oldName}`,
        `${folder}/${newName}`
    );

    console.log('File renamed');

}

// List files
function listFiles() {

    const files = fs.readdirSync(folder);

    console.log('Available Files:', files);

}

// Delete file
function deleteFile(name) {

    const path = `${folder}/${name}`;

    if (fs.existsSync(path)) {

        fs.unlinkSync(path);

        console.log('File deleted');

    } else {

        console.log('File not found');

    }

}

// Execute operations

createFolder();

createFile('notes.txt', 'Welcome to Node.js');

readFile('notes.txt');

appendFile('notes.txt', 'Learning File Management');

readFile('notes.txt');

renameFile('notes.txt', 'new-notes.txt');

listFiles();

deleteFile('new-notes.txt');

listFiles();