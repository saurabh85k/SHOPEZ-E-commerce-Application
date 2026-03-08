const express = require('express');
const router = express.Router();
const { getAllOrders, createOrder } = require('../controllers/orderController');
const { verifyAdmin, verifyUser } = require('../middleware/authMiddleware'); // ✅ import middleware

// Route to get all orders  
router.get('/', verifyAdmin,getAllOrders);

// Route to create a new order
router.post('/create', verifyUser,createOrder);

module.exports = router;