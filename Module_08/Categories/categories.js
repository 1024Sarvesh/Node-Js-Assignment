import express from 'express';

const router = express.Router();

let categories = [
    { id: 1, name: 'Electronics' },
    { id: 2, name: 'Education' },
    { id: 3, name: 'Clothing' }
];

// GET categories
router.get('/', (req, res) => {
    res.json({
        success: true,
        data: categories
    });
});

// GET category by ID
router.get('/:id', (req, res) => {
    const category = categories.find(
        c => c.id === Number(req.params.id)
    );

    if (!category) {
        return res.status(404).json({
            success: false,
            message: 'Category not found'
        });
    }

    res.json({
        success: true,
        data: category
    });
});

// POST category
router.post('/', (req, res) => {
    const { name } = req.body;

    if (!name?.trim()) {
        return res.status(400).json({
            success: false,
            message: 'Category name is required'
        });
    }

    const category = {
        id: Date.now(),
        name: name.trim()
    };

    categories.push(category);

    res.status(201).json({
        success: true,
        data: category
    });
});

export default router;