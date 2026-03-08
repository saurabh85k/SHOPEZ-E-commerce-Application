const Order = require('../models/Order');

// Get all orders
const getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find();  // Fetch all orders
        res.status(200).json(orders);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching orders', error });
    }
};

// Create a new order
const createOrder = async (req, res) => {
    try {
        const { userId, products, totalPrice } = req.body;

        const newOrder = new Order({
            user: userId,
            products: products,   // array of { productId, quantity }
            totalPrice,
            status: "Pending"
        });

        await newOrder.save();
        res.status(201).json({ message: 'Order created successfully', order: newOrder });
    } catch (error) {
        res.status(500).json({ message: 'Error creating order', error });
    }
};

module.exports = { getAllOrders, createOrder };