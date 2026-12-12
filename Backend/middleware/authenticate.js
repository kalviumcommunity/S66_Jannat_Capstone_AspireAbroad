const jwt = require('jsonwebtoken');
require('dotenv').config();

const authenticate = (req, res, next) => {
    const token = req.headers?.authorization?.split(" ")[1];
    if (token) {
        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            if (decoded) {
                req.user = {
                    userID: decoded.userID,
                    email: decoded.email
                };
                return next();
            } else {
                return res.status(401).json({ message: "Invalid token" });
            }
        } catch (err) {
            return res.status(401).json({ message: "Invalid or expired token" });
        }
    } else {
        return res.status(401).json({ message: "Login Please" });
    }
}

module.exports = authenticate;
