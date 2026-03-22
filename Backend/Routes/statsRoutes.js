const express = require('express');
const router = express.Router();
const { getHomepageStats } = require('../Controllers/statsController');
const authMiddleware = require('../Middleware/authMiddleware');
const adminMiddleware = require('../Middleware/adminMiddleware');

router.get('/', authMiddleware, adminMiddleware, getHomepageStats);

module.exports = router;