require('dotenv').config();
const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt');
const p = new PrismaClient();

async function testAuth() {
    const student = await p.student.findUnique({ where: { rollNumber: '24A31A43G7' } });
    console.log('Student found:', student ? student.rollNumber : 'no');
    
    if (student) {
        const hash = student.passwordHash;
        const testPasswords = ['shyam@123', 'campus@2025', 'password123', 'admin', 'password'];
        
        for (const pwd of testPasswords) {
            const match = await bcrypt.compare(pwd, hash);
            console.log(`Password "${pwd}" matches? ${match}`);
        }
    }
}

testAuth().finally(() => p.$disconnect());
