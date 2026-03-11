const express = require('express');
const router = express.Router();
const {
    getAllProducts,
    addNewProduct,
    updateProduct,
    deleteProduct
} = require('../Controllers/productController');

// Define routes
router.get('/', getAllProducts);
router.post('/addNew', addNewProduct);
router.put('/:id', updateProduct);
router.delete('/:id', deleteProduct);

module.exports = router;