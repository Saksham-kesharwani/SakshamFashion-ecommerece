const express = require('express');
const router = express.Router();
const {
    requestOtp,
    checkPhone,
    verifyOtpLogin,
    loginWithPassword,
    registerUser,
    getUserDetails,
    updateProfile
} = require('../Controllers/authController');

// @route POST api/auth/request-otp
router.post('/request-otp', requestOtp);

// @route POST api/auth/check-phone
router.post('/check-phone', checkPhone);

// @route POST api/auth/verify-otp-login
router.post('/verify-otp-login', verifyOtpLogin);

// @route POST api/auth/login-password
router.post('/login-password', loginWithPassword);

// @route POST api/auth/register
router.post('/register', registerUser);

const authMiddleware = require('../Middleware/authMiddleware');

// @route GET api/auth/user
router.get('/user', authMiddleware, getUserDetails);

// @route PUT api/auth/profile
router.put('/profile', authMiddleware, updateProfile);

module.exports = router;
