const express = require('express');
const router = express.Router();
const asyncHandler = require('../Middleware/asyncHandler').default;
const { getHomepageStats } = require('../Controllers/statsController');
const authMiddleware = require('../Middleware/authMiddleware');
const adminMiddleware = require('../Middleware/adminMiddleware');

router.get('/', authMiddleware, adminMiddleware, asyncHandler(getHomepageStats));

module.exports = router;