const express = require('express');
const router = express.Router();
const {
    getAllBanners,
    getActiveBanners,
    createBanner,
    updateBanner,
    deleteBanner
} = require('../Controllers/bannerController');
const authMiddleware = require('../Middleware/authMiddleware');
const adminMiddleware = require('../Middleware/adminMiddleware');
const { bannerValidationRules, validate } = require('../Middleware/validationMiddleware');

// Public routes
router.get('/', getActiveBanners);

// Admin routes
router.get('/all', authMiddleware, adminMiddleware, getAllBanners);
router.post('/', authMiddleware, adminMiddleware, bannerValidationRules, validate, createBanner);
router.put('/:id', authMiddleware, adminMiddleware, bannerValidationRules, validate, updateBanner);
router.delete('/:id', authMiddleware, adminMiddleware, deleteBanner);

module.exports = router;
