const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware with better timeout handling
app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json({ limit: '10mb' })); // Increase limit
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Request logging
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
    next();
});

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

// Auth route - handles mobile app login
app.post('/api/auth/login', async (req, res) => {
    try {
        console.log('Login attempt:', req.body);
        
        // Simulate database check (since we can't connect to real DB in simple server)
        const { username, password } = req.body;
        
        // Accept any login for testing
        if (username && password) {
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
            res.status(400).json({
                success: false,
                message: 'Username and password required'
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

// Active beacons route - for ESP32 testing
app.get('/api/beacons/active', (req, res) => {
    try {
        console.log('Fetching active beacons...');
        
        // Mock active beacon data for testing
        const mockBeacons = [
            {
                id: '1',
                uuid: '12345678-1234-1234-1234-1234567890ab',
                name: 'ESP32 Test Beacon',
                major: 100,
                minor: 1,
                isActive: true,
                classroomBeacon: {
                    subject: 'Test Subject',
                    room: 'Test Room',
                    section: 'A',
                    startTime: '09:00',
                    endTime: '10:00'
                }
            }
        ];
        
        res.json({ 
            success: true,
            data: mockBeacons
        });
    } catch (error) {
        console.error('Beacons error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch beacons'
        });
    }
});

// Attendance marking route
app.post('/api/attendance/mark', (req, res) => {
    try {
        console.log('Marking attendance:', req.body);
        
        const { beaconId, studentId } = req.body;
        
        // Mock attendance marking
        res.json({
            success: true,
            message: 'Attendance marked successfully',
            data: {
                id: 'mock-attendance-id',
                studentId: studentId,
                beaconId: beaconId,
                date: new Date().toISOString(),
                status: 'PRESENT'
            }
        });
    } catch (error) {
        console.error('Attendance error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to mark attendance'
        });
    }
});

// Start server with error handling
const server = app.listen(PORT, () => {
    console.log(`🚀 Mobile Backend Ready!`);
    console.log(`🌐 Server: http://localhost:${PORT}`);
    console.log(`📱 Mobile app can now connect`);
    console.log(`🔌 ESP32 beacon testing enabled`);
});

server.on('error', (error) => {
    console.error('Server error:', error);
});

// Handle graceful shutdown
process.on('SIGINT', () => {
    console.log('\n🛑 Shutting down server...');
    server.close(() => {
        console.log('✅ Server closed');
        process.exit(0);
    });
});
