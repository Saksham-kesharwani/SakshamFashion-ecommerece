const express = require('express');
const router = express.Router();
const { getHomepageStats } = require('../Controllers/statsController');

router.get('/', getHomepageStats);

module.exports = router;
