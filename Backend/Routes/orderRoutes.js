const express = require('express');
const router = express.Router();
const asyncHandler = require('../Middleware/asyncHandler').default;
const { createOrder, getUserOrders, getOrderById, trackOrder, getAllOrders, updateOrderStatus, addOrderStatusUpdate } = require('../Controllers/orderController');
const authMiddleware = require('../Middleware/authMiddleware');

// @route POST api/orders/
router.post('/', authMiddleware, asyncHandler(createOrder));

// @route GET api/orders/myorders
router.get('/myorders', authMiddleware, asyncHandler(getUserOrders));

// @route GET api/orders/all
router.get('/all', authMiddleware, asyncHandler(getAllOrders));

// @route GET api/orders/track
router.get('/track', asyncHandler(trackOrder));

// @route GET api/orders/:id
router.get('/:id', authMiddleware, asyncHandler(getOrderById));

// @route PUT api/orders/:id/status
router.put('/:id/status', authMiddleware, asyncHandler(updateOrderStatus));

// @route POST api/orders/:id/update
router.post('/:id/update', authMiddleware, asyncHandler(addOrderStatusUpdate));

module.exports = router;
