const express = require('express');
const router = express.Router();
const {
    requestOtp,
    checkPhone,
    verifyOtpLogin,
    loginWithPassword,
    resetPasswordWithOtp,
    registerUser,
    getUserDetails,
    updateProfile,
    updatePassword,
    addAddress,
    editAddress,
    deleteAddress,
    setDefaultAddress,
    getAllCustomers,
    toggleCustomerStatus,
    deleteCustomer
} = require('../Controllers/authController');

// @route POST api/auth/request-otp
router.post('/request-otp', requestOtp);

// @route POST api/auth/check-phone
router.post('/check-phone', checkPhone);

// @route POST api/auth/verify-otp-login
router.post('/verify-otp-login', verifyOtpLogin);

// @route POST api/auth/login-password
router.post('/login-password', loginWithPassword);

// @route POST api/auth/reset-password
router.post('/reset-password', resetPasswordWithOtp);

// @route POST api/auth/register
router.post('/register', registerUser);

const authMiddleware = require('../Middleware/authMiddleware');

// @route GET api/auth/user
router.get('/user', authMiddleware, getUserDetails);

// @route PUT api/auth/profile
router.put('/profile', authMiddleware, updateProfile);

// @route PUT api/auth/update-password
router.put('/update-password', authMiddleware, updatePassword);

// Address routes
router.post('/address', authMiddleware, addAddress);
router.put('/address/:id', authMiddleware, editAddress);
router.delete('/address/:id', authMiddleware, deleteAddress);
router.put('/address/:id/default', authMiddleware, setDefaultAddress);

// Admin routes
router.get('/admin/customers', authMiddleware, getAllCustomers);
router.put('/admin/customers/:id/status', authMiddleware, toggleCustomerStatus);
router.delete('/admin/customers/:id', authMiddleware, deleteCustomer);

module.exports = router;

