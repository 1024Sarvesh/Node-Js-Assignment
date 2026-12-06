import express from 'express';

const app = express();
app.use(express.json());

const students = [
    {
        id: 1,
        name: 'Rahul',
        email: 'rahul@gmail.com',
        age: 22,
        course: 'MCA'
    },
    {
        id: 2,
        name: 'Amit',
        email: 'amit@gmail.com',
        age: 23,
        course: 'BCA'
    }
];

app.get('/api/v1/students', (req, res) => {
    res.status(200).json({
        success: true,
        data: students
    });
});


app.get('/api/v1/students/:id', (req, res) => {

    const id = Number(req.params.id);

    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({
            success: false,
            message: 'Student not found'
        });
    }

    res.status(200).json({
        success: true,
        data: student
    });
});

app.post('/api/v1/students', (req, res) => {

    const { name, email, age, course } = req.body;

    const newStudent = {
        id: Date.now(),
        name,
        email,
        age,
        course
    };

    students.push(newStudent);

    res.status(201).json({
        success: true,
        message: 'Student created successfully',
        data: newStudent
    });
});

app.put('/api/v1/students/:id', (req, res) => {

    const id = Number(req.params.id);

    const index = students.findIndex(s => s.id === id);

    if (index === -1) {
        return res.status(404).json({
            success: false,
            message: 'Student not found'
        });
    }

    const { name, email, age, course } = req.body;

    students[index] = {
        id,
        name,
        email,
        age,
        course
    };

    res.status(200).json({
        success: true,
        message: 'Student replaced successfully',
        data: students[index]
    });
});


app.patch('/api/v1/students/:id', (req, res) => {

    const id = Number(req.params.id);

    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({
            success: false,
            message: 'Student not found'
        });
    }

    Object.assign(student, req.body);

    res.status(200).json({
        success: true,
        message: 'Student updated successfully',
        data: student
    });
});

app.delete('/api/v1/students/:id', (req, res) => {

    const id = Number(req.params.id);

    const index = students.findIndex(s => s.id === id);

    if (index === -1) {
        return res.status(404).json({
            success: false,
            message: 'Student not found'
        });
    }

    students.splice(index, 1);

    res.status(200).json({
        success: true,
        message: 'Student deleted successfully'
    });
});

app.get('/api/v1/students/search', async (req, res) => {
    const students = await readStudents();

    const search = (req.query.search || '').toLowerCase();

    const result = students.filter(student =>
        student.name.toLowerCase().includes(search) ||
        student.email.toLowerCase().includes(search)
    );

    res.json({
        success: true,
        data: result
    });
});

app.get('/api/v1/students/page', async (req, res) => {
    const students = await readStudents();

    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(
        100,
        Math.max(1, Number(req.query.limit) || 5)
    );

    const startIndex = (page - 1) * limit;

    const result = students.slice(
        startIndex,
        startIndex + limit
    );

    res.json({
        success: true,
        pagination: {
            page,
            limit,
            total: students.length,
            totalPages: Math.ceil(students.length / limit)
        },
        data: result
    });
});


app.listen(3000, () => {
    console.log('Server running on port 3000');
});