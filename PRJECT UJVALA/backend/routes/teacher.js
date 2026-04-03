const express = require('express');
const router = express.Router();
const prisma = require('../db');
const { assignStudentSections } = require('../assign-sections');
const aiService = require('../services/aiService');

// GET all students with performance metrics
router.get('/students', async (req, res) => {
    try {
        const students = await prisma.student.findMany({
            include: { academicStats: true, scores: true },
            orderBy: { name: 'asc' }
        });

        const formattedStudents = students.map(student => {
            const stats = student.academicStats || {};
            const scores = student.scores || [];
            const latestScore = scores[0] || {};
            
            // Calculate total progress as weighted average
            const midTermWeight = 0.3;
            const internalWeight = 0.3;
            const assignmentWeight = 0.2;
            const finalWeight = 0.2;
            
            const midTermScore = latestScore.internal || 0;
            const internalScore = Math.floor((latestScore.internal || 0) * 0.8);
            const assignmentScore = Math.floor((latestScore.total || 0) * 0.2);
            const finalScore = latestScore.final || 0;
            
            const totalProgress = Math.round(
                (midTermScore * midTermWeight) +
                (internalScore * internalWeight) +
                (assignmentScore * assignmentWeight) +
                (finalScore * finalWeight)
            );
            
            return {
                id: student.id,
                name: student.name,
                rollNumber: student.rollNumber,
                section: student.section || 'N/A',
                profileImage: student.profileImage || null,
                cgpa: stats.cgpa || 0.0,
                midTerm: midTermScore,
                internal: internalScore,
                assignment: assignmentScore,
                final: finalScore,
                totalProgress,
                status: (stats.cgpa || 0) >= 9.0 ? 'Excellence' : ((stats.cgpa || 0) >= 7.5 ? 'On Track' : 'Needs Support'),
                atRisk: (stats.cgpa || 0) < 7.0
            };
        });

        res.json({ success: true, data: formattedStudents });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, error: 'Failed to fetch student data' });
    }
});

// GET aggregated analytics
router.get('/analytics', async (req, res) => {
    try {
        const students = await prisma.student.findMany({ include: { academicStats: true } });
        const total = students.length;
        const passed = students.filter(s => (s.academicStats?.cgpa || 0) >= 6.0).length;
        const failed = total - passed;
        const avgCgpa = total > 0 ? (students.reduce((acc, s) => acc + (s.academicStats?.cgpa || 0), 0) / total).toFixed(2) : 0;
        const atRisk = students.filter(s => (s.academicStats?.cgpa || 0) < 7.0).length;
        const topPerformers = students
            .filter(s => s.academicStats)
            .sort((a, b) => b.academicStats.cgpa - a.academicStats.cgpa)
            .slice(0, 3)
            .map(s => ({ name: s.name, cgpa: s.academicStats.cgpa, rollNumber: s.rollNumber }));

        res.json({
            success: true,
            data: { totalStudents: total, passRate: total > 0 ? Math.round((passed / total) * 100) : 0, passedCount: passed, failedCount: failed, averageCgpa: avgCgpa, atRiskCount: atRisk, topPerformers }
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, error: 'Failed to fetch analytics' });
    }
});

// GET attendance by date
router.get('/attendance', async (req, res) => {
    try {
        const { date } = req.query;
        let targetDate, nextDate;

            const getDayStart = (isoDateString) => {
            const d = new Date(`${isoDateString}T00:00:00`);
            d.setMilliseconds(0);
            return d;
        };

        if (date) {
            targetDate = getDayStart(date);
            nextDate = getDayStart(date);
            nextDate.setDate(nextDate.getDate() + 1);
        } else {
            targetDate = new Date();
            targetDate.setHours(0, 0, 0, 0);
            targetDate.setMilliseconds(0);
            nextDate = new Date(targetDate);
            nextDate.setDate(nextDate.getDate() + 1);
        }

        // Get attendance records for the requested date
        const attendances = await prisma.attendance.findMany({
            where: {
                date: { gte: targetDate, lt: nextDate }
            },
            include: {
                student: { select: { name: true, rollNumber: true, section: true } }
            }
        });

        // Get all students
        const allStudents = await prisma.student.findMany({
            select: { id: true, name: true, rollNumber: true, section: true },
            orderBy: { name: 'asc' }
        });

        // Merge: students with their attendance status (default ABSENT if no record)
        const attendanceMap = {};
        attendances.forEach(a => { attendanceMap[a.studentId] = a.status; });

        const result = allStudents.map(s => ({
            studentId: s.id,
            name: s.name,
            rollNumber: s.rollNumber,
            section: s.section || 'N/A',
            status: attendanceMap[s.id] || 'NO_RECORD'
        }));

        const stats = {
            present: result.filter(r => r.status === 'PRESENT').length,
            absent: result.filter(r => r.status === 'ABSENT').length,
            onDuty: result.filter(r => r.status === 'ON_DUTY').length,
            noRecord: result.filter(r => r.status === 'NO_RECORD').length,
            total: result.length
        };

        res.json({ success: true, date: targetDate.toISOString().split('T')[0], data: result, stats });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, error: 'Failed to fetch attendance' });
    }
});

// GET dynamic notifications
router.get('/notifications', async (req, res) => {
    try {
        const notifications = [];

        // Critical: students with low attendance (< 75% in last 30 days)
        const allStudents = await prisma.student.findMany({
            include: {
                attendances: {
                    where: { date: { gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) } }
                }
            }
        });

        const lowAttendanceStudents = allStudents.filter(s => {
            const total = s.attendances.length;
            if (total === 0) return false;
            const present = s.attendances.filter(a => a.status === 'PRESENT').length;
            return (present / total) < 0.75;
        });

        if (lowAttendanceStudents.length > 0) {
            notifications.push({
                id: 'notif-low-att',
                type: 'CRITICAL',
                title: `Low Attendance Alert: ${lowAttendanceStudents.length} Student(s)`,
                message: `${lowAttendanceStudents.map(s => s.name).slice(0, 3).join(', ')}${lowAttendanceStudents.length > 3 ? ` and ${lowAttendanceStudents.length - 3} more` : ''} are below 75% attendance in the last 30 days.`,
                createdAt: new Date().toISOString(),
                isRead: false
            });
        }

        // Warning: pending query tickets
        const pendingQueries = await prisma.queryTicket.count({ where: { status: 'PENDING' } });
        if (pendingQueries > 0) {
            notifications.push({
                id: 'notif-pending-queries',
                type: 'WARNING',
                title: `${pendingQueries} Pending Student Quer${pendingQueries === 1 ? 'y' : 'ies'}`,
                message: `You have ${pendingQueries} unanswered student query ticket${pendingQueries === 1 ? '' : 's'} awaiting your response.`,
                createdAt: new Date().toISOString(),
                isRead: false
            });
        }

        // Info: students at academic risk (CGPA < 7.0)
        const riskyStudents = await prisma.academicProfile.count({ where: { cgpa: { lt: 7.0 } } });
        if (riskyStudents > 0) {
            notifications.push({
                id: 'notif-academic-risk',
                type: 'WARNING',
                title: `${riskyStudents} Academic Risk Student(s)`,
                message: `${riskyStudents} student(s) have a CGPA below 7.0 and require immediate academic support.`,
                createdAt: new Date().toISOString(),
                isRead: false
            });
        }

        // Info: recent assignments
        const recentAssignments = await prisma.assignment.count({
            where: { createdAt: { gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) } }
        });
        if (recentAssignments > 0) {
            notifications.push({
                id: 'notif-assignments',
                type: 'INFO',
                title: `${recentAssignments} Assignment(s) Created This Week`,
                message: `You have created ${recentAssignments} assignment(s) in the last 7 days. Check due dates to ensure timely grading.`,
                createdAt: new Date().toISOString(),
                isRead: false
            });
        }

        res.json({ success: true, data: notifications });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, error: 'Failed to fetch notifications' });
    }
});

// Upload marks for students
router.post('/upload-marks', async (req, res) => {
    try {
        const { studentId, marks } = req.body;
        
        if (!studentId || !marks) {
            return res.status(400).json({ success: false, message: 'Student ID and marks are required' });
        }
        
        const student = await prisma.student.findUnique({
            where: { id: studentId }
        });
        
        if (!student) {
            return res.status(404).json({ success: false, message: 'Student not found' });
        }
        
        // Create or update score record
        const score = await prisma.score.upsert({
            where: {
                studentId_type: {
                    studentId: studentId,
                    type: marks.type || 'SEMESTER'
                }
            },
            update: {
                internal: marks.internal || 0,
                external: marks.external || 0,
                total: marks.total || (marks.internal || 0) + (marks.external || 0),
                final: marks.final || 0,
                updatedAt: new Date()
            },
            create: {
                studentId: studentId,
                type: marks.type || 'SEMESTER',
                internal: marks.internal || 0,
                external: marks.external || 0,
                total: marks.total || (marks.internal || 0) + (marks.external || 0),
                final: marks.final || 0,
                createdAt: new Date(),
                updatedAt: new Date()
            }
        });
        
        res.json({ 
            success: true, 
            message: 'Marks uploaded successfully',
            data: score 
        });
    } catch (error) {
        console.error('Error uploading marks:', error);
        res.status(500).json({ success: false, error: 'Failed to upload marks' });
    }
});

// Bulk upload marks for multiple students
router.post('/bulk-upload-marks', async (req, res) => {
    try {
        const { marksData } = req.body;
        
        if (!Array.isArray(marksData) || marksData.length === 0) {
            return res.status(400).json({ success: false, message: 'Valid marks data array is required' });
        }
        
        const results = [];
        
        for (const markData of marksData) {
            try {
                const { studentId, marks } = markData;
                
                const student = await prisma.student.findUnique({
                    where: { id: studentId }
                });
                
                if (!student) {
                    results.push({ studentId, success: false, error: 'Student not found' });
                    continue;
                }
                
                const score = await prisma.score.upsert({
                    where: {
                        studentId_type: {
                            studentId: studentId,
                            type: marks.type || 'SEMESTER'
                        }
                    },
                    update: {
                        internal: marks.internal || 0,
                        external: marks.external || 0,
                        total: marks.total || (marks.internal || 0) + (marks.external || 0),
                        final: marks.final || 0,
                        updatedAt: new Date()
                    },
                    create: {
                        studentId: studentId,
                        type: marks.type || 'SEMESTER',
                        internal: marks.internal || 0,
                        external: marks.external || 0,
                        total: marks.total || (marks.internal || 0) + (marks.external || 0),
                        final: marks.final || 0,
                        createdAt: new Date(),
                        updatedAt: new Date()
                    }
                });
                
                results.push({ studentId, success: true, data: score });
            } catch (error) {
                results.push({ studentId: markData.studentId, success: false, error: error.message });
            }
        }
        
        const successCount = results.filter(r => r.success).length;
        const failureCount = results.length - successCount;
        
        res.json({ 
            success: true, 
            message: `Bulk upload completed: ${successCount} successful, ${failureCount} failed`,
            data: results 
        });
    } catch (error) {
        console.error('Error in bulk upload marks:', error);
        res.status(500).json({ success: false, error: 'Failed to upload marks' });
    }
});

// Assign students to sections
router.post('/assign-sections', async (req, res) => {
    try {
        const result = await assignStudentSections();
        
        if (result.success) {
            res.json({ 
                success: true, 
                message: 'Student sections assigned successfully',
                data: result 
            });
        } else {
            res.json({ 
                success: false, 
                message: 'Section assignment failed',
                error: result.error 
            });
        }
    } catch (error) {
        console.error('Error assigning sections:', error);
        res.status(500).json({ success: false, error: 'Failed to assign sections' });
    }
});

// Get students by section
router.get('/students/:section', async (req, res) => {
    try {
        const { section } = req.params;
        
        const students = await prisma.student.findMany({
            where: { section: section.toUpperCase() },
            include: { academicStats: true, scores: true },
            orderBy: { rollNumber: 'asc' }
        });

        const formattedStudents = students.map(student => {
            const stats = student.academicStats || {};
            const scores = student.scores || [];
            const latestScore = scores[0] || {};
            
            // Calculate total progress as weighted average
            const midTermWeight = 0.3;
            const internalWeight = 0.3;
            const assignmentWeight = 0.2;
            const finalWeight = 0.2;
            
            const midTermScore = latestScore.internal || 0;
            const internalScore = Math.floor((latestScore.internal || 0) * 0.8);
            const assignmentScore = Math.floor((latestScore.total || 0) * 0.2);
            const finalScore = latestScore.final || 0;
            
            const totalProgress = Math.round(
                (midTermScore * midTermWeight) +
                (internalScore * internalWeight) +
                (assignmentScore * assignmentWeight) +
                (finalScore * finalWeight)
            );
            
            return {
                id: student.id,
                name: student.name,
                rollNumber: student.rollNumber,
                section: student.section || 'N/A',
                profileImage: student.profileImage || null,
                cgpa: stats.cgpa || 0.0,
                midTerm: midTermScore,
                internal: internalScore,
                assignment: assignmentScore,
                final: finalScore,
                totalProgress,
                status: (stats.cgpa || 0) >= 9.0 ? 'Excellence' : ((stats.cgpa || 0) >= 7.5 ? 'On Track' : 'Needs Support'),
                atRisk: (stats.cgpa || 0) < 7.0
            };
        });

        res.json({ success: true, data: formattedStudents });
    } catch (error) {
        console.error('Error fetching section students:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch section students' });
    }
});

// AI Endpoints for Teacher Dashboard

// Analyze student performance with AI
router.post('/ai/analyze-student/:studentId', async (req, res) => {
    try {
        const { studentId } = req.params;
        
        const student = await prisma.student.findUnique({
            where: { id: studentId },
            include: { academicStats: true, scores: true }
        });
        
        if (!student) {
            return res.status(404).json({ success: false, message: 'Student not found' });
        }
        
        const studentData = {
            name: student.name,
            rollNumber: student.rollNumber,
            section: student.section,
            cgpa: student.academicStats?.cgpa || 0,
            midTerm: student.scores[0]?.internal || 0,
            internal: Math.floor((student.scores[0]?.internal || 0) * 0.8),
            assignment: Math.floor((student.scores[0]?.total || 0) * 0.2),
            totalProgress: req.body.totalProgress || 0,
            status: (student.academicStats?.cgpa || 0) >= 9.0 ? 'Excellence' : ((student.academicStats?.cgpa || 0) >= 7.5 ? 'On Track' : 'Needs Support')
        };
        
        const analysis = await aiService.analyzeStudentPerformance(studentData);
        
        res.json({ 
            success: true, 
            data: analysis,
            student: studentData
        });
    } catch (error) {
        console.error('Error analyzing student:', error);
        res.status(500).json({ success: false, error: 'Failed to analyze student' });
    }
});

// Generate AI feedback for student
router.post('/ai/generate-feedback/:studentId', async (req, res) => {
    try {
        const { studentId } = req.params;
        const { assessmentType } = req.body;
        
        const student = await prisma.student.findUnique({
            where: { id: studentId },
            include: { academicStats: true, scores: true }
        });
        
        if (!student) {
            return res.status(404).json({ success: false, message: 'Student not found' });
        }
        
        const studentData = {
            name: student.name,
            rollNumber: student.rollNumber,
            midTerm: student.scores[0]?.internal || 0,
            internal: Math.floor((student.scores[0]?.internal || 0) * 0.8),
            assignment: Math.floor((student.scores[0]?.total || 0) * 0.2)
        };
        
        const feedback = await aiService.generateStudentFeedback(studentData, assessmentType);
        
        res.json({ 
            success: true, 
            data: feedback
        });
    } catch (error) {
        console.error('Error generating feedback:', error);
        res.status(500).json({ success: false, error: 'Failed to generate feedback' });
    }
});

// Get academic recommendations
router.post('/ai/recommendations/:studentId', async (req, res) => {
    try {
        const { studentId } = req.params;
        
        const student = await prisma.student.findUnique({
            where: { id: studentId },
            include: { academicStats: true, scores: true }
        });
        
        if (!student) {
            return res.status(404).json({ success: false, message: 'Student not found' });
        }
        
        const studentData = {
            name: student.name,
            rollNumber: student.rollNumber,
            cgpa: student.academicStats?.cgpa || 0,
            totalProgress: req.body.totalProgress || 0,
            status: (student.academicStats?.cgpa || 0) >= 9.0 ? 'Excellence' : ((student.academicStats?.cgpa || 0) >= 7.5 ? 'On Track' : 'Needs Support'),
            section: student.section
        };
        
        const recommendations = await aiService.getAcademicRecommendations(studentData);
        
        res.json({ 
            success: true, 
            data: recommendations
        });
    } catch (error) {
        console.error('Error getting recommendations:', error);
        res.status(500).json({ success: false, error: 'Failed to get recommendations' });
    }
});

// Generate class performance summary
router.post('/ai/class-summary', async (req, res) => {
    try {
        const students = await prisma.student.findMany({
            include: { academicStats: true, scores: true }
        });
        
        const total = students.length;
        const avgCgpa = total > 0 ? (students.reduce((acc, s) => acc + (s.academicStats?.cgpa || 0), 0) / total).toFixed(2) : 0;
        const atRisk = students.filter(s => (s.academicStats?.cgpa || 0) < 7.0).length;
        const topPerformers = students.filter(s => (s.academicStats?.cgpa || 0) >= 9.0).slice(0, 5);
        
        const classData = {
            totalStudents: total,
            avgCgpa: avgCgpa,
            attendanceRate: req.body.attendanceRate || 85,
            atRiskCount: atRisk,
            topPerformers: topPerformers.map(s => s.name).join(', ')
        };
        
        const summary = await aiService.generateClassPerformanceSummary(classData);
        
        res.json({ 
            success: true, 
            data: summary
        });
    } catch (error) {
        console.error('Error generating class summary:', error);
        res.status(500).json({ success: false, error: 'Failed to generate class summary' });
    }
});

module.exports = router;
