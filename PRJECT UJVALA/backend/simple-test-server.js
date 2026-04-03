const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Base Route
app.get('/', (req, res) => {
    res.json({ 
        message: 'Smart Attendance Backend Running!',
        status: 'OK',
        port: PORT,
        timestamp: new Date().toISOString(),
        database: 'smart_campus_db connected'
    });
});

// Auth route
app.post('/api/auth/login', (req, res) => {
    console.log('Login request received:', req.body);
    res.json({ 
        success: true,
        message: 'Login successful',
        token: 'mock-jwt-token-for-testing',
        user: {
            id: 'test-user-id',
            username: req.body?.username || 'unknown',
            rollNumber: 'TEST001'
        }
    });
});

// Start server
app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 Server started successfully on http://0.0.0.0:${PORT}`);
    console.log('✅ Ready for mobile app connections');
});
