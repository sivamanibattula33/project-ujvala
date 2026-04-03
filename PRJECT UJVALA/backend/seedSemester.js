const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// Helper to parse "dd-mm-yyyy" into a JS Date (UTC midnight)
function parseDate(d) {
  const [day, month, year] = d.split('-').map(Number);
  return new Date(Date.UTC(year, month - 1, day));
}

async function main() {
  console.log('Seeding academic calendar (SemesterPhase & WeekSchedule)...');

  // Clear existing data (weeks first due to FK)
  await prisma.weekSchedule.deleteMany();
  await prisma.semesterPhase.deleteMany();

  const phases = [
    {
      phase: 'Semester Start',
      description: 'Commencement of Class Work',
      startDate: '03-12-2025',
      endDate: '03-12-2025',
      duration: '1 Day',
    },
    {
      phase: 'Instruction',
      description: 'I Unit of Instructions',
      startDate: '03-12-2025',
      endDate: '19-01-2026',
      duration: '6 Weeks',
    },
    {
      phase: 'Holiday',
      description: 'Pongal Holidays',
      startDate: '10-01-2026',
      endDate: '17-01-2026',
      duration: '1 Week',
    },
    {
      phase: 'Instruction',
      description: 'I Unit of Instructions (Continued)',
      startDate: '19-01-2026',
      endDate: '09-02-2026',
      duration: '3 Weeks',
    },
    {
      phase: 'Exam',
      description: 'I Mid Examinations',
      startDate: '07-02-2026',
      endDate: '14-02-2026',
      duration: '1 Week',
    },
    {
      phase: 'Instruction',
      description: 'II Unit of Instructions',
      startDate: '16-02-2026',
      endDate: '20-04-2026',
      duration: '9 Weeks',
    },
    {
      phase: 'Exam',
      description: 'II Mid Examinations',
      startDate: '18-04-2026',
      endDate: '25-04-2026',
      duration: '1 Week',
    },
    {
      phase: 'Preparation',
      description: 'Preparation & Practicals',
      startDate: '27-04-2026',
      endDate: '02-05-2026',
      duration: '1 Week',
    },
    {
      phase: 'Final Exam',
      description: 'End Examinations',
      startDate: '04-05-2026',
      endDate: '16-05-2026',
      duration: '2 Weeks',
    },
  ];

  const createdPhases = [];
  for (const p of phases) {
    const created = await prisma.semesterPhase.create({
      data: {
        phase: p.phase,
        description: p.description,
        startDate: parseDate(p.startDate),
        endDate: parseDate(p.endDate),
        duration: p.duration,
      },
    });
    createdPhases.push(created);
  }

  // Map to find phase by a date range overlap
  function findPhaseIdForRange(start, end) {
    return createdPhases.find((p) => {
      return (
        start <= p.endDate &&
        end >= p.startDate
      );
    })?.id ?? null;
  }

  const weeks = [
    { weekNumber: 1,  startDate: '04-12-2025', endDate: '06-12-2025', workingDays: 3, remarks: 'Classwork' },
    { weekNumber: 2,  startDate: '08-12-2025', endDate: '13-12-2025', workingDays: 6, remarks: 'Classwork' },
    { weekNumber: 3,  startDate: '15-12-2025', endDate: '20-12-2025', workingDays: 6, remarks: 'Classwork' },
    { weekNumber: 4,  startDate: '22-12-2025', endDate: '27-12-2025', workingDays: 5, remarks: 'Classwork' },
    { weekNumber: 5,  startDate: '29-12-2025', endDate: '03-01-2026', workingDays: 6, remarks: 'Classwork' },
    { weekNumber: 6,  startDate: '05-01-2026', endDate: '10-01-2026', workingDays: 6, remarks: 'Classwork' },
    { weekNumber: 7,  startDate: '12-01-2026', endDate: '17-01-2026', workingDays: 0, remarks: 'Pongal Holidays' },
    { weekNumber: 8,  startDate: '19-01-2026', endDate: '24-01-2026', workingDays: 6, remarks: 'Classwork' },
    { weekNumber: 9,  startDate: '26-01-2026', endDate: '31-01-2026', workingDays: 5, remarks: 'Classwork' },
    { weekNumber: 10, startDate: '02-02-2026', endDate: '07-02-2026', workingDays: 6, remarks: 'Classwork' },
    { weekNumber: 11, startDate: '09-02-2026', endDate: '14-02-2026', workingDays: 0, remarks: 'I Mid Exams' },
    { weekNumber: 12, startDate: '16-02-2026', endDate: '21-02-2026', workingDays: 6, remarks: 'Classwork' },
    { weekNumber: 13, startDate: '23-02-2026', endDate: '28-02-2026', workingDays: 6, remarks: 'Classwork' },
    { weekNumber: 14, startDate: '02-03-2026', endDate: '07-03-2026', workingDays: 6, remarks: 'Classwork' },
    { weekNumber: 15, startDate: '09-03-2026', endDate: '14-03-2026', workingDays: 6, remarks: 'Classwork' },
    { weekNumber: 16, startDate: '16-03-2026', endDate: '21-03-2026', workingDays: 6, remarks: 'Classwork' },
    { weekNumber: 17, startDate: '23-03-2026', endDate: '28-03-2026', workingDays: 5, remarks: 'Classwork' },
    { weekNumber: 18, startDate: '30-03-2026', endDate: '04-04-2026', workingDays: 6, remarks: 'Classwork' },
    { weekNumber: 19, startDate: '06-04-2026', endDate: '11-04-2026', workingDays: 6, remarks: 'Classwork' },
    { weekNumber: 20, startDate: '13-04-2026', endDate: '18-04-2026', workingDays: 5, remarks: 'Classwork' },
    { weekNumber: 21, startDate: '20-04-2026', endDate: '25-04-2026', workingDays: 0, remarks: 'II Mid Exams' },
    { weekNumber: 22, startDate: '27-04-2026', endDate: '02-05-2026', workingDays: 0, remarks: 'Preparation' },
    { weekNumber: 23, startDate: '04-05-2026', endDate: '16-05-2026', workingDays: 0, remarks: 'End Exams' },
  ];

  for (const w of weeks) {
    const start = parseDate(w.startDate);
    const end = parseDate(w.endDate);
    const phaseId = findPhaseIdForRange(start, end);

    await prisma.weekSchedule.create({
      data: {
        weekNumber: w.weekNumber,
        startDate: start,
        endDate: end,
        workingDays: w.workingDays,
        remarks: w.remarks,
        semesterPhaseId: phaseId,
      },
    });
  }

  console.log('Done seeding academic calendar.');
}

main()
  .catch((e) => {
    console.error('Error in seedSemester:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

