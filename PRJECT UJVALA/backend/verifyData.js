const fs = require('fs');
const path = require('path');
const csv = require('csv-parser');
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();
const csvPath = path.join(__dirname, '../resources/24 Batch Profile Data - Sheet1.csv');
const exportPath = path.join(__dirname, 'students_export.json');

async function verifyData() {
  const csvRolls = [];

  await new Promise((resolve, reject) => {
    fs.createReadStream(csvPath)
      .pipe(csv({ skipLines: 1 }))
      .on('data', (row) => {
        const roll = row['Roll.No']?.trim();
        if (roll) {
          csvRolls.push(roll);
        }
      })
      .on('end', () => resolve())
      .on('error', (err) => reject(err));
  });

  const csvUnique = new Set(csvRolls);
  const csvDuplicateCount = csvRolls.length - csvUnique.size;

  const dbStudents = await prisma.student.findMany({ orderBy: { rollNumber: 'asc' }, select: { rollNumber: true, name: true, biometricId: true, createdAt: true, updatedAt: true } });
  const dbRolls = dbStudents.map((s) => s.rollNumber);
  const dbUnique = new Set(dbRolls);
  const dbDuplicateCount = dbRolls.length - dbUnique.size;

  const missingFromDb = csvRolls.filter((roll) => !dbUnique.has(roll));
  const extraInDb = dbRolls.filter((roll) => !csvUnique.has(roll));

  fs.writeFileSync(exportPath, JSON.stringify(dbStudents, null, 2));

  console.log('--- verification summary ---');
  console.log('csv rows:', csvRolls.length);
  console.log('csv unique rolls:', csvUnique.size);
  console.log('csv duplicate rolls:', csvDuplicateCount);
  console.log('db rows:', dbRolls.length);
  console.log('db unique rolls:', dbUnique.size);
  console.log('db duplicate rolls:', dbDuplicateCount);
  console.log('missing from db:', missingFromDb.length);
  console.log('extra in db:', extraInDb.length);
  console.log('students export:', exportPath);

  if (missingFromDb.length > 0) {
    console.log('missing examples:', missingFromDb.slice(0, 10));
  }
  if (extraInDb.length > 0) {
    console.log('extra examples:', extraInDb.slice(0, 10));
  }

  let status = 'PASSED';
  if (csvRolls.length !== dbRolls.length || csvUnique.size !== dbUnique.size || csvDuplicateCount || dbDuplicateCount || missingFromDb.length || extraInDb.length) {
    status = 'FAILED';
  }

  console.log('status:', status);
  await prisma.$disconnect();

  if (status === 'FAILED') {
    process.exit(1);
  }
}

verifyData().catch(async (err) => {
  console.error('verifyData error', err);
  await prisma.$disconnect();
  process.exit(1);
});
