const jwt = require('jsonwebtoken');

const verifyAdmin = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    if (!authHeader) return res.status(401).json({ message: "No token provided" });

    const token = authHeader.split(' ')[1]; // Bearer token
    if (!token) return res.status(401).json({ message: "No token provided" });

    try {
        const decoded = jwt.verify(token, "secretkey"); // secretkey must match login
        if (!decoded.isAdmin) return res.status(403).json({ message: "Admin access required" });

        req.admin = decoded; // attach admin info to request
        next();
    } catch (err) {
        return res.status(401).json({ message: "Invalid token" });
    }
};
// Logged-in user or admin middleware
const verifyUser = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    if (!authHeader) return res.status(401).json({ message: "No token provided" });

    const token = authHeader.split(' ')[1];
    if (!token) return res.status(401).json({ message: "No token provided" });

    try {
        const decoded = jwt.verify(token, "secretkey"); // secretkey must match login
        req.user = decoded; // attach user info to request
        next();
    } catch (err) {
        return res.status(401).json({ message: "Invalid token" });
    }
};


module.exports = { verifyAdmin ,verifyUser};