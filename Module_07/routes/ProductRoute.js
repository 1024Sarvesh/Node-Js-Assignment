import express from 'express'

const router = express.Router();

export const productRoutes = ()=>{

    
    router.get('/', (req, res) => {
    res.json({
        message: 'All products',
        products: [
            { id: 1, name: 'Laptop', price: 50000 },
            { id: 2, name: 'Mobile', price: 20000 }
        ]
    });
});

router.get('/:id', (req, res) => {
    res.json({
        productId: req.params.id
    });
});

router.post('/', (req, res) => {
    res.json({
        message: 'Product added successfully',
        product: req.body
    });
});

router.put('/:id', (req, res) => {
    res.json({
        message: 'Product updated successfully',
        productId: req.params.id,
        data: req.body
    });
});

router.delete('/:id', (req, res) => {
    res.json({
        message: 'Product deleted successfully',
        productId: req.params.id
    });
});

}