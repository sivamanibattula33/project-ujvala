const express = require('express');
const router = express.Router();
const prisma = require('../db');

// Get timetable for a specific day
// GET /api/timetable/:day
router.get('/:day', async (req, res) => {
    try {
        const { day } = req.params;
        
        const validDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
        const formattedDay = day.charAt(0).toUpperCase() + day.slice(1).toLowerCase();

        if (!validDays.includes(formattedDay)) {
            return res.status(400).json({ error: 'Invalid day of week' });
        }

        const { rollNumber } = req.query;
        let section = 'A'; // Default to A if not provided

        if (rollNumber) {
            const student = await prisma.student.findUnique({
                where: { rollNumber },
                select: { section: true }
            });
            if (student && student.section) {
                section = student.section;
            }
        }

        const dailySchedule = await prisma.timetable.findMany({
            where: { 
                dayOfWeek: formattedDay,
                OR: [
                    { section: section },
                    { section: "" }
                ]
            },
            orderBy: { startTime: 'asc' }
        });

        res.json({
            day: formattedDay,
            schedule: dailySchedule
        });
    } catch (err) {
        console.error("Timetable fetch error:", err);
        res.status(500).json({ error: 'Failed to retrieve timetable' });
    }
});

module.exports = router;
