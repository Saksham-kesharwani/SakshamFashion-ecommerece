const express = require('express');
const router = express.Router();
const upload = require('../utils/multerConfig');
const { uploadImage } = require('../Controllers/uploadController');

router.post('/', upload.single('image'), uploadImage);

module.exports = router;
