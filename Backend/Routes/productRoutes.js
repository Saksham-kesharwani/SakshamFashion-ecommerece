const express = require('express');
const router = express.Router();
const asyncHandler = require('../Middleware/asyncHandler').default;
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
router.get('/suggestions', asyncHandler(getProductSuggestions));
router.get('/', asyncHandler(getAllProducts));
router.get('/:id', asyncHandler(getProductById));
router.post('/addNew', authMiddleware, adminMiddleware, productValidationRules, validate, asyncHandler(addNewProduct));
router.put('/:id', authMiddleware, adminMiddleware, productValidationRules, validate, asyncHandler(updateProduct));
router.delete('/:id', authMiddleware, adminMiddleware, asyncHandler(deleteProduct));

module.exports = router;