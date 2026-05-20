const express = require('express');
const router = express.Router();
const multer = require('multer');
const asyncHandler = require('../Middleware/asyncHandler').default;
const { storage } = require('../cloudConfig');
const upload = multer({ storage });
const { uploadImage } = require('../Controllers/uploadController');
const authMiddleware = require('../Middleware/authMiddleware');
const adminMiddleware = require('../Middleware/adminMiddleware');

router.post('/', authMiddleware, adminMiddleware, (req, res, next) => {
    upload.single('image')(req, res, (err) => {
        if (err) {
            console.error('CLOUDINARY_UPLOAD_ERROR:', err);
            return res.status(500).json({
                message: 'Error uploading to Cloudinary',
                error: err.message
            });
        }
        next();
    });
}, asyncHandler(uploadImage));

// Add DELETE route
const { deleteImage } = require('../Controllers/uploadController');
router.delete('/', authMiddleware, adminMiddleware, asyncHandler(deleteImage));

module.exports = router;
