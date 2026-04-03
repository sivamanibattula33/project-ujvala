const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

const STATUSES = {
  PRESENT: 'PRESENT',
  ABSENT: 'ABSENT',
  ON_DUTY: 'ON_DUTY',
  LATENCY_EXCUSED: 'LATENCY_EXCUSED',
};

function randomStatus() {
  // Weighted random for realistic attendance:
  // PRESENT 78%, ABSENT 15%, ON_DUTY 4%, LATENCY_EXCUSED 3%
  const r = Math.random() * 100;
  if (r < 78) return STATUSES.PRESENT;
  if (r < 93) return STATUSES.ABSENT;
  if (r < 97) return STATUSES.ON_DUTY;
  return STATUSES.LATENCY_EXCUSED;
}

function toNoonDate(d) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate(), 12, 0, 0, 0);
}

async function main() {
  const students = await prisma.student.findMany({
    select: { id: true, rollNumber: true },
    orderBy: { rollNumber: 'asc' },
  });

  // Remove existing attendance so we can regenerate cleanly.
  await prisma.attendance.deleteMany();

  const today = new Date();
  const lookbackDays = 90;
  const records = [];

  for (let i = lookbackDays; i >= 1; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const day = d.getDay();

    // College working days: Monday(1) to Saturday(6)
    if (day === 0) continue; // Skip Sunday

    const classDate = toNoonDate(d);

    for (const s of students) {
      records.push({
        studentId: s.id,
        date: classDate,
        status: randomStatus(),
      });
    }
  }

  // Insert in chunks for stability.
  const chunkSize = 5000;
  for (let i = 0; i < records.length; i += chunkSize) {
    const chunk = records.slice(i, i + chunkSize);
    await prisma.attendance.createMany({ data: chunk });
  }

  console.log(`Students processed: ${students.length}`);
  console.log(`Attendance rows inserted: ${records.length}`);
}

main()
  .catch((err) => {
    console.error('Failed to backfill attendance:', err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

