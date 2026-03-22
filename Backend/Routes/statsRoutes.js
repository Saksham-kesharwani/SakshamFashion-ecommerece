const express = require('express');
const router = express.Router();
const { getHomepageStats } = require('../Controllers/statsController');
const authMiddleware = require('../Middleware/authMiddleware');

router.get('/', authMiddleware, getHomepageStats);

module.exports = router;
