const express = require('express');
const router = express.Router();
const prisma = require('../db');

// GET /api/assignments - list all
router.get('/', async (req, res) => {
    try {
        const assignments = await prisma.assignment.findMany({
            include: { subject: { select: { name: true, code: true } } },
            orderBy: { createdAt: 'desc' }
        });

        const formatted = assignments.map(a => ({
            id: a.id,
            title: a.title,
            description: a.description,
            subject: a.subject?.name || 'General',
            subjectCode: a.subject?.code || '',
            section: a.section,
            dueDate: a.dueDate,
            type: a.type,
            maxMarks: a.maxMarks,
            status: a.status,
            createdBy: a.createdBy,
            createdAt: a.createdAt
        }));

        res.json({ success: true, data: formatted });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, error: 'Failed to fetch assignments' });
    }
});

// POST /api/assignments - create new
router.post('/', async (req, res) => {
    try {
        const { title, description, subjectId, section, dueDate, type, maxMarks, createdBy } = req.body;

        if (!title || !dueDate || !createdBy) {
            return res.status(400).json({ success: false, error: 'Title, due date, and createdBy are required' });
        }

        const assignment = await prisma.assignment.create({
            data: {
                title,
                description: description || '',
                subjectId: subjectId || null,
                section: section || 'All',
                dueDate: new Date(dueDate),
                type: type || 'Assignment',
                maxMarks: maxMarks ? parseInt(maxMarks) : 100,
                status: 'ACTIVE',
                createdBy
            }
        });

        res.status(201).json({ success: true, data: assignment });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, error: 'Failed to create assignment' });
    }
});

// PUT /api/assignments/:id - update
router.put('/:id', async (req, res) => {
    try {
        const { title, description, status, dueDate, maxMarks } = req.body;
        const updated = await prisma.assignment.update({
            where: { id: req.params.id },
            data: {
                ...(title && { title }),
                ...(description !== undefined && { description }),
                ...(status && { status }),
                ...(dueDate && { dueDate: new Date(dueDate) }),
                ...(maxMarks && { maxMarks: parseInt(maxMarks) })
            }
        });
        res.json({ success: true, data: updated });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, error: 'Failed to update assignment' });
    }
});

// DELETE /api/assignments/:id
router.delete('/:id', async (req, res) => {
    try {
        await prisma.assignment.delete({ where: { id: req.params.id } });
        res.json({ success: true, message: 'Assignment deleted' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, error: 'Failed to delete assignment' });
    }
});

module.exports = router;
