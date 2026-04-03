const express = require('express');
const router = express.Router();
const prisma = require('../db');
const requireAuth = require('../middleware/auth');
const aiService = require('../services/aiService');

// Feature 2: Academic scores
router.get('/scores/:studentId', requireAuth, async (req, res) => {
    try {
        if (req.params.studentId !== req.user.rollNumber) {
            return res.status(403).json({ success: false, message: 'Forbidden' });
        }

        const student = await prisma.student.findUnique({
            where: { rollNumber: req.params.studentId },
            include: {
                scores: true,
                academicStats: true
            }
        });

        if (!student) return res.status(404).json({ success: false, error: 'Student not found' });

        res.json({
            studentId: student.rollNumber,
            cgpa: student.academicStats?.cgpa || 0.0,
            scores: student.scores.map(s => ({
                subject: s.subject,
                term: s.term,
                internal: s.internal,
                external: s.external,
                total: s.total
            }))
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, error: 'Failed to retrieve academic scores' });
    }
});

// Feature 3: Student Interest Taker
router.post('/interest', requireAuth, async (req, res) => {
    // Left unstructured for now, can map to ML pipeline later
    const { interests } = req.body;
    res.json({ success: true, message: 'Interests registered', interests });
});

// Feature 5: Placement & Career Guidance Profile
router.get('/placement/:studentId', requireAuth, async (req, res) => {
    try {
        if (req.params.studentId !== req.user.rollNumber) {
            return res.status(403).json({ success: false, message: 'Forbidden' });
        }

        const student = await prisma.student.findUnique({ where: { rollNumber: req.params.studentId } });
        if (!student) return res.status(404).json({ success: false, error: 'Student not found' });

        const stats = await prisma.academicProfile.findUnique({
            where: { studentId: student.id }
        });

        if (!stats) return res.status(404).json({ success: false, error: 'Stats missing' });

        res.json({
            studentId: req.params.studentId,
            mlAnalysis: {
                topSkill: stats.topSkill,
                improvementArea: stats.improvementArea,
                placementProbability: stats.placementProbability,
                recommendedCompanies: stats.recommendedCompanies
            }
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, error: 'Failed to retrieve ML stats' });
    }
});

// ==========================================
// AI Features for Student App
// ==========================================

// Personalized study plan
router.post('/ai/study-plan/:studentId', requireAuth, async (req, res) => {
    try {
        if (req.params.studentId !== req.user.rollNumber) {
            return res.status(403).json({ success: false, message: 'Forbidden' });
        }

        const student = await prisma.student.findUnique({
            where: { rollNumber: req.params.studentId },
            include: { academicStats: true, scores: true }
        });

        if (!student) {
            return res.status(404).json({ success: false, message: 'Student not found' });
        }

        const studentData = {
            name: student.name,
            cgpa: student.academicStats?.cgpa || 0,
            midTerm: student.scores[0]?.internal || 0,
            internal: Math.floor((student.scores[0]?.internal || 0) * 0.8),
            assignment: Math.floor((student.scores[0]?.total || 0) * 0.2),
            section: student.section
        };

        const prompt = `
        Create a personalized study plan for this student:
        
        Student Profile:
        - Name: ${studentData.name}
        - CGPA: ${studentData.cgpa}
        - Mid-term: ${studentData.midTerm}/100
        - Internal: ${studentData.internal}/100
        - Assignment: ${studentData.assignment}/100
        - Section: ${studentData.section}
        
        Provide:
        1. Daily study schedule
        2. Subject-wise focus areas
        3. Study techniques based on performance
        4. Time management tips
        5. Weekly goals and milestones
        6. Preparation strategies for exams
        
        Format as actionable advice for the student.
        `;

        const studyPlan = await aiService.callAI(prompt);

        res.json({ 
            success: true, 
            data: studyPlan
        });
    } catch (error) {
        console.error('Error generating study plan:', error);
        res.status(500).json({ success: false, error: 'Failed to generate study plan' });
    }
});

// Career guidance based on performance
router.post('/ai/career-guidance/:studentId', requireAuth, async (req, res) => {
    try {
        if (req.params.studentId !== req.user.rollNumber) {
            return res.status(403).json({ success: false, message: 'Forbidden' });
        }

        const student = await prisma.student.findUnique({
            where: { rollNumber: req.params.studentId },
            include: { academicStats: true, scores: true }
        });

        if (!student) {
            return res.status(404).json({ success: false, message: 'Student not found' });
        }

        const studentData = {
            name: student.name,
            cgpa: student.academicStats?.cgpa || 0,
            section: student.section
        };

        const prompt = `
        Provide career guidance for this student:
        
        Student Profile:
        - Name: ${studentData.name}
        - CGPA: ${studentData.cgpa}
        - Section: ${studentData.section}
        
        Recommend:
        1. Career paths suitable for their academic performance
        2. Higher education options
        3. Skill development recommendations
        4. Industry opportunities
        5. Internship suggestions
        6. Professional certifications to pursue
        
        Focus on realistic and achievable career options.
        `;

        const careerGuidance = await aiService.callAI(prompt);

        res.json({ 
            success: true, 
            data: careerGuidance
        });
    } catch (error) {
        console.error('Error generating career guidance:', error);
        res.status(500).json({ success: false, error: 'Failed to generate career guidance' });
    }
});

// Academic performance improvement tips
router.post('/ai/improvement-tips/:studentId', requireAuth, async (req, res) => {
    try {
        if (req.params.studentId !== req.user.rollNumber) {
            return res.status(403).json({ success: false, message: 'Forbidden' });
        }

        const student = await prisma.student.findUnique({
            where: { rollNumber: req.params.studentId },
            include: { academicStats: true, scores: true }
        });

        if (!student) {
            return res.status(404).json({ success: false, message: 'Student not found' });
        }

        const studentData = {
            name: student.name,
            cgpa: student.academicStats?.cgpa || 0,
            midTerm: student.scores[0]?.internal || 0,
            internal: Math.floor((student.scores[0]?.internal || 0) * 0.8),
            assignment: Math.floor((student.scores[0]?.total || 0) * 0.2)
        };

        const prompt = `
        Provide academic improvement tips for this student:
        
        Student Performance:
        - Name: ${studentData.name}
        - CGPA: ${studentData.cgpa}
        - Mid-term: ${studentData.midTerm}/100
        - Internal: ${studentData.internal}/100
        - Assignment: ${studentData.assignment}/100
        
        Provide specific tips for:
        1. Improving weak subject areas
        2. Better study habits
        3. Time management
        4. Exam preparation strategies
        5. Note-taking techniques
        6. Stress management during exams
        
        Make advice practical and easy to implement.
        `;

        const improvementTips = await aiService.callAI(prompt);

        res.json({ 
            success: true, 
            data: improvementTips
        });
    } catch (error) {
        console.error('Error generating improvement tips:', error);
        res.status(500).json({ success: false, error: 'Failed to generate improvement tips' });
    }
});

module.exports = router;
