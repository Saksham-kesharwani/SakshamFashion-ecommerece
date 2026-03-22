const jwt = require('jsonwebtoken');

const signToken = (payload) => {
    if (!process.env.JWT_SECRET) {
        throw new Error('JWT_SECRET is not defined in environment variables');
    }
    return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '7d' });
};
const bcrypt = require('bcrypt');
const Customer = require('../Models/customerModel');
const OtpUser = require('../Models/otpModel');
const Order = require('../Models/orderModel');
const Cart = require('../Models/cartModel');
const Notification = require('../Models/notificationModel');
const mongoose = require('mongoose');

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
        if (existingUser && existingUser.status === 'Inactive') {
            return res.status(403).json({ message: 'Your account is blocked. You cannot login. Please contact support.' });
        }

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

// @desc Check if a phone number exists in the system
const checkPhone = async (req, res) => {
    try {
        const { phone } = req.body;
        if (!phone) return res.status(400).json({ message: 'Phone number is required' });

        const user = await Customer.findOne({ phone });
        if (user && user.status === 'Inactive') {
            return res.status(403).json({ message: 'Your account is blocked. You cannot login. Please contact support.' });
        }
        res.json({ exists: !!user });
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

        if (user.status === 'Inactive') {
            return res.status(403).json({ message: 'Your account is blocked. You cannot login. Please contact support.' });
        }

        // If it's a reset flow, do NOT delete OTP record yet as it's needed for reset password step
        if (req.body.isReset) {
            return res.json({
                message: 'OTP verified. Proceed to reset password.'
            });
        }

        // Existing user login - OTP valid, delete the record
        await OtpUser.deleteOne({ _id: otpRecord._id });

        // Generate JWT
        const payload = { user: { id: user.id, role: user.role } };
        try {
            const token = signToken(payload);
            res.json({
                token,
                user: {
                    id: user.id,
                    name: user.name,
                    email: user.email,
                    phone: user.phone
                }
            });
        } catch (err) {
            console.error(err);
            res.status(500).json({ message: 'Server configuration error' });
        }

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

        if (req.body.password) {
            const salt = await bcrypt.genSalt(10);
            newCustomer.password = await bcrypt.hash(req.body.password, salt);
        }

        const savedUser = await newCustomer.save();

        // Clean up OTP
        await OtpUser.deleteOne({ _id: otpRecord._id });

        // Generate JWT
        const payload = { user: { id: savedUser.id, role: savedUser.role } };
        try {
            const token = signToken(payload);
            res.json({
                token,
                user: {
                    id: savedUser.id,
                    name: savedUser.name,
                    email: savedUser.email,
                    phone: savedUser.phone
                }
            });
        } catch (err) {
            console.error(err);
            res.status(500).json({ message: 'Server configuration error' });
        }

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc Login with Phone and Password
const loginWithPassword = async (req, res) => {
    try {
        const { phone, password } = req.body;

        if (!phone || !password) {
            return res.status(400).json({ message: 'Phone and Password are required' });
        }

        const user = await Customer.findOne({ phone }).select('+password');
        if (!user) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        if (user.status === 'Inactive') {
            return res.status(403).json({ message: 'Your account is blocked. You cannot login. Please contact support.' });
        }

        if (!user.password) {
            return res.status(400).json({ message: 'Password not set for this account. Please login with OTP.' });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        // Generate JWT
        const payload = { user: { id: user.id, role: user.role } };
        try {
            const token = signToken(payload);
            res.json({
                token,
                user: {
                    id: user.id,
                    name: user.name,
                    email: user.email,
                    phone: user.phone
                }
            });
        } catch (err) {
            console.error(err);
            res.status(500).json({ message: 'Server configuration error' });
        }
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};

const resetPasswordWithOtp = async (req, res) => {
    try {
        const { phone, otp, newPassword } = req.body;

        if (!phone || !otp || !newPassword) {
            return res.status(400).json({ message: 'Phone, OTP and New Password are required' });
        }

        // Verify OTP
        const otpRecord = await OtpUser.findOne({ phone, otp });
        if (!otpRecord) {
            return res.status(400).json({ message: 'Invalid or expired OTP' });
        }

        // Find customer
        const user = await Customer.findOne({ phone });
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        // Hash new password
        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(newPassword, salt);
        await user.save();

        // Delete OTP record
        await OtpUser.deleteOne({ _id: otpRecord._id });

        res.json({ message: 'Password reset successful. Please login with your new password.' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error during password reset' });
    }
};



// @desc Verify token and return user details (used by AuthContext)
const getUserDetails = async (req, res) => {
    try {
        const user = await Customer.findById(req.user.id);
        if (!user) {
            // Check by string ID just in case (for legacy support)
            const userStr = await Customer.findOne({ _id: req.user.id });
            if (!userStr) return res.status(404).json({ message: 'User not found' });
            return res.json(userStr);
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

// @desc Update user password
const updatePassword = async (req, res) => {
    try {
        const { currentPassword, newPassword } = req.body;

        const user = await Customer.findById(req.user.id).select('+password');
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        // Only check current password if it exists (for users who registered via OTP and haven't set a password yet)
        if (user.password) {
            const isMatch = await bcrypt.compare(currentPassword, user.password);
            if (!isMatch) return res.status(400).json({ message: 'Incorrect current password' });
        }

        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(newPassword, salt);
        await user.save();
        res.json({ message: 'Password updated successfully' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error updating password' });
    }
};

// @desc Add new address
const addAddress = async (req, res) => {
    try {
        const { type, address, city, state, zip, country, phone, email, isDefault } = req.body;
        if (!address || !city || !state || !zip || !phone) {
            return res.status(400).json({ message: 'Address, city, state, zip, and phone are required' });
        }
        const user = await Customer.findById(req.user.id);
        if (isDefault) user.addresses.forEach(a => a.isDefault = false);
        user.addresses.push({ type: type || 'Home', address, city, state, zip, country: country || 'India', phone, email, isDefault: isDefault || user.addresses.length === 0 });
        await user.save();
        res.json(user.addresses);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error adding address' });
    }
};

// @desc Edit existing address
const editAddress = async (req, res) => {
    try {
        const user = await Customer.findById(req.user.id);
        const addr = user.addresses.id(req.params.id);
        if (!addr) return res.status(404).json({ message: 'Address not found' });

        const { type, address, city, state, zip, country, phone, email, isDefault } = req.body;
        if (isDefault) user.addresses.forEach(a => a.isDefault = false);

        addr.type = type || addr.type;
        addr.address = address || addr.address;
        addr.city = city || addr.city;
        addr.state = state || addr.state;
        addr.zip = zip || addr.zip;
        addr.country = country || addr.country;
        addr.phone = phone || addr.phone;
        addr.email = email !== undefined ? email : addr.email;
        addr.isDefault = isDefault !== undefined ? isDefault : addr.isDefault;

        await user.save();
        res.json(user.addresses);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error editing address' });
    }
};

// @desc Delete address
const deleteAddress = async (req, res) => {
    try {
        const user = await Customer.findById(req.user.id);
        user.addresses = user.addresses.filter(a => a._id.toString() !== req.params.id);
        await user.save();
        res.json(user.addresses);
    } catch (err) {
        res.status(500).json({ message: 'Error deleting address' });
    }
};

// @desc Set default address
const setDefaultAddress = async (req, res) => {
    try {
        const user = await Customer.findById(req.user.id);
        user.addresses.forEach(a => {
            a.isDefault = a._id.toString() === req.params.id;
        });
        await user.save();
        res.json(user.addresses);
    } catch (err) {
        res.status(500).json({ message: 'Error setting default address' });
    }
};

// @desc Get all customers (Admin only)
const getAllCustomers = async (req, res) => {
    try {
        const customers = await Customer.find({}).sort({ createdAt: -1 });
        res.json(customers);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error fetching customers' });
    }
};

// @desc Toggle customer status (Admin only)
const toggleCustomerStatus = async (req, res) => {
    try {
        let customer = await Customer.findById(req.params.id);
        if (!customer) {
            // Handle string-based IDs fallback
            customer = await Customer.findOne({ _id: req.params.id });
        }
        
        if (!customer) return res.status(404).json({ message: 'Customer not found' });

        customer.status = customer.status === 'Active' ? 'Inactive' : 'Active';
        await customer.save();
        res.json(customer);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error toggling status' });
    }
};

// @desc Delete customer (Admin only)
const deleteCustomer = async (req, res) => {
    try {
        const id = req.params.id;
        let customer = await Customer.findByIdAndDelete(id);
        if (!customer) {
            // Handle string-based IDs fallback
            customer = await Customer.findOneAndDelete({ _id: id });
        }
        
        if (!customer) return res.status(404).json({ message: 'Customer not found' });

        // Cascade delete related data (handle both ObjectId and String ID)
        const deleteQuery = { $or: [{ user: id }] };
        if (mongoose.Types.ObjectId.isValid(id)) {
            deleteQuery.$or.push({ user: new mongoose.Types.ObjectId(id) });
        }

        await Order.deleteMany(deleteQuery);
        await Cart.deleteMany(deleteQuery);
        await Notification.deleteMany(deleteQuery);

        res.json({ message: 'Customer and all related data deleted successfully' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error deleting customer' });
    }
};

module.exports = {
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
};