const express = require('express');
const router = express.Router();
const prisma = require('../db');
const requireAuth = require('../middleware/auth');

// Feature 4: OD Permission Automation / Leave Requests
router.post('/od-request', requireAuth, async (req, res) => {
    try {
        const { dates, reason, eventDetails } = req.body; // In app.js it sends: dates, reason, eventDetails
        const student = await prisma.student.findUnique({ where: { rollNumber: req.user.rollNumber }});
        if (!student) return res.status(404).json({ success: false, error: 'User missing' });

        // Split dates if possible, or just jam it into startDate for now
        const request = await prisma.leaveRequest.create({
            data: {
                studentId: student.id,
                startDate: dates,
                endDate: dates, // simplify for now, could parse range
                reason: `${reason} ${eventDetails ? `[Event: ${eventDetails}]` : ''}`
            }
        });
        res.json({ success: true, status: 'Pending Approval', requestId: request.id });
    } catch (e) {
        console.error(e);
        res.status(500).json({ success: false, error: 'DB Error' });
    }
});

router.get('/od-request/:studentId', requireAuth, async (req, res) => {
    try {
        if (req.params.studentId !== req.user.rollNumber) return res.status(403).json({ success: false, message: 'Forbidden' });
        
        const student = await prisma.student.findUnique({ where: { rollNumber: req.params.studentId }});
        if (!student) return res.status(404).json({ success: false, error: 'User missing' });

        const history = await prisma.leaveRequest.findMany({
            where: { studentId: student.id },
            orderBy: { createdAt: 'desc' }
        });
        
        res.json({ success: true, history });
    } catch(e) {
        res.status(500).json({ success: false, error: 'DB Error' });
    }
});

// Feature 6: Events Organization
router.get('/events', async (req, res) => {
    try {
        const events = await prisma.event.findMany({
            orderBy: { date: 'asc' },
            take: 10
        });
        
        res.json({
            success: true,
            onCampus: events.filter(e => e.type === 'onCampus'),
            offCampus: events.filter(e => e.type !== 'onCampus')
        });
    } catch (e) {
        res.status(500).json({ error: 'Error fetching events' });
    }
});

router.post('/events/register', requireAuth, async (req, res) => {
    try {
        const { eventId } = req.body;
        const student = await prisma.student.findUnique({ where: { rollNumber: req.user.rollNumber }});
        if (!student) return res.status(404).json({ success: false, error: 'User missing' });

        const existing = await prisma.eventRegistration.findFirst({
            where: { studentId: student.id, eventId: eventId }
        });
        if (existing) return res.json({ success: false, message: 'Already registered' });

        await prisma.eventRegistration.create({
            data: { studentId: student.id, eventId: eventId }
        });
        res.json({ success: true, message: 'Successfully registered for event' });
    } catch(e) {
        res.status(500).json({ success: false, error: 'Event registration failed' });
    }
});

// Feature 7: L&F (Lost and Found)
router.post('/lost-found', requireAuth, async (req, res) => {
    const { item } = req.body;
    try {
        const student = await prisma.student.findUnique({ where: { rollNumber: req.user.rollNumber }});
        if(student) {
            await prisma.serviceRequest.create({
                data: { studentId: student.id, type: 'LOST_FOUND', description: item }
            });
        }
        res.json({ success: true, message: 'Item reported successfully' });
    } catch(e) {
        res.status(500).json({ success: false, error: 'Error' });
    }
});

// Feature 8: Digital Token
router.get('/tokens/:studentId', requireAuth, (req, res) => {
    if (req.params.studentId !== req.user.rollNumber) {
        return res.status(403).json({ success: false, message: 'Forbidden' });
    }
    return res.status(501).json({ success: false, message: 'Digital tokens are not implemented yet' });
});

// Feature 9: Student Queries
router.post('/query', requireAuth, async (req, res) => {
    const { department, question } = req.body;
    try {
        const student = await prisma.student.findUnique({ where: { rollNumber: req.user.rollNumber }});
        if (!student) return res.status(404).json({ success: false, error: 'User missing' });

        const ticket = await prisma.queryTicket.create({
            data: { studentId: student.id, department: department || 'General', description: question }
        });

        res.json({ success: true, ticketId: ticket.id, status: ticket.status });
    } catch(e) {
        res.status(500).json({ success: false, error: 'Error submitting query' });
    }
});

router.get('/query/:studentId', requireAuth, async (req, res) => {
    try {
        if (req.params.studentId !== req.user.rollNumber) return res.status(403).json({ success: false, message: 'Forbidden' });
        
        const student = await prisma.student.findUnique({ where: { rollNumber: req.params.studentId }});
        if (!student) return res.status(404).json({ success: false, error: 'User missing' });

        const tickets = await prisma.queryTicket.findMany({
            where: { studentId: student.id },
            orderBy: { createdAt: 'desc' }
        });
        
        res.json({ success: true, tickets });
    } catch(e) {
        res.status(500).json({ success: false, error: 'DB Error' });
    }
});

module.exports = router;
