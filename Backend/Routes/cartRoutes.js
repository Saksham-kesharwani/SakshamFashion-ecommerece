const express = require('express');
const router = express.Router();
const { 
    getCart, 
    addToCart, 
    removeFromCart, 
    updateQuantity, 
    syncCart, 
    clearCart 
} = require('../Controllers/cartController');
const authMiddleware = require('../Middleware/authMiddleware');

router.get('/', authMiddleware, getCart);
router.post('/add', authMiddleware, addToCart);
router.post('/sync', authMiddleware, syncCart);
router.delete('/remove', authMiddleware, removeFromCart);
router.put('/update', authMiddleware, updateQuantity);
router.delete('/clear', authMiddleware, clearCart);

module.exports = router;