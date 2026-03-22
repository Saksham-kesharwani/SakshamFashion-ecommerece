const { body, validationResult } = require('express-validator');

// Error formatter
const validate = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        console.log("Validation Errors:", errors.array());
        return res.status(400).json({ 
            message: 'Validation failed', 
            errors: errors.array().map(err => ({ field: err.path, message: err.msg }))
        });
    }
    next();
};

// Product validation rules
const productValidationRules = [
    body('title').notEmpty().withMessage('Title is required').trim(),
    body('description').notEmpty().withMessage('Description is required'),
    body('discountedPrice').custom(val => !isNaN(val)).withMessage('Discounted price must be a valid number'),
    body('originalPrice').custom(val => !isNaN(val)).withMessage('Original price must be a valid number'),
    body('discountPercent').custom(val => !isNaN(val)).withMessage('Discount percent must be a valid number'),
    body('material').notEmpty().withMessage('Material is required'),
    body('sizes').isArray().withMessage('Sizes must be an array'),
    body('colours').isArray().withMessage('Colours must be an array'),
    body('images').isArray({ min: 1 }).withMessage('At least one image is required'),
    body('stock').optional({ checkFalsy: true }).isInt({ min: 0 }).withMessage('Stock must be a non-negative integer'),
    body('tags').optional().isArray().withMessage('Tags must be an array'),
];

// Banner validation rules
const bannerValidationRules = [
    body('title').notEmpty().withMessage('Title is required').trim(),
    body('image').notEmpty().withMessage('Banner image URL is required'),
    body('active').optional().isBoolean().withMessage('Active must be a boolean'),
    body('order').optional().isNumeric().withMessage('Order must be a number'),
];

module.exports = {
    validate,
    productValidationRules,
    bannerValidationRules
};
