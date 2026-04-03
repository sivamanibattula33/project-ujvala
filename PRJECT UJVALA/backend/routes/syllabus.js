const express = require('express');
const router = express.Router();
const prisma = require('../db');

// GET all available subjects (Master List)
router.get('/subjects', async (req, res) => {
    try {
        const subjects = await prisma.subject.findMany({
            orderBy: { name: 'asc' }
        });
        res.json({ success: true, data: subjects });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, error: 'Failed to retrieve subjects' });
    }
});

// GET all syllabus units (including subject details)
router.get('/', async (req, res) => {
    try {
        const syllabus = await prisma.syllabus.findMany({
            include: { subject: true },
            orderBy: { createdAt: 'asc' }
        });
        
        // Flatten for easier frontend use if preferred
        const formattedData = syllabus.map(item => ({
            ...item,
            subject: item.subject?.name || 'Unknown',
            subjectCode: item.subject?.code || ''
        }));

        res.json({ success: true, data: formattedData });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, error: 'Failed to retrieve syllabus' });
    }
});

// POST a new syllabus unit
router.post('/', async (req, res) => {
    try {
        const { subjectId, unit, topics, status, section } = req.body;
        
        if (!subjectId) {
            return res.status(400).json({ success: false, error: 'subjectId is required' });
        }

        const newItem = await prisma.syllabus.create({
            data: {
                subjectId,
                unit,
                topics,
                status: status || 'PENDING',
                section: section || 'All'
            },
            include: { subject: true }
        });
        res.json({ success: true, data: newItem });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, error: 'Failed to create syllabus item' });
    }
});

// PUT (Update) a syllabus item
router.put('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { subjectId, unit, topics, status, section } = req.body;
        
        const updatedItem = await prisma.syllabus.update({
            where: { id },
            data: {
                subjectId,
                unit,
                topics,
                status,
                section
            },
            include: { subject: true }
        });
        res.json({ success: true, data: updatedItem });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, error: 'Failed to update syllabus item' });
    }
});

// DELETE a syllabus item
router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        await prisma.syllabus.delete({
            where: { id }
        });
        res.json({ success: true, message: 'Item deleted' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, error: 'Failed to delete syllabus item' });
    }
});

module.exports = router;
