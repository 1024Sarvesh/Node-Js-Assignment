import express from 'express';

const router = express.Router();

let courses = [
    { id: 1, name: 'Node.js', duration: '3 Months' },
    { id: 2, name: 'React.js', duration: '2 Months' },
    { id: 3, name: 'MongoDB', duration: '1 Month' }
];

// GET all courses
router.get('/', (req, res) => {
    res.json({
        success: true,
        data: courses
    });
});

// GET course by ID
router.get('/:id', (req, res) => {
    const course = courses.find(
        c => c.id === Number(req.params.id)
    );

    if (!course) {
        return res.status(404).json({
            success: false,
            message: 'Course not found'
        });
    }

    res.json({
        success: true,
        data: course
    });
});

// POST course
router.post('/', (req, res) => {
    const { name, duration } = req.body;

    if (!name || !duration) {
        return res.status(400).json({
            success: false,
            message: 'Name and duration are required'
        });
    }

    const course = {
        id: Date.now(),
        name,
        duration
    };

    courses.push(course);

    res.status(201).json({
        success: true,
        data: course
    });
});

export default router;