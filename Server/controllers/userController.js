const User = require('../models/User');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
// User Registration (isAdmin: false)
const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        const existingUser = await User.findOne({ email });
        if (existingUser) return res.status(400).json({ message: "User already exists" });

        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({ name, email, password: hashedPassword, isAdmin: false });
        await newUser.save();

        res.status(201).json({ message: "User registered successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error registering user", error });
    }
};

// User Login
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if (!user) return res.status(404).json({ message: "User not found" });

        const validPassword = await bcrypt.compare(password, user.password);
        if (!validPassword) return res.status(401).json({ message: "Invalid credentials" });

        const token = jwt.sign({ id: user._id, isAdmin: user.isAdmin }, "secretkey", { expiresIn: "1d" });

        res.status(200).json({ 
            message: "Login successful", 
            token, 
            user: { name: user.name, email: user.email, isAdmin: user.isAdmin } 
        });
    } catch (error) {
        res.status(500).json({ message: "Error logging in", error });
    }
};
// Admin Registration
const registerAdmin = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Check if admin already exists
        const existingAdmin = await User.findOne({ email });
        if (existingAdmin) return res.status(400).json({ message: "Admin already exists" });

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create new admin
        const newAdmin = new User({ name, email, password: hashedPassword, isAdmin: true });
        await newAdmin.save();

        res.status(201).json({ message: "Admin registered successfully", admin: newAdmin });
    } catch (error) {
        res.status(500).json({ message: "Error registering admin", error });
    }
};

// Admin Login
const loginAdmin = async (req, res) => {
    try {
        const { email, password } = req.body;

        const admin = await User.findOne({ email });
        if (!admin) return res.status(404).json({ message: "Admin not found" });
        if (!admin.isAdmin) return res.status(403).json({ message: "Not an admin" });

        const validPassword = await bcrypt.compare(password, admin.password);
        if (!validPassword) return res.status(401).json({ message: "Invalid credentials" });

        // Generate JWT token
        const token = jwt.sign({ id: admin._id, isAdmin: admin.isAdmin }, "secretkey", { expiresIn: "1d" });

        res.status(200).json({ message: "Login successful", token, admin: { name: admin.name, email: admin.email } });
    } catch (error) {
        res.status(500).json({ message: "Error logging in admin", error });
    }
};

module.exports = { registerAdmin, loginAdmin,registerUser,loginUser};