const adminMiddleware = (req, res, next) => {
    // req.user is populated by authMiddleware
    if (req.user && req.user.role === 'admin') {
        next();
    } else {
        return res.status(403).json({ message: 'Access denied. Admin authorization required.' });
    }
};

module.exports = adminMiddleware;
