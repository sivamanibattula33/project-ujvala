const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const rawCsv = `Section,Day,Start_Time,End_Time,Subject
A,Mon,09:00,10:00,P&S
A,Mon,10:00,11:00,DLCO
A,Mon,11:00,12:00,DBMS
A,Mon,12:30,13:30,ML
A,Mon,13:30,14:20,DBMS Lab A
A,Mon,14:20,15:10,DBMS Lab A
A,Tue,09:00,10:00,DLCO
A,Tue,10:00,11:00,ML
A,Tue,11:00,12:00,P&S
A,Tue,12:30,13:30,DBMS
A,Tue,13:30,14:20,OT
A,Tue,14:20,15:10,DLCO
A,Tue,15:10,16:00,APT
A,Wed,10:00,11:00,Hackathon Lab A
A,Wed,11:00,12:00,Hackathon Lab A
A,Wed,12:30,13:30,OT
A,Wed,13:30,14:20,AI&ML Lab A
A,Wed,14:20,15:10,AI&ML Lab A
A,Thu,09:00,10:00,ML
A,Thu,10:00,11:00,OT
A,Thu,11:00,12:00,ML
A,Thu,12:30,13:30,P&S
A,Thu,13:30,14:20,OT
A,Thu,14:20,15:10,DBMS
A,Thu,15:10,16:00,DBMS
A,Fri,09:00,10:00,Full Stack Lab A
A,Fri,10:00,11:00,Full Stack Lab A
A,Fri,11:00,12:00,Full Stack Lab A
A,Fri,12:30,13:30,ML
A,Fri,13:30,14:20,P&S
A,Fri,14:20,15:10,DBMS
A,Fri,15:10,16:00,DLCO
A,Sat,10:00,11:00,DTI A
A,Sat,11:00,12:00,DTI A
A,Sat,12:30,13:30,P&S
A,Sat,13:30,14:20,DLCO
A,Sat,14:20,15:10,OT
A,Sat,15:10,16:00,SS
B,Mon,09:00,10:00,ML
B,Mon,10:00,11:00,DBMS
B,Mon,11:00,12:00,DLCO
B,Mon,12:30,13:30,P&S
B,Mon,13:30,14:20,AI&ML Lab B
B,Mon,14:20,15:10,AI&ML Lab B
B,Tue,09:00,10:00,P&S
B,Tue,10:00,11:00,OT
B,Tue,11:00,12:00,ML
B,Tue,12:30,13:30,DLCO
B,Tue,13:30,14:20,DBMS
B,Tue,14:20,15:10,SS
B,Tue,15:10,16:00,APT
B,Wed,09:00,10:00,DBMS
B,Wed,10:00,11:00,DBMS
B,Wed,11:00,12:00,ML
B,Wed,12:30,13:30,OT
B,Wed,13:30,14:20,P&S
B,Wed,14:20,15:10,DLCO
B,Wed,15:10,16:00,DLCO
B,Thu,09:00,10:00,DLCO
B,Thu,10:00,11:00,ML
B,Thu,11:00,12:00,P&S
B,Thu,12:30,13:30,DBMS
B,Thu,13:30,14:20,OT
B,Thu,14:20,15:10,ML
B,Thu,15:10,16:00,ML
B,Fri,09:00,10:00,Hackathon Lab B
B,Fri,10:00,11:00,Hackathon Lab B
B,Fri,11:00,12:00,Hackathon Lab B
B,Fri,12:30,13:30,P&S
B,Fri,13:30,14:20,DLCO
B,Fri,14:20,15:10,OT
B,Fri,15:10,16:00,DBMS
B,Sat,10:00,11:00,DTI B
B,Sat,11:00,12:00,DTI B
B,Sat,12:30,13:30,ML
B,Sat,13:30,14:20,OT
B,Sat,14:20,15:10,DLCO
B,Sat,15:10,16:00,SS
C,Mon,09:00,10:00,Full Stack Lab C
C,Mon,10:00,11:00,Full Stack Lab C
C,Mon,11:00,12:00,Full Stack Lab C
C,Mon,12:30,13:30,APT
C,Mon,13:30,14:20,Hackathon Lab C
C,Mon,14:20,15:10,Hackathon Lab C
C,Tue,09:00,10:00,DBMS Lab C
C,Tue,10:00,11:00,DBMS Lab C
C,Tue,11:00,12:00,DBMS Lab C
C,Tue,12:30,13:30,P&S
C,Tue,13:30,14:20,DLCO
C,Tue,14:20,15:10,SS
C,Tue,15:10,16:00,DBMS
C,Wed,09:00,10:00,ML
C,Wed,10:00,11:00,OT
C,Wed,11:00,12:00,OT
C,Wed,12:30,13:30,DLCO
C,Wed,13:30,14:20,DBMS
C,Wed,14:20,15:10,P&S
C,Wed,15:10,16:00,P&S
C,Thu,09:00,10:00,DTI C
C,Thu,10:00,11:00,DTI C
C,Thu,11:00,12:00,DTI C
C,Thu,12:30,13:30,OT
C,Thu,13:30,14:20,DLCO
C,Thu,14:20,15:10,P&S
C,Thu,15:10,16:00,ML
C,Fri,09:00,10:00,DBMS
C,Fri,10:00,11:00,DBMS
C,Fri,11:00,12:00,ML
C,Fri,12:30,13:30,P&S
C,Fri,13:30,14:20,OT
C,Fri,14:20,15:10,OT
C,Fri,15:10,16:00,ML
C,Sat,09:00,10:00,ML
C,Sat,10:00,11:00,DLCO
C,Sat,11:00,12:00,DLCO
C,Sat,12:30,13:30,DBMS
C,Sat,13:30,14:20,AI&ML Lab C
C,Sat,14:20,15:10,AI&ML Lab C`;

const dayMapping = {
    'Mon': 'Monday',
    'Tue': 'Tuesday',
    'Wed': 'Wednesday',
    'Thu': 'Thursday',
    'Fri': 'Friday',
    'Sat': 'Saturday',
    'Sun': 'Sunday'
};

const defaultSubjects = ['P&S', 'DLCO', 'DBMS', 'ML', 'OT', 'SS', 'APT', 'Full Stack', 'Hackathon', 'DTI', 'AI&ML'];
const facultyMapping = {
    'P&S': 'Dr. Sharma',
    'DLCO': 'Prof. Kumar',
    'DBMS': 'Dr. Rao',
    'ML': 'Dr. Reddy',
    'OT': 'Prof. Nair',
    'SS': 'Dr. Pillai',
    'APT': 'Prof. Desai',
    'Full Stack': 'Dr. Singh',
    'Hackathon': 'Prof. Patel',
    'DTI': 'Dr. Iyer',
    'AI&ML': 'Dr. Menon',
};

async function seedData() {
    try {
        console.log('Fetching all students...');
        const students = await prisma.student.findMany({ orderBy: { rollNumber: 'asc' } });
        console.log(`Found ${students.length} students. Categorizing by section...`);

        // Assign Sections A, B, C (72 each ideally as per requirement)
        let AChunk = [];
        let BChunk = [];
        let CChunk = [];
        
        let i = 0;
        for (const s of students) {
            let section = 'A';
            if (i >= 72 && i < 144) section = 'B';
            if (i >= 144) section = 'C';

            // Exception: The user's mock Shyam Sundar if not alphabetically sorted appropriately
            if (s.rollNumber === '24A31A43G7') section = 'A';
            
            await prisma.student.update({
                where: { id: s.id },
                data: { section }
            });

            if (section === 'A') AChunk.push(s);
            if (section === 'B') BChunk.push(s);
            if (section === 'C') CChunk.push(s);

            i++;
        }
        console.log(`Updated sections: A (${AChunk.length}), B (${BChunk.length}), C (${CChunk.length})`);

        // Seed Timetable
        console.log('Clearing old timetable...');
        await prisma.timetable.deleteMany();

        console.log('Parsing timetable CSV...');
        const lines = rawCsv.split('\n').filter(l => l.trim().length > 0 && !l.startsWith('Section,'));
        
        const timetableEntries = lines.map(line => {
            const [section, day, startTime, endTime, subject] = line.split(',');
            // Figure out base subject for faculty
            let baseSubject = subject;
            for (let s of defaultSubjects) {
                if (subject.includes(s)) baseSubject = s;
            }
            const faculty = facultyMapping[baseSubject] || 'Prof. TBA';
            const room = subject.includes('Lab') ? 'Lab ' + section : 'Room ' + (section === 'A' ? '201' : section === 'B' ? '202' : '203');

            return {
                section: section.trim(),
                dayOfWeek: dayMapping[day.trim()],
                startTime: startTime.trim(),
                endTime: endTime.trim(),
                subject: subject.trim(),
                room: room,
                faculty: faculty
            };
        });

        console.log(`Inserting ${timetableEntries.length} timetable entries...`);
        await prisma.timetable.createMany({ data: timetableEntries });

        console.log('Clearing old attendance and score data...');
        await prisma.attendance.deleteMany();
        await prisma.score.deleteMany();

        console.log('Processing students for Attendance and Scores...');
        
        // Let's create an array of all past 90 days to generate attendance
        const attendanceDays = Array.from({length: 90}, (_, index) => {
            const d = new Date();
            d.setDate(d.getDate() - (90 - index));
            return d;
        }).filter(d => d.getDay() !== 0); // Exclude Sundays

        let processedCounter = 0;
        for (const s of students) {
            // scores
            const scoreData = defaultSubjects.slice(0, 6).map((sub, idx) => ({
                studentId: s.id,
                term: 'Spring 2025',
                subject: sub,
                internal: 30 + Math.floor(Math.random() * 20),
                external: 50 + Math.floor(Math.random() * 40),
                total: 0 // Will accumulate
            })).map(sc => ({...sc, total: sc.internal + sc.external}));

            await prisma.score.createMany({ data: scoreData });

            // attendance
            const attendanceRecords = attendanceDays.map(date => {
                // 85% probability of being Present
                const isPresent = Math.random() < 0.85;
                return {
                    studentId: s.id,
                    date: date,
                    status: isPresent ? 'PRESENT' : 'ABSENT' // 'PRESENT', 'ABSENT', 'ON_DUTY', 'LATENCY_EXCUSED' (enum)
                };
            });

            await prisma.attendance.createMany({ data: attendanceRecords });
            
            processedCounter++;
            if (processedCounter % 50 === 0) console.log(`Processed ${processedCounter} students...`);
        }

        console.log('All updates complete!');
        
    } catch (e) {
        console.error('Error during seeding:', e);
    } finally {
        await prisma.$disconnect();
    }
}

seedData();
