const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logging middleware
app.use((req, res, next) => {
    const timestamp = new Date().toISOString();
    console.log(`\n=== ${timestamp} ===`);
    console.log(`Method: ${req.method}`);
    console.log(`URL: ${req.url}`);
    console.log(`Headers:`, JSON.stringify(req.headers, null, 2));
    console.log(`Body:`, JSON.stringify(req.body, null, 2));
    console.log(`IP: ${req.ip}`);
    console.log(`===================\n`);
    next();
});

// Test endpoints
app.get('/', (req, res) => {
    res.json({ message: 'Final Test Server Running!', port: PORT });
});

app.post('/api/auth/login', (req, res) => {
    console.log('Processing login request...');
    res.json({ 
        success: true,
        message: 'Login successful',
        token: 'mock-jwt-token-for-testing',
        user: { id: 'test-user-id', username: req.body?.username || 'unknown', rollNumber: 'TEST001' }
    });
});

app.get('/api/test', (req, res) => {
    console.log('Test endpoint hit');
    res.json({ message: 'Test endpoint working', timestamp: new Date().toISOString() });
});

// Start server
const server = app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 FINAL TEST SERVER ready on http://0.0.0.0:${PORT}`);
    console.log(`📱 Mobile app should connect to: http://0.0.0.0:${PORT}`);
    console.log(`🔍 All requests will be logged in detail`);
});

server.on('error', (error) => {
    console.error('Server error:', error);
});
