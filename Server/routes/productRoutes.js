const express = require('express');
const router = express.Router();
const { getAllProducts, addProduct, updateProduct, deleteProduct } = require('../controllers/productController');
const { verifyAdmin } = require('../middleware/authMiddleware');
// Get all products
router.get('/', getAllProducts);

// Add a new product (Admin)
router.post('/add',verifyAdmin, addProduct);

// Update product by ID (Admin)
router.put('/update/:id',verifyAdmin, updateProduct);

// Delete product by ID (Admin)
router.delete('/delete/:id', verifyAdmin,deleteProduct);

module.exports = router;
router.post('/add', (req, res) => {
    console.log("POST /add route hit");
    console.log("Request body:",req.body);
    res.send("POST Route working");
});
console.log("productRoutes.js loaded");
module.exports = router;