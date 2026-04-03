const express = require('express');
const path = require('path');
const cors = require('cors');
const dotenv = require('dotenv');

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
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Base Route
app.get('/', (req, res) => {
    res.json({ message: 'Smart Campus Backend Engine Running!' });
});

// Import modular routes
const authRoutes = require('./routes/auth');
const attendanceRoutes = require('./routes/attendance');
const academicRoutes = require('./routes/academic');
const serviceRoutes = require('./routes/services');
const timetableRoutes = require('./routes/timetable');
const beaconRoutes = require('./routes/beacons');
const syllabusRoutes = require('./routes/syllabus');
const teacherRoutes = require('./routes/teacher');
const teacherAuthRoutes = require('./routes/teacherAuth');
const assignmentRoutes = require('./routes/assignments');
const queriesRoutes = require('./routes/queries');
const hodRoutes = require('./routes/hod');

// Mount routes
app.use('/api/auth', authRoutes);
app.use('/api/attendance', attendanceRoutes);
app.use('/api/academic', academicRoutes);
app.use('/api/services', serviceRoutes);
app.use('/api/timetable', timetableRoutes);
app.use('/api/beacons', beaconRoutes);
app.use('/api/syllabus', syllabusRoutes);
app.use('/api/teacher', teacherRoutes);
app.use('/api/teacher', teacherAuthRoutes);  // Login & verify under /api/teacher/login
app.use('/api/assignments', assignmentRoutes);
app.use('/api/queries', queriesRoutes);
app.use('/api/hod', hodRoutes);

// General Error Handler
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ status: 'error', message: 'Something went wrong!' });
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`✅ Smart Campus Server running on port ${PORT}`);
});
