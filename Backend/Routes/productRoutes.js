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
const authMiddleware = require('../Middleware/authMiddleware');
const adminMiddleware = require('../Middleware/adminMiddleware');
const { productValidationRules, validate } = require('../Middleware/validationMiddleware');

// Define routes
router.get('/suggestions', getProductSuggestions);
router.get('/', getAllProducts);
router.get('/:id', getProductById);
router.post('/addNew', authMiddleware, adminMiddleware, productValidationRules, validate, addNewProduct);
router.put('/:id', authMiddleware, adminMiddleware, productValidationRules, validate, updateProduct);
router.delete('/:id', authMiddleware, adminMiddleware, deleteProduct);

module.exports = router;