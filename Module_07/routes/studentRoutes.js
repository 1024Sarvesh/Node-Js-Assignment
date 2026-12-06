import express from 'express'

const router = express.Router();

export const studentRoutes = ()=>{

    router.get('/', (req, res) => {
        res.json({
            message: 'All students',
        students: [
            { id: 1, name: 'Rahul' },
            { id: 2, name: 'Amit' }
        ]
    });
});

router.get('/:id', (req, res) => {
    res.json({
        studentId: req.params.id
    });
});

router.post('/', (req, res) => {
    res.json({
        message: 'Student created',
        data: req.body
    });
});

router.put('/:id', (req, res) => {
    res.json({
        message: 'Student updated',
        studentId: req.params.id,
        data: req.body
    });
});

router.delete('/:id', (req, res) => {
    res.json({
        message: 'Student deleted',
        studentId: req.params.id
    });
});

}