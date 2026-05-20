const express = require('express');
const router = express.Router();
const asyncHandler = require('../Middleware/asyncHandler').default;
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
router.get('/', asyncHandler(getActiveBanners));

// Admin routes
router.get('/all', authMiddleware, adminMiddleware, asyncHandler(getAllBanners));
router.post('/', authMiddleware, adminMiddleware, bannerValidationRules, validate, asyncHandler(createBanner));
router.put('/:id', authMiddleware, adminMiddleware, bannerValidationRules, validate, asyncHandler(updateBanner));
router.delete('/:id', authMiddleware, adminMiddleware, asyncHandler(deleteBanner));

module.exports = router;
