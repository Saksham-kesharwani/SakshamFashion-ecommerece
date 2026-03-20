const express = require('express');
const router = express.Router();
const {
    getAllProducts,
    getProductById,
    addNewProduct,
    updateProduct,
    deleteProduct,
    getProductSuggestions
} = require('../Controllers/productController');

// Define routes
router.get('/suggestions', getProductSuggestions);
router.get('/', getAllProducts);
router.get('/:id', getProductById);
router.post('/addNew', addNewProduct);
router.put('/:id', updateProduct);
router.delete('/:id', deleteProduct);

module.exports = router;