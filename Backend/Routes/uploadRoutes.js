const express = require('express');
const router = express.Router();
const multer = require('multer');
const { storage } = require('../cloudConfig');
const upload = multer({ storage });
const { uploadImage } = require('../Controllers/uploadController');
const authMiddleware = require('../Middleware/authMiddleware');
const adminMiddleware = require('../Middleware/adminMiddleware');

router.post('/', (req, res, next) => {
    upload.single('image')(req, res, (err) => {
        if (err) {
            console.error('SERVER_UPLOAD_MIDDLEWARE_ERROR:', err);
            return res.status(500).json({ message: 'Upload Middleware Error', error: err.message });
        }
        next();
    });
}, authMiddleware, adminMiddleware, uploadImage);

// Add DELETE route
const { deleteImage } = require('../Controllers/uploadController');
router.delete('/', authMiddleware, adminMiddleware, deleteImage);

module.exports = router;
