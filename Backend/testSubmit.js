const mongoose = require('mongoose');
const OtpUser = require('./Models/otpModel');
require('dotenv').config();

const testFullFlow = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/sakshamfashion");
        
        // 1. Get OTP
        const otpRecord = await OtpUser.findOne({ phone: '5555555555' });
        if (!otpRecord) {
            console.log("No OTP found.");
            process.exit(1);
        }
        
        console.log("Found OTP:", otpRecord.otp);

        // 2. Submit Registration
        const http = require('http');
        const data = JSON.stringify({
            name: 'Test Node',
            email: 'testnode@example.com',
            phone: '5555555555',
            otp: otpRecord.otp
        });

        const req = http.request({
            hostname: 'localhost',
            port: 5000,
            path: '/api/auth/register',
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Content-Length': data.length
            }
        }, res => {
            let body = '';
            res.on('data', d => body += d);
            res.on('end', () => {
                console.log("Registration Response:", res.statusCode, body);
                process.exit(0);
            });
        });

        req.write(data);
        req.end();
        
    } catch (e) {
        console.error(e);
        process.exit(1);
    }
};

testFullFlow();
