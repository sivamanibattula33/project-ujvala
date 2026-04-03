const express = require("express");
const path = require("path");
const fs = require("fs");
const multer = require("multer");
const { PrismaClient } = require("@prisma/client");
const aiService = require('../services/aiService');

const router = express.Router();
const prisma = new PrismaClient();

const galleryUploadDir = path.join(__dirname, "..", "uploads", "gallery");
fs.mkdirSync(galleryUploadDir, { recursive: true });

const galleryStorage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, galleryUploadDir),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname || "") || ".jpg";
    const base = path.basename(file.originalname || "image", ext).replace(/[^a-zA-Z0-9._-]/g, "_");
    cb(null, `${Date.now()}-${base}${ext}`);
  },
});

const galleryUpload = multer({
  storage: galleryStorage,
  limits: { fileSize: 20 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (/^image\//i.test(file.mimetype)) return cb(null, true);
    cb(new Error("Only image files are allowed"));
  },
});

// ==========================================
// Gallery Management
// ==========================================

router.get("/gallery", async (req, res) => {
  try {
    const images = await prisma.gallery.findMany({
      orderBy: { date: "desc" }
    });
    res.json({ success: true, data: images });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: "Failed to fetch gallery" });
  }
});

/** Multipart upload: field `image` + title, description, tag, uploadedBy
 *  Path is `/gallery-upload` (not `/gallery/upload`) — Express 5 can fail to match nested paths on sub-routers in some setups. */
router.post("/gallery-upload", (req, res, next) => {
  galleryUpload.single("image")(req, res, (err) => {
    if (err) {
      return res.status(400).json({ success: false, error: err.message || "Upload failed" });
    }
    next();
  });
}, async (req, res) => {
  try {
    const { title, description, tag, uploadedBy } = req.body;
    if (!req.file) {
      return res.status(400).json({ success: false, error: "No image file" });
    }
    if (!title || !String(title).trim()) {
      return res.status(400).json({ success: false, error: "Title is required" });
    }
    if (!uploadedBy || !String(uploadedBy).trim()) {
      return res.status(400).json({ success: false, error: "uploadedBy is required" });
    }
    const host = req.get("host") || `localhost:${process.env.PORT || 3000}`;
    const proto = req.protocol === "https" ? "https" : "http";
    const base = process.env.PUBLIC_BASE_URL || `${proto}://${host}`;
    const imageUrl = `${base}/uploads/gallery/${req.file.filename}`;

    const item = await prisma.gallery.create({
      data: {
        title: String(title).trim(),
        description: description != null && String(description).trim() ? String(description).trim() : null,
        imageUrl,
        tag: tag != null && String(tag).trim() ? String(tag).trim() : "General",
        uploadedBy: String(uploadedBy).trim(),
      },
    });
    res.status(201).json({ success: true, data: item });
  } catch (error) {
    console.error(error);
    if (req.file?.path) {
      try {
        fs.unlinkSync(req.file.path);
      } catch (_) {}
    }
    res.status(500).json({ success: false, error: "Failed to add gallery item" });
  }
});

router.post("/gallery", async (req, res) => {
  const { title, description, imageUrl, tag, uploadedBy } = req.body;
  try {
    const item = await prisma.gallery.create({
      data: { title, description, imageUrl, tag, uploadedBy }
    });
    res.status(201).json({ success: true, data: item });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: "Failed to add gallery item" });
  }
});

router.delete("/gallery/:id", async (req, res) => {
  try {
    const existing = await prisma.gallery.findUnique({ where: { id: req.params.id } });
    if (existing?.imageUrl) {
      const urlPath = existing.imageUrl.replace(/^https?:\/\/[^/]+/i, "");
      if (urlPath.startsWith("/uploads/gallery/")) {
        const filePath = path.join(__dirname, "..", urlPath.replace(/^\//, ""));
        if (fs.existsSync(filePath)) {
          try {
            fs.unlinkSync(filePath);
          } catch (_) {}
        }
      }
    }
    await prisma.gallery.delete({ where: { id: req.params.id } });
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false, error: "Failed to delete item" });
  }
});

// ==========================================
// Hall Of Fame Management
// ==========================================

router.get("/hall-of-fame", async (req, res) => {
  try {
    const hof = await prisma.hallOfFame.findMany({
      include: {
        student: { select: { name: true, rollNumber: true, section: true } }
      },
      orderBy: { awardedAt: "desc" }
    });
    res.json({ success: true, data: hof });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: "Failed to fetch Hall of Fame" });
  }
});

router.post("/hall-of-fame", async (req, res) => {
  const { studentId, title, description, badge, awardedBy } = req.body;
  try {
    const entry = await prisma.hallOfFame.create({
      data: { studentId, title, description, badge, awardedBy }
    });
    res.status(201).json({ success: true, data: entry });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: "Failed to add to Hall of Fame" });
  }
});

router.delete("/hall-of-fame/:id", async (req, res) => {
  try {
    await prisma.hallOfFame.delete({ where: { id: req.params.id } });
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false, error: "Failed to remove entry" });
  }
});

// ==========================================
// OD (Leave Request) Management
// ==========================================

router.get("/leave-requests", async (req, res) => {
  try {
    const requests = await prisma.leaveRequest.findMany({
      include: {
        student: { select: { name: true, rollNumber: true, section: true } }
      },
      orderBy: { createdAt: "desc" }
    });
    res.json({ success: true, data: requests });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: "Failed to fetch OD requests" });
  }
});

router.put("/leave-requests/:id", async (req, res) => {
  const { status } = req.body; // "APPROVED" or "DENIED"
  try {
    const updated = await prisma.leaveRequest.update({
      where: { id: req.params.id },
      data: { status }
    });
    res.json({ success: true, data: updated });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: "Failed to update OD status" });
  }
});

// ==========================================
// HOD dashboard summary (live counts)
// ==========================================

router.get("/summary", async (req, res) => {
  try {
    const [totalFaculty, openODRequests, slotCount, students] = await Promise.all([
      prisma.teacher.count(),
      prisma.leaveRequest.count({ where: { status: "PENDING" } }),
      prisma.timetable.count(),
      prisma.student.findMany({ include: { academicStats: true } }),
    ]);
    const n = students.length;
    const passRate =
      n > 0
        ? Math.round(
            (students.filter((s) => (s.academicStats?.cgpa || 0) >= 6).length / n) * 100
          )
        : 0;
    res.json({
      success: true,
      data: {
        attendanceRate: `${passRate}%`,
        totalFaculty,
        activeClasses: slotCount,
        openODRequests,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: "Failed to load HOD summary" });
  }
});

// ==========================================
// Master Timetable Management
// ==========================================

router.get("/timetable", async (req, res) => {
  try {
    const schedule = await prisma.timetable.findMany({
      include: { subject: true },
      orderBy: [{ dayOfWeek: "asc" }, { startTime: "asc" }]
    });
    res.json({ success: true, data: schedule });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: "Failed to fetch timetable" });
  }
});

router.put("/timetable/:id", async (req, res) => {
  const { subjectName, subjectId, room, faculty, startTime, endTime } = req.body;
  try {
    const updated = await prisma.timetable.update({
      where: { id: req.params.id },
      data: { subjectName, subjectId, room, faculty, startTime, endTime }
    });
    res.json({ success: true, data: updated });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: "Failed to update slot" });
  }
});

// ==========================================
// AI Features for HOD Dashboard
// ==========================================

// Department performance analysis
router.post('/ai/department-analysis', async (req, res) => {
    try {
        const { timeframe } = req.body;
        
        const students = await prisma.student.findMany({
            include: { academicStats: true, attendances: true }
        });
        
        const faculty = await prisma.teacher.findMany();
        
        const n = students.length;
        const analysisData = {
            totalStudents: n,
            avgCgpa: n > 0 ? students.reduce((acc, s) => acc + (s.academicStats?.cgpa || 0), 0) / n : 0,
            atRiskStudents: students.filter(s => (s.academicStats?.cgpa || 0) < 7.0).length,
            totalFaculty: faculty.length,
            timeframe: timeframe || 'current_semester'
        };
        
        const prompt = `
        Analyze this department's performance and provide strategic insights:
        
        Department Data:
        - Total Students: ${analysisData.totalStudents}
        - Average CGPA: ${Number(analysisData.avgCgpa).toFixed(2)}
        - At Risk Students: ${analysisData.atRiskStudents}
        - Total Faculty: ${analysisData.totalFaculty}
        - Timeframe: ${analysisData.timeframe}
        
        Provide:
        1. Overall department health assessment
        2. Strategic recommendations for improvement
        3. Faculty development suggestions
        4. Student success initiatives
        5. Resource allocation recommendations
        
        Format as actionable insights for department leadership.
        `;
        
        const analysis = await aiService.callAI(prompt);
        
        res.json({ 
            success: true, 
            data: analysis,
            metrics: analysisData
        });
    } catch (error) {
        console.error('Error in department analysis:', error);
        res.status(500).json({ success: false, error: 'Failed to analyze department' });
    }
});

// Faculty performance insights
router.post('/ai/faculty-insights', async (req, res) => {
    try {
        const faculty = await prisma.teacher.findMany({
            include: { subjects: true }
        });
        
        const facultyData = faculty.map(f => ({
            name: f.name,
            department: f.department,
            subjectCount: f.subjects?.length || 0,
            subjects: (f.subjects || []).map(s => s.name).join(', ') || 'None listed'
        }));
        
        const prompt = `
        Analyze faculty performance and provide insights:
        
        Faculty Data:
        ${facultyData.map(f => `- ${f.name} (${f.department}): ${f.subjectCount} assigned subjects — ${f.subjects}`).join('\n')}
        
        Provide:
        1. Faculty performance assessment
        2. Professional development recommendations
        3. Teaching improvement suggestions
        4. Department collaboration opportunities
        5. Mentorship program recommendations
        
        Focus on actionable insights for department improvement.
        `;
        
        const insights = await aiService.callAI(prompt);
        
        res.json({ 
            success: true, 
            data: insights,
            facultyCount: faculty.length
        });
    } catch (error) {
        console.error('Error in faculty insights:', error);
        res.status(500).json({ success: false, error: 'Failed to generate faculty insights' });
    }
});

// Academic planning recommendations
router.post('/ai/academic-planning', async (req, res) => {
    try {
        const { semester, goals } = req.body;
        
        const students = await prisma.student.findMany({
            include: { academicStats: true }
        });
        
        const n = students.length;
        const planningData = {
            semester: semester || 'next',
            totalStudents: n,
            currentPerformance: n > 0 ? students.reduce((acc, s) => acc + (s.academicStats?.cgpa || 0), 0) / n : 0,
            goals: goals || 'improve_academic_performance'
        };
        
        const prompt = `
        Provide academic planning recommendations for:
        
        Planning Context:
        - Semester: ${planningData.semester}
        - Total Students: ${planningData.totalStudents}
        - Current Average CGPA: ${Number(planningData.currentPerformance).toFixed(2)}
        - Goals: ${planningData.goals}
        
        Recommend:
        1. Academic initiatives for the semester
        2. Curriculum improvement suggestions
        3. Assessment strategy recommendations
        4. Student support programs
        5. Faculty development needs
        6. Resource planning requirements
        
        Format as strategic recommendations for academic leadership.
        `;
        
        const recommendations = await aiService.callAI(prompt);
        
        res.json({ 
            success: true, 
            data: recommendations
        });
    } catch (error) {
        console.error('Error in academic planning:', error);
        res.status(500).json({ success: false, error: 'Failed to generate academic planning' });
    }
});

module.exports = router;
