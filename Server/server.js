const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
const PORT = 5000;

// middleware
app.use(cors());
app.use(bodyParser.json());

// routes import - CHECK THESE PATHS CAREFULLY
const userRoutes = require("./routes/userRoutes");      // Make sure path is correct
const productRoutes = require("./routes/productRoutes");  // Make sure path is correct
const orderRoutes = require("./routes/orderRoutes");    // Make sure path is correct

// basic route
app.get("/", (req, res) => {
    res.send("ShopEZ Server is Running");
});

app.get("/test", (req, res) => {
    res.send("Test route working");
});

// API routes
app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);

// MongoDB connect
mongoose.connect("mongodb://127.0.0.1:27017/shopez")
    .then(() => {
        console.log("MongoDB Connected");
    })
    .catch((err) => {
        console.log(err);
    });

// Global error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack); // console me error dekho
    res.status(err.status || 500).json({
        message: err.message || "Internal Server Error",
        error: err
    });
});
// start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
/*const express = require('express');
const router = express.Router();

// Debug POST route
router.post('/add', (req, res) => {
    console.log("POST /add route hit");
    console.log("Body:", req.body);
    res.send("POST route working");
});

module.exports = router;*/