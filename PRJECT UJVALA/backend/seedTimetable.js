const prisma = require('./db.js');

const aiCTimetable = [
  // Monday
  { dayOfWeek: 'Monday', startTime: '09:00', endTime: '12:00', subject: 'Full Stack Development-1 Lab', room: 'Lab C', faculty: 'Mrs. P D Sravanthi' },
  { dayOfWeek: 'Monday', startTime: '12:30', endTime: '13:30', subject: 'Aptitude', room: 'CG 7', faculty: 'Mr. Prasad Babu' },
  { dayOfWeek: 'Monday', startTime: '13:30', endTime: '16:00', subject: 'Hackathon Lab', room: 'Lab C', faculty: 'Mr S V S S Kumar' },

  // Tuesday
  { dayOfWeek: 'Tuesday', startTime: '09:00', endTime: '12:00', subject: 'Database Management Systems Lab', room: 'Lab C', faculty: 'Mr. T Jagadeesh / Mr M Veerababu' },
  { dayOfWeek: 'Tuesday', startTime: '12:30', endTime: '13:30', subject: 'Probability & Statistics', room: 'CG 7', faculty: 'Dr. T. Satyanarayana' },
  { dayOfWeek: 'Tuesday', startTime: '13:30', endTime: '14:20', subject: 'Digital Logic and Computer Organization', room: 'CG 7', faculty: 'Mrs S Jyothi' },
  { dayOfWeek: 'Tuesday', startTime: '14:20', endTime: '15:10', subject: 'Softskills', room: 'CG 7', faculty: 'Mr. G. Venkata Ratnam' },
  { dayOfWeek: 'Tuesday', startTime: '15:10', endTime: '16:00', subject: 'Database Management Systems', room: 'CG 7', faculty: 'Mr. T Jagadeesh' },

  // Wednesday
  { dayOfWeek: 'Wednesday', startTime: '09:00', endTime: '10:00', subject: 'Machine Learning', room: 'CG 7', faculty: 'Mrs. P Seshu Kumari' },
  { dayOfWeek: 'Wednesday', startTime: '10:00', endTime: '12:00', subject: 'Optimization Techniques', room: 'CG 7', faculty: 'Mr. M Sunil Raj' },
  { dayOfWeek: 'Wednesday', startTime: '12:30', endTime: '13:30', subject: 'Digital Logic and Computer Organization', room: 'CG 7', faculty: 'Mrs S Jyothi' },
  { dayOfWeek: 'Wednesday', startTime: '13:30', endTime: '14:20', subject: 'Database Management Systems', room: 'CG 7', faculty: 'Mr. T Jagadeesh' },
  { dayOfWeek: 'Wednesday', startTime: '14:20', endTime: '16:00', subject: 'Probability & Statistics', room: 'CG 7', faculty: 'Dr. T. Satyanarayana' },

  // Thursday
  { dayOfWeek: 'Thursday', startTime: '09:00', endTime: '12:00', subject: 'Design Thinking & Innovation', room: 'Lab C', faculty: 'Mr S V S S Kumar' },
  { dayOfWeek: 'Thursday', startTime: '12:30', endTime: '13:30', subject: 'Optimization Techniques', room: 'CG 7', faculty: 'Mr. M Sunil Raj' },
  { dayOfWeek: 'Thursday', startTime: '13:30', endTime: '14:20', subject: 'Digital Logic and Computer Organization', room: 'CG 7', faculty: 'Mrs S Jyothi' },
  { dayOfWeek: 'Thursday', startTime: '14:20', endTime: '15:10', subject: 'Probability & Statistics', room: 'CG 7', faculty: 'Dr. T. Satyanarayana' },
  { dayOfWeek: 'Thursday', startTime: '15:10', endTime: '16:00', subject: 'Machine Learning', room: 'CG 7', faculty: 'Mrs. P Seshu Kumari' },

  // Friday
  { dayOfWeek: 'Friday', startTime: '09:00', endTime: '11:00', subject: 'Database Management Systems', room: 'CG 7', faculty: 'Mr. T Jagadeesh' },
  { dayOfWeek: 'Friday', startTime: '11:00', endTime: '12:00', subject: 'Machine Learning', room: 'CG 7', faculty: 'Mrs. P Seshu Kumari' },
  { dayOfWeek: 'Friday', startTime: '12:30', endTime: '13:30', subject: 'Probability & Statistics', room: 'CG 7', faculty: 'Dr. T. Satyanarayana' },
  { dayOfWeek: 'Friday', startTime: '13:30', endTime: '15:10', subject: 'Optimization Techniques', room: 'CG 7', faculty: 'Mr. M Sunil Raj' },
  { dayOfWeek: 'Friday', startTime: '15:10', endTime: '16:00', subject: 'Machine Learning', room: 'CG 7', faculty: 'Mrs. P Seshu Kumari' },

  // Saturday
  { dayOfWeek: 'Saturday', startTime: '09:00', endTime: '10:00', subject: 'Machine Learning', room: 'CG 7', faculty: 'Mrs. P Seshu Kumari' },
  { dayOfWeek: 'Saturday', startTime: '10:00', endTime: '12:00', subject: 'Digital Logic and Computer Organization', room: 'CG 7', faculty: 'Mrs S Jyothi' },
  { dayOfWeek: 'Saturday', startTime: '12:30', endTime: '13:30', subject: 'Database Management Systems', room: 'CG 7', faculty: 'Mr. T Jagadeesh' },
  { dayOfWeek: 'Saturday', startTime: '13:30', endTime: '16:00', subject: 'AI & ML Laboratory', room: 'AI C', faculty: 'Mrs. P Seshu Kumari' },
];

async function main() {
  console.log('Seeding AI-C Timetable...');
  await prisma.timetable.deleteMany(); // Reset just in case
  await prisma.timetable.createMany({ data: aiCTimetable });
  console.log('Successfully seeded database with', aiCTimetable.length, 'timetable slots.');
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
