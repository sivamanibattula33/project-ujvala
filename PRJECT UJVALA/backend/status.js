require('dotenv').config();
const { PrismaClient } = require('@prisma/client');
const p = new PrismaClient();

async function main() {
    const shyam = await p.student.findUnique({ where: { rollNumber: '24A31A43G7' }, select: { rollNumber: true, name: true, passwordHash: true } });
    console.log('Shyam Sundar lookup:', JSON.stringify(shyam));

    const counts = await Promise.all([
        p.student.count(),
        p.timetable.count(),
        p.event.count(),
        p.score.count(),
        p.attendance.count(),
        p.serviceRequest.count(),
    ]);
    console.log('Students:', counts[0]);
    console.log('Timetable slots:', counts[1]);
    console.log('Events:', counts[2]);
    console.log('Score records:', counts[3]);
    console.log('Attendance records:', counts[4]);
    console.log('Service requests:', counts[5]);

    // Show a few sample rolls to understand the real format
    const samples = await p.student.findMany({ take: 5, select: { rollNumber: true, name: true } });
    console.log('\nSample rows:', JSON.stringify(samples, null, 2));
}

main().finally(() => p.$disconnect());
