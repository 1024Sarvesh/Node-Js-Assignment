import express from 'express';

const router = express.Router();

let products = [
    { id: 1, name: 'Laptop', price: 50000, category: 'Electronics' },
    { id: 2, name: 'Mobile', price: 20000, category: 'Electronics' }
];

// GET all products
router.get('/', (req, res) => {
    res.json({
        success: true,
        data: products
    });
});

// GET single product
router.get('/:id', (req, res) => {
    const product = products.find(
        p => p.id === Number(req.params.id)
    );

    if (!product) {
        return res.status(404).json({
            success: false,
            message: 'Product not found'
        });
    }

    res.json({
        success: true,
        data: product
    });
});

// POST product
router.post('/', (req, res) => {
    const product = {
        id: Date.now(),
        ...req.body
    };

    products.push(product);

    res.status(201).json({
        success: true,
        data: product
    });
});

// PUT product
router.put('/:id', (req, res) => {
    const id = Number(req.params.id);
    const index = products.findIndex(p => p.id === id);

    if (index === -1) {
        return res.status(404).json({
            success: false,
            message: 'Product not found'
        });
    }

    products[index] = { id, ...req.body };

    res.json({
        success: true,
        data: products[index]
    });
});

// DELETE product
router.delete('/:id', (req, res) => {
    const id = Number(req.params.id);
    const index = products.findIndex(p => p.id === id);

    if (index === -1) {
        return res.status(404).json({
            success: false,
            message: 'Product not found'
        });
    }

    products.splice(index, 1);

    res.json({
        success: true,
        message: 'Product deleted'
    });
});

export default router;