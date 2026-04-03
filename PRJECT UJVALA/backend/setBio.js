require('dotenv').config();
const { PrismaClient } = require('@prisma/client');
const p = new PrismaClient();

async function setBio() {
    await p.student.updateMany({
        where: {},
        data: { biometricId: 'DEVICE-1234' }
    });
    console.log('Biometric IDs set for all users!');
}
setBio().finally(() => p.$disconnect());
