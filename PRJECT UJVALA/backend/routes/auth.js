const express = require('express');
const router = express.Router();
const prisma = require('../db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const jwtSecret = require('../config/jwt');

function signAccessToken(user) {
    return jwt.sign(
        { rollNumber: user.rollNumber, studentId: user.id, role: 'student', tokenType: 'access' },
        jwtSecret,
        { expiresIn: process.env.JWT_EXPIRES_IN || '15m' }
    );
}

function signRefreshToken(user) {
    return jwt.sign(
        { rollNumber: user.rollNumber, studentId: user.id, role: 'student', tokenType: 'refresh' },
        jwtSecret,
        { expiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '30d' }
    );
}

router.post('/login', async (req, res) => {
    try {
        const { rollNumber, password } = req.body;

        if (!rollNumber) {
            return res.status(400).json({ success: false, message: 'rollNumber is required' });
        }

        const user = await prisma.student.findUnique({
            where: { rollNumber }
        });

        if (!user) {
            return res.status(401).json({ success: false, message: 'Invalid Student ID or Password' });
        }

        if (!password) {
            return res.status(400).json({ success: false, message: 'password is required' });
        }

        // Backward compat: allow old plaintext passwordHash values.
        // New seeds/imports should store bcrypt hashes in passwordHash.
        const stored = user.passwordHash;
        const isBcryptHash = typeof stored === 'string' && stored.startsWith('$2');
        const ok = isBcryptHash ? await bcrypt.compare(password, stored) : stored === password;

        if (!ok) {
            return res.status(401).json({ success: false, message: 'Invalid Student ID or Password' });
        }

        const accessToken = signAccessToken(user);
        const refreshToken = signRefreshToken(user);

        return res.json({
            success: true,
            token: accessToken,
            refreshToken,
            user: { rollNumber: user.rollNumber, name: user.name, role: 'student' }
        });
    } catch (error) {
        console.error("Login DB Error:", error);
        res.status(500).json({ success: false, message: 'Server Internal Error' });
    }
});

router.post('/refresh', async (req, res) => {
    try {
        const { refreshToken } = req.body || {};
        if (!refreshToken) {
            return res.status(400).json({ success: false, message: 'refreshToken is required' });
        }

        const payload = jwt.verify(refreshToken, jwtSecret);
        if (payload.tokenType !== 'refresh') {
            return res.status(401).json({ success: false, message: 'Invalid refresh token' });
        }

        const user = await prisma.student.findUnique({ where: { id: payload.studentId } });
        if (!user) {
            return res.status(401).json({ success: false, message: 'Invalid refresh token' });
        }

        const accessToken = signAccessToken(user);
        const nextRefreshToken = signRefreshToken(user);
        return res.json({
            success: true,
            token: accessToken,
            refreshToken: nextRefreshToken,
            user: { rollNumber: user.rollNumber, name: user.name, role: 'student' }
        });
    } catch (error) {
        return res.status(401).json({ success: false, message: 'Invalid or expired refresh token' });
    }
});

router.get('/profile/:rollNumber', async (req, res) => {
    try {
        const { rollNumber } = req.params;
        const profile = await prisma.student.findUnique({
            where: { rollNumber }
        });
        if (!profile) return res.status(404).json({ success: false, message: 'Student not found' });
        res.json({ success: true, profile });
    } catch (e) {
        res.status(500).json({ success: false });
    }
});

router.post('/profile/:rollNumber/image', async (req, res) => {
    try {
        const { rollNumber } = req.params;
        const { profileImage } = req.body;

        if (!profileImage) {
            return res.status(400).json({ success: false, message: 'profileImage is required' });
        }

        const student = await prisma.student.update({
            where: { rollNumber },
            data: { profileImage }
        });

        res.json({ success: true, student });
    } catch (e) {
        if (e.code === 'P2025') {
            return res.status(404).json({ success: false, message: 'Student not found' });
        }
        console.error('Profile image update error:', e);
        res.status(500).json({ success: false });
    }
});

module.exports = router;
