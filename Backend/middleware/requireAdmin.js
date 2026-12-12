const jwt = require('jsonwebtoken');
require('dotenv').config();

const requireAdmin = (req, res, next) => {
  const token = req.headers?.authorization?.split(' ')[1];
  if (!token) {
    return res.status(401).json({ message: 'Admin login required' });
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (!decoded || decoded.role !== 'admin') {
      return res.status(403).json({ message: 'Admin access required' });
    }
    req.admin = true;
    return next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid or expired admin token' });
  }
};

module.exports = requireAdmin;
