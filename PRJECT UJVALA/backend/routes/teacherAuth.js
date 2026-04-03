const express = require('express');
const router = express.Router();
const prisma = require('../db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'smart_campus_teacher_jwt_secret_2025';

// POST /api/teacher/login
router.post('/login', async (req, res) => {
    try {
        const { employeeId, password } = req.body;

        if (!employeeId || !password) {
            return res.status(400).json({ success: false, error: 'Employee ID and password are required' });
        }

        const teacher = await prisma.teacher.findUnique({
            where: { employeeId }
        });

        if (!teacher) {
            return res.status(401).json({ success: false, error: 'Invalid credentials' });
        }

        const passwordMatch = await bcrypt.compare(password, teacher.passwordHash);
        if (!passwordMatch) {
            return res.status(401).json({ success: false, error: 'Invalid credentials' });
        }

        const token = jwt.sign(
            {
                id: teacher.id,
                employeeId: teacher.employeeId,
                name: teacher.name,
                department: teacher.department,
                role: teacher.role,
            },
            JWT_SECRET,
            { expiresIn: '12h' }
        );

        res.json({
            success: true,
            token,
            teacher: {
                id: teacher.id,
                name: teacher.name,
                employeeId: teacher.employeeId,
                department: teacher.department,
                role: teacher.role,
            }
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, error: 'Login failed' });
    }
});

// GET /api/teacher/verify - verify JWT token
router.get('/verify', (req, res) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({ success: false, error: 'No token provided' });
        }
        const token = authHeader.split(' ')[1];
        const decoded = jwt.verify(token, JWT_SECRET);
        res.json({ success: true, teacher: decoded });
    } catch (err) {
        res.status(401).json({ success: false, error: 'Invalid or expired token' });
    }
});

module.exports = router;
