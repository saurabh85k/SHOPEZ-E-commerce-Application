const express = require('express');
const router = express.Router();
const { registerAdmin, loginAdmin } = require('../controllers/userController');
const { registerUser, loginUser } = require('../controllers/userController');
router.post('/user/register', registerUser); 
router.post('/user/login', loginUser);
// Admin Registration
router.post('/register', registerAdmin);

// Admin Login
router.post('/login', loginAdmin);

// Optional: keep test route
router.get("/", (req, res) => {
    res.send("Users API Working");
});

module.exports = router;