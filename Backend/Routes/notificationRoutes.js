const express = require('express');
const router = express.Router();
const asyncHandler = require('../Middleware/asyncHandler').default;
const notificationController = require('../Controllers/notificationController');
const authMiddleware = require('../Middleware/authMiddleware');

// All routes require authentication
router.use(authMiddleware);

router.get('/', asyncHandler(notificationController.getNotifications));
router.patch('/read-all', asyncHandler(notificationController.markAllAsRead));
router.patch('/:id/read', asyncHandler(notificationController.markAsRead));
router.delete('/:id', asyncHandler(notificationController.deleteNotification));

module.exports = router;
