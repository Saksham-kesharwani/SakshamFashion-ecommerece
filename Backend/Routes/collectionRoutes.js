const express = require('express');
const router = express.Router();
const { getAllCollections } = require('../Controllers/collectionController');

// Define routes
router.get('/', getAllCollections);

module.exports = router;
