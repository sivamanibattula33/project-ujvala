const jwt = require('jsonwebtoken');
const jwtSecret = require('../config/jwt');

function requireAuth(req, res, next) {
    try {
        const header = req.headers.authorization;
        if (!header || !header.startsWith('Bearer ')) {
            return res.status(401).json({ success: false, message: 'Missing Authorization token' });
        }

        const token = header.slice('Bearer '.length);

        const payload = jwt.verify(token, jwtSecret);
        req.user = {
            rollNumber: payload.rollNumber,
            studentId: payload.studentId,
            role: payload.role,
        };

        return next();
    } catch (err) {
        return res.status(401).json({ success: false, message: 'Invalid or expired token' });
    }
}

module.exports = requireAuth;

