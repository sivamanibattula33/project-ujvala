const express = require('express');
const router = express.Router();
const prisma = require('../db');

// GET /api/queries - all query tickets with student info
router.get('/', async (req, res) => {
    try {
        const tickets = await prisma.queryTicket.findMany({
            include: {
                student: { select: { name: true, rollNumber: true, section: true } }
            },
            orderBy: { createdAt: 'desc' }
        });

        const formatted = tickets.map(t => ({
            id: t.id,
            studentName: t.student.name,
            rollNumber: t.student.rollNumber,
            section: t.student.section,
            department: t.department,
            description: t.description,
            status: t.status,
            reply: t.reply,
            repliedAt: t.repliedAt,
            createdAt: t.createdAt
        }));

        res.json({ success: true, data: formatted });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, error: 'Failed to fetch queries' });
    }
});

// POST /api/queries/:id/reply - teacher replies to a query
router.post('/:id/reply', async (req, res) => {
    try {
        const { reply } = req.body;
        if (!reply || reply.trim() === '') {
            return res.status(400).json({ success: false, error: 'Reply text is required' });
        }

        const updated = await prisma.queryTicket.update({
            where: { id: req.params.id },
            data: {
                reply: reply.trim(),
                repliedAt: new Date(),
                status: 'APPROVED'
            }
        });

        res.json({ success: true, data: updated });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, error: 'Failed to reply to query' });
    }
});

// POST /api/queries/:id/resolve - mark as resolved
router.post('/:id/resolve', async (req, res) => {
    try {
        const updated = await prisma.queryTicket.update({
            where: { id: req.params.id },
            data: { status: 'APPROVED' }
        });
        res.json({ success: true, data: updated });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, error: 'Failed to resolve query' });
    }
});

// POST /api/queries/:id/deny - deny a query
router.post('/:id/deny', async (req, res) => {
    try {
        const updated = await prisma.queryTicket.update({
            where: { id: req.params.id },
            data: { status: 'DENIED' }
        });
        res.json({ success: true, data: updated });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, error: 'Failed to deny query' });
    }
});

module.exports = router;
