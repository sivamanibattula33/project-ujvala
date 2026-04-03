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

// Debug middleware - log all requests
app.use((req, res, next) => {
    console.log(`\n=== ${new Date().toISOString()} ===`);
    console.log(`Method: ${req.method}`);
    console.log(`URL: ${req.path}`);
    console.log(`Headers:`, req.headers);
    console.log(`Body:`, req.body);
    console.log(`Raw Body:`, JSON.stringify(req.body, null, 2));
    console.log(`===================\n`);
    next();
});

// Enhanced login route with better validation
app.post('/api/auth/login', async (req, res) => {
    try {
        console.log('Processing login request...');
        
        const { username, password } = req.body;
        
        console.log(`Username: "${username}"`);
        console.log(`Password: "${password}"`);
        console.log(`Username type: ${typeof username}`);
        console.log(`Password type: ${typeof password}`);
        
        // Accept any non-empty credentials for testing
        if (username && password && username.trim() !== '' && password.trim() !== '') {
            console.log('✅ Login validation passed');
            res.json({ 
                success: true,
                message: 'Login successful',
                token: 'mock-jwt-token-for-testing',
                user: {
                    id: 'test-user-id',
                    username: username,
                    rollNumber: 'TEST001'
                }
            });
        } else {
            console.log('❌ Login validation failed');
            res.status(400).json({
                success: false,
                message: 'Username and password required',
                received: {
                    username: username,
                    password: password
                }
            });
        }
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error during login'
        });
    }
});

app.listen(PORT, () => {
    console.log(`🔍 Debug server running on http://localhost:${PORT}`);
    console.log('📱 Mobile app requests will be logged in detail');
});
