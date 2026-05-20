const express = require('express');
const router = express.Router();
const asyncHandler = require('../Middleware/asyncHandler').default;
const { 
    getCart, 
    addToCart, 
    removeFromCart, 
    updateQuantity, 
    syncCart, 
    clearCart 
} = require('../Controllers/cartController');
const authMiddleware = require('../Middleware/authMiddleware');

router.get('/', authMiddleware, asyncHandler(getCart));
router.post('/add', authMiddleware, asyncHandler(addToCart));
router.post('/sync', authMiddleware, asyncHandler(syncCart));
router.delete('/remove', authMiddleware, asyncHandler(removeFromCart));
router.put('/update', authMiddleware, asyncHandler(updateQuantity));
router.delete('/clear', authMiddleware, asyncHandler(clearCart));

module.exports = router;