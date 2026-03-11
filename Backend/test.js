const http = require('http');

const data = JSON.stringify({
  phone: '5555555555'
});

const req = http.request({
  hostname: 'localhost',
  port: 5000,
  path: '/api/auth/request-otp',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': data.length
  }
}, res => {
  let body = '';
  res.on('data', d => body += d);
  res.on('end', () => {
    console.log("OTP Request Response:", res.statusCode, body);
    // Wait a second for the log to show up in the other terminal
    setTimeout(() => process.exit(0), 1000);
  });
});

req.write(data);
req.end();
