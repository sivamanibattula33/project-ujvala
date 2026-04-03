const prisma = require('./db.js');
const bcrypt = require('bcrypt');
require('dotenv').config();

const faculty = [
    {
        employeeId: 'FAC001',
        name: 'Dr. Kavitha Rao',
        email: 'kavitha.rao@smartcampus.edu',
        department: 'Computer Science & Engineering',
        role: 'TEACHER',
        password: 'Faculty@123'
    },
    {
        employeeId: 'FAC002',
        name: 'Prof. Suresh Nair',
        email: 'suresh.nair@smartcampus.edu',
        department: 'Computer Science & Engineering',
        role: 'TEACHER',
        password: 'Faculty@123'
    },
    {
        employeeId: 'FAC003',
        name: 'Dr. Priya Menon',
        email: 'priya.menon@smartcampus.edu',
        department: 'Computer Science & Engineering',
        role: 'TEACHER',
        password: 'Faculty@123'
    },
    {
        employeeId: 'FAC004',
        name: 'Prof. Rajan Pillai',
        email: 'rajan.pillai@smartcampus.edu',
        department: 'Computer Science & Engineering',
        role: 'TEACHER',
        password: 'Faculty@123'
    },
    {
        employeeId: 'HOD001',
        name: 'Dr. Anand Kumar',
        email: 'hod.cse@smartcampus.edu',
        department: 'Computer Science & Engineering',
        role: 'HOD',
        password: 'Hod@2025'
    }
];

async function main() {
    console.log('🚀 Seeding Faculty Members...');

    for (const f of faculty) {
        const passwordHash = await bcrypt.hash(f.password, 10);
        await prisma.teacher.upsert({
            where: { employeeId: f.employeeId },
            update: { name: f.name, passwordHash, department: f.department, role: f.role },
            create: {
                employeeId: f.employeeId,
                name: f.name,
                email: f.email,
                department: f.department,
                role: f.role,
                passwordHash
            }
        });
        console.log(`  ✓ ${f.role}: ${f.name} (${f.employeeId}) — password: ${f.password}`);
    }

    console.log('\n✅ Faculty seeded successfully!');
    console.log('\n📋 Login Credentials:');
    console.log('  Teacher: FAC001 / Faculty@123');
    console.log('  HOD:     HOD001 / Hod@2025');
}

main()
    .catch(e => {
        console.error('❌ Seed failed:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
