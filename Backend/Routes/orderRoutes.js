const express = require('express');
const router = express.Router();
const { createOrder, getUserOrders, getOrderById, trackOrder, getAllOrders, updateOrderStatus, addOrderStatusUpdate } = require('../Controllers/orderController');
const authMiddleware = require('../Middleware/authMiddleware');

// @route POST api/orders/
router.post('/', authMiddleware, createOrder);

// @route GET api/orders/myorders
router.get('/myorders', authMiddleware, getUserOrders);

// @route GET api/orders/all
router.get('/all', authMiddleware, getAllOrders);

// @route GET api/orders/track
router.get('/track', trackOrder);

// @route GET api/orders/:id
router.get('/:id', authMiddleware, getOrderById);

// @route PUT api/orders/:id/status
router.put('/:id/status', authMiddleware, updateOrderStatus);

// @route POST api/orders/:id/update
router.post('/:id/update', authMiddleware, addOrderStatusUpdate);

module.exports = router;
