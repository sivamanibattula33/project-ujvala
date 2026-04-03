const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

const topSkills = [
  'Python',
  'Java',
  'Data Analytics',
  'Machine Learning',
  'Node.js',
  'React',
];

const improvementAreas = [
  'Data Structures',
  'DBMS',
  'Mathematics',
  'Communication',
  'Algorithms',
  'Computer Networks',
];

const companyPools = [
  ['TCS', 'Infosys', 'Wipro'],
  ['Accenture', 'Cognizant', 'Capgemini'],
  ['Google', 'Microsoft', 'Amazon'],
  ['IBM', 'Oracle', 'HCL'],
];

function randomCgpa() {
  // Random CGPA in [6.00, 9.14]
  const min = 6.0;
  const max = 9.14;
  const value = min + Math.random() * (max - min);
  return parseFloat(value.toFixed(2));
}

function randomPlacementProbability(cgpa) {
  // Simple bounded mapping from CGPA to probability string.
  const base = Math.round((cgpa / 10) * 100);
  const jitter = Math.floor(Math.random() * 11) - 5; // -5..+5
  const bounded = Math.max(50, Math.min(96, base + jitter));
  return `${bounded}%`;
}

async function main() {
  const students = await prisma.student.findMany({
    select: { id: true, rollNumber: true },
    orderBy: { rollNumber: 'asc' },
  });

  let created = 0;
  let updated = 0;

  for (let i = 0; i < students.length; i++) {
    const student = students[i];
    const cgpa = randomCgpa();
    const topSkill = topSkills[i % topSkills.length];
    const improvementArea = improvementAreas[i % improvementAreas.length];
    const recommendedCompanies = companyPools[i % companyPools.length];
    const placementProbability = randomPlacementProbability(cgpa);

    const existing = await prisma.academicProfile.findUnique({
      where: { studentId: student.id },
      select: { id: true },
    });

    if (existing) {
      await prisma.academicProfile.update({
        where: { studentId: student.id },
        data: {
          cgpa,
          topSkill,
          improvementArea,
          placementProbability,
          recommendedCompanies,
        },
      });
      updated++;
    } else {
      await prisma.academicProfile.create({
        data: {
          studentId: student.id,
          cgpa,
          topSkill,
          improvementArea,
          placementProbability,
          recommendedCompanies,
        },
      });
      created++;
    }
  }

  console.log(`Academic profiles processed: ${students.length}`);
  console.log(`Created: ${created}, Updated: ${updated}`);
}

main()
  .catch((err) => {
    console.error('Failed to backfill academic profiles:', err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

