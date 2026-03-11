const mongoose = require('mongoose');
const { Schema } = mongoose;

const otpSchema = new Schema({
    phone: {
        type: String,
        required: true
    },
    otp: {
        type: String,
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now,
        expires: 300 // Expiration time in seconds (5 minutes)
    }
});

const OtpUser = mongoose.model('OtpUser', otpSchema);
module.exports = OtpUser;