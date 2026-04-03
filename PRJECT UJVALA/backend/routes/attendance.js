const express = require('express');
const router = express.Router();
const prisma = require('../db');
const requireAuth = require('../middleware/auth');
const { markAutomaticAbsences } = require('../auto-absence');

const goodStatuses = new Set(['PRESENT', 'ON_DUTY', 'LATENCY_EXCUSED']);

function toLocalISODate(d) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
}

function shortDayLabel(d) {
    // JS getDay: 0=Sun..6=Sat
    return ['S', 'M', 'T', 'W', 'T', 'F', 'S'][d.getDay()];
}

function computeLast7AndStreak(isoToStatus) {
    const today = new Date();

    // oldest -> newest
    const last7 = [];
    for (let i = 6; i >= 0; i--) {
        const dt = new Date(today);
        dt.setDate(today.getDate() - i);
        const isoDate = toLocalISODate(dt);
        const status = isoToStatus[isoDate] || null;
        last7.push({
            isoDate,
            dayLabel: shortDayLabel(dt),
            status,
            isGood: status ? goodStatuses.has(status) : false,
        });
    }

    // consecutive streak ending today
    let streak = 0;
    for (let i = 0; i <= 6; i++) {
        const dt = new Date(today);
        dt.setDate(today.getDate() - i);
        const isoDate = toLocalISODate(dt);
        const status = isoToStatus[isoDate] || null;
        if (status && goodStatuses.has(status)) streak++;
        else break;
    }

    const goodCount = last7.reduce((acc, x) => acc + (x.isGood ? 1 : 0), 0);
    const currentAttendance = Math.round((goodCount / 7) * 100);

    return { last7, streak, currentAttendance };
}

// Feature 1: Interactive Attendance & streaks
router.get('/streak/:studentId', requireAuth, async (req, res) => {
    try {
        if (req.params.studentId !== req.user.rollNumber) {
            return res.status(403).json({ success: false, message: 'Forbidden' });
        }

        // Pull enough history to cover gaps + streak.
        const threshold = new Date();
        threshold.setDate(threshold.getDate() - 30);

        const student = await prisma.student.findUnique({
            where: { rollNumber: req.params.studentId },
            include: {
                attendances: {
                    where: { date: { gte: threshold } },
                    orderBy: { date: 'desc' },
                    take: 60
                }
            }
        });

        if (!student) return res.status(404).json({ success: false, message: 'Student missing' });

        const isoToStatus = {};
        for (const a of student.attendances) {
            const iso = toLocalISODate(new Date(a.date));
            // keep the most recent record for that day (array is date desc)
            if (!isoToStatus[iso]) isoToStatus[iso] = a.status;
        }

        const { last7, streak, currentAttendance } = computeLast7AndStreak(isoToStatus);

        return res.json({
            success: true,
            studentId: req.params.studentId,
            streak,
            currentAttendance,
            history: last7.map(x => x.status),
            last7,
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to compute streak' });
    }
});

router.post('/mark', requireAuth, async (req, res) => {
    const { location, timestamp, status, beaconUuid } = req.body;
    try {
        const student = await prisma.student.findUnique({ where: { rollNumber: req.user.rollNumber }});
        if (!student) return res.status(404).json({ error: 'Not found' });

        // If beacon UUID provided, validate it's an active beacon
        let beacon = null;
        if (beaconUuid) {
            beacon = await prisma.beacon.findFirst({
                where: {
                    uuid: beaconUuid.toLowerCase(),
                    isActive: true
                }
            });
            
            if (!beacon) {
                return res.status(400).json({ error: 'Invalid or inactive beacon' });
            }
        }

        // Check for duplicate attendance today
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);

        const existingAttendance = await prisma.attendance.findFirst({
            where: {
                studentId: student.id,
                date: {
                    gte: today,
                    lt: tomorrow
                }
            }
        });

        if (existingAttendance) {
            return res.status(400).json({ error: 'Attendance already marked for today' });
        }

        const recorded = await prisma.attendance.create({
            data: {
                studentId: student.id,
                date: timestamp ? new Date(timestamp) : new Date(),
                status: status || 'PRESENT',
                beaconId: beacon?.id,
                location: location || (beacon ? `BEACON_${beacon.uuid}` : 'MANUAL')
            },
            include: {
                beacon: true
            }
        });

        res.json({ 
            success: true, 
            message: 'Attendance recorded successfully', 
            data: recorded 
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to record attendance' });
    }
});

// Teacher Dashboard View
router.get('/dashboard', async (req, res) => {
    try {
        const total = await prisma.student.count();
        res.json({
            totalStudents: total,
            presentCount: total, // Map logic later
            classPercentage: 100
        });
    } catch (err) {
        res.status(500).json({ error: 'Error' });
    }
});

// Dynamic Leaderboard View
router.get('/leaderboard', requireAuth, async (req, res) => {
    try {
        const threshold = new Date();
        threshold.setDate(threshold.getDate() - 30);

        const students = await prisma.student.findMany({
            include: {
                attendances: {
                    where: { date: { gte: threshold } },
                    orderBy: { date: 'desc' },
                    take: 120,
                }
            }
        });

        const leaderboard = students.map(s => {
            const isoToStatus = {};
            for (const a of s.attendances) {
                const iso = toLocalISODate(new Date(a.date));
                if (!isoToStatus[iso]) isoToStatus[iso] = a.status;
            }

            const { streak } = computeLast7AndStreak(isoToStatus);
            return { rollNumber: s.rollNumber, name: s.name, streak };
        });

        // Sort descending by streak
        leaderboard.sort((a, b) => b.streak - a.streak);

        res.json({ success: true, leaderboard });
    } catch (e) {
        res.status(500).json({ error: 'DB Error fetching leaderboard' });
    }
});

// Automatic absence marking endpoint
router.post('/mark-absent-auto', requireAuth, async (req, res) => {
    try {
        // Only teachers or admins can trigger this
        if (!['TEACHER', 'ADMIN', 'HOD'].includes(req.user.role)) {
            return res.status(403).json({ success: false, message: 'Unauthorized' });
        }

        const result = await markAutomaticAbsences();
        
        if (result.success) {
            res.json({ 
                success: true, 
                message: 'Automatic absence marking completed',
                data: result 
            });
        } else {
            res.json({ 
                success: false, 
                message: result.message || 'Automatic absence marking failed',
                data: result 
            });
        }
    } catch (error) {
        console.error('Error in automatic absence marking:', error);
        res.status(500).json({ success: false, error: 'Internal server error' });
    }
});

module.exports = router;
