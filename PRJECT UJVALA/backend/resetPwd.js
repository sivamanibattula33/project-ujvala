const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt');
const p = new PrismaClient();

async function reset() {
    const hash = await bcrypt.hash('password@123', 10);
    await p.student.update({
        where: { rollNumber: '24A31A43G7' },
        data: { passwordHash: hash }
    });
    console.log('Password for 24A31A43G7 changed to password@123');
}
reset().finally(() => p.$disconnect());
