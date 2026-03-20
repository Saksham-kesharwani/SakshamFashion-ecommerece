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

// Public routes
router.get('/', getActiveBanners);

// Admin routes (assuming same authMiddleware for now)
router.get('/all', authMiddleware, getAllBanners);
router.post('/', authMiddleware, createBanner);
router.put('/:id', authMiddleware, updateBanner);
router.delete('/:id', authMiddleware, deleteBanner);

module.exports = router;
