const jwt = require('jsonwebtoken');
const Customer = require('../Models/customerModel');
const OtpUser = require('../Models/otpModel');

// Utility to generate a 6-digit OTP
const generateOTP = () => {
    return Math.floor(100000 + Math.random() * 900000).toString();
};

// @desc Request an OTP for a given phone number
const requestOtp = async (req, res) => {
    try {
        const { phone } = req.body;
        
        if (!phone || phone.length < 10) {
            return res.status(400).json({ message: 'Valid phone number is required' });
        }

        // Check if user exists
        const existingUser = await Customer.findOne({ phone });
        
        // Generate OTP
        const otp = generateOTP();

        // Save OTP to DB (upsert to prevent multiple valid OTPs spanning long timespan and flooding)
        await OtpUser.findOneAndUpdate(
            { phone },
            { otp, createdAt: Date.now() },
            { upsert: true, new: true }
        );

        // Simulated SMS Send
        console.log(`\n========================================`);
        console.log(`📡 [SMS SIMULATION] OTP for ${phone}: ${otp}`);
        console.log(`========================================\n`);

        res.json({
            message: 'OTP sent successfully',
            exists: !!existingUser
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc Verify OTP for an existing user and return a JWT
const verifyOtpLogin = async (req, res) => {
    try {
        const { phone, otp } = req.body;

        // Verify OTP limits
        const otpRecord = await OtpUser.findOne({ phone, otp });
        if (!otpRecord) {
            return res.status(400).json({ message: 'Invalid or expired OTP' });
        }

        // Check if user exists
        const user = await Customer.findOne({ phone });
        if (!user) {
            // If new user, do NOT delete OTP record yet as it's needed for registration verification
            return res.json({
                message: 'OTP verified. Please complete registration.',
                newUser: true
            });
        }

        // Existing user - OTP valid, delete the record
        await OtpUser.deleteOne({ _id: otpRecord._id });

        // Generate JWT
        const payload = { user: { id: user.id } };
        jwt.sign(
            payload,
            process.env.JWT_SECRET || 'secretkey',
            { expiresIn: '7d' },
            (err, token) => {
                if (err) throw err;
                res.json({
                    token,
                    user: {
                        id: user.id,
                        name: user.name,
                        email: user.email,
                        phone: user.phone
                    }
                });
            }
        );

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc Complete Registration by Validating OTP and Creating User
const registerUser = async (req, res) => {
    try {
        const { name, email, phone, otp } = req.body;

        // Verify OTP
        const otpRecord = await OtpUser.findOne({ phone, otp });
        if (!otpRecord) {
            return res.status(400).json({ message: 'Invalid or expired OTP' });
        }

        // Check for existing user
        const existingUser = await Customer.findOne({ $or: [{ email }, { phone }] });
        if (existingUser) {
            return res.status(400).json({ message: 'User with this email or phone already exists' });
        }

        // Create new Customer
        const newCustomer = new Customer({
            name,
            email,
            phone
        });

        const savedUser = await newCustomer.save();
        
        // Clean up OTP
        await OtpUser.deleteOne({ _id: otpRecord._id });

        // Generate JWT
        const payload = { user: { id: savedUser.id } };
        jwt.sign(
            payload,
            process.env.JWT_SECRET || 'secretkey',
            { expiresIn: '7d' },
            (err, token) => {
                if (err) throw err;
                res.json({
                    token,
                    user: {
                        id: savedUser.id,
                        name: savedUser.name,
                        email: savedUser.email,
                        phone: savedUser.phone
                    }
                });
            }
        );

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc Verify token and return user details (used by AuthContext)
const getUserDetails = async (req, res) => {
    try {
        const user = await Customer.findById(req.user.id);
        
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.json(user);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc Update user profile details
const updateProfile = async (req, res) => {
    try {
        const { name, email, phone, address } = req.body;
        
        let user = await Customer.findById(req.user.id);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        // Optional: Check if new email/phone already used by someone else
        if (email && email !== user.email) {
            const existingEmail = await Customer.findOne({ email, _id: { $ne: user._id } });
            if (existingEmail) return res.status(400).json({ message: 'Email already in use' });
        }
        if (phone && phone !== user.phone) {
            const existingPhone = await Customer.findOne({ phone, _id: { $ne: user._id } });
            if (existingPhone) return res.status(400).json({ message: 'Phone already in use' });
        }

        user.name = name || user.name;
        user.email = email || user.email;
        user.phone = phone || user.phone;
        if (address !== undefined) {
            user.address = address;
        }

        await user.save();
        res.json(user);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error updating profile' });
    }
};

module.exports = {
    requestOtp,
    verifyOtpLogin,
    registerUser,
    getUserDetails,
    updateProfile
};