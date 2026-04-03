const { PrismaClient } = require('@prisma/client');
const fs = require('fs');
const path = require('path');

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding subjects from resources.md...');
  
  // Path to resources.md - adjusted for the current directory structure
  // Current: PRJECT UJVALA/backend/seedSubjects.js
  // Target: UJVALA Teacher/teacher-dashbaord/resources.md
  // Parent of "PRJECT UJVALA" and "UJVALA Teacher" contains both
  const resourcesPath = path.join(__dirname, '..', '..', 'UJVALA Teacher', 'teacher-dashbaord', 'resources.md');
  
  if (!fs.existsSync(resourcesPath)) {
    console.error('Resources file not found at:', resourcesPath);
    process.exit(1);
  }

  const rawData = fs.readFileSync(resourcesPath, 'utf8');
  const data = JSON.parse(rawData);

  const allItems = [
    ...(data.subjects || []).map(s => ({ ...s, type: 'Theory' })),
    ...(data.labs || []).map(l => ({ ...l, type: 'Lab' })),
    ...(data.activities || []).map(a => ({ ...a, type: 'Activity' }))
  ];

  for (const item of allItems) {
    const ltp = item.LTP || { lecture: 0, tutorial: 0, practical: 0 };
    
    await prisma.subject.upsert({
      where: { code: item.code },
      update: {
        name: item.name,
        type: item.type,
        category: item.category || null,
        credits: item.credits,
        lecture: ltp.lecture || 0,
        tutorial: ltp.tutorial || 0,
        practical: ltp.practical || 0,
        hasLab: item.hasLab || false,
        labCode: item.labCode || null,
      },
      create: {
        code: item.code,
        name: item.name,
        type: item.type,
        category: item.category || null,
        credits: item.credits,
        lecture: ltp.lecture || 0,
        tutorial: ltp.tutorial || 0,
        practical: ltp.practical || 0,
        hasLab: item.hasLab || false,
        labCode: item.labCode || null,
      },
    });
    console.log(`Synced: ${item.name} (${item.code})`);
  }

  console.log('Seeding complete.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
