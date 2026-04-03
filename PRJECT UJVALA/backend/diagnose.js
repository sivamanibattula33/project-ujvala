require('dotenv').config();
const { PrismaClient } = require('@prisma/client');
const p = new PrismaClient();

async function main() {
    try {
        const student = await p.student.findFirst();
        console.log('DB OK:', JSON.stringify(student));

        const count = await p.student.count();
        console.log('Total students:', count);
        
        const sample = await p.student.findMany({ take: 3, select: { rollNumber: true, name: true, passwordHash: true } });
        console.log('Sample students:', JSON.stringify(sample));
    } catch (e) {
        console.error('DB ERROR:', e.message);
    } finally {
        await p.$disconnect();
    }
}

main();
