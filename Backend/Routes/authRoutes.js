const express = require('express');
const router = express.Router();
const {
    requestOtp,
    verifyOtpLogin,
    registerUser,
    getUserDetails
} = require('../Controllers/authController');

// @route POST api/auth/request-otp
router.post('/request-otp', requestOtp);

// @route POST api/auth/verify-otp-login
router.post('/verify-otp-login', verifyOtpLogin);

// @route POST api/auth/register
router.post('/register', registerUser);

// @route GET api/auth/user
router.get('/user', getUserDetails);

module.exports = router;
