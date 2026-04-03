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

// Test route - no database connection
app.get('/', (req, res) => {
    res.json({ 
        message: 'Smart Attendance Backend Running!',
        status: 'OK',
        port: PORT,
        timestamp: new Date().toISOString()
    });
});

// Test auth route
app.post('/api/auth/login', (req, res) => {
    console.log('Login attempt received:', req.body);
    res.json({ 
        success: true,
        message: 'Test login endpoint working',
        received: req.body
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Server started successfully on port ${PORT}`);
    console.log(`🌐 Available at: http://localhost:${PORT}`);
    console.log('✅ Ready for mobile app connections');
});
