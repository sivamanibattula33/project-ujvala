const prisma = require('./db.js');
const bcrypt = require('bcrypt');
require('dotenv').config();

// ─────────────────────────────────────────────
// Student name pool for realistic seeding
// ─────────────────────────────────────────────
const sectionANames = [
  'Shyam Sundar', 'Arjun Reddy', 'Priya Sharma', 'Rahul Verma', 'Sneha Patel',
  'Karthik Nair', 'Divya Menon', 'Aakash Singh', 'Pooja Iyer', 'Ravi Kumar',
  'Deepika Rao', 'Suresh Babu', 'Anu Thomas', 'Vijay Kumar', 'Lavanya Srinivas',
  'Manish Gupta', 'Harini Balaji', 'Santhosh Pillai', 'Rekha Nair', 'Abhinav Tiwari',
  'Kavitha Rajan', 'Nithin Chandran', 'Swathi Krishnan', 'Pranav Bose', 'Meena Devi',
  'Ashwin Gowda', 'Bhavana Reddy', 'Lokesh Patel', 'Saranya Murugan', 'Tarun Joshi',
  'Nithya Suresh', 'Varun Mehta', 'Gayathri Kumar', 'Akash Raj', 'Sindhu Nair',
  'Praveen Raju', 'Aishwarya Vinod', 'Krishna Mohan', 'Sruthi Raj', 'Dhanush Kumar',
  'Parvathy Menon', 'Subash Chandra', 'Lakshmi Priya', 'Naveen Kumar', 'Ramya Krishnan',
  'Sunil Babu', 'Ananya Roy', 'Gopal Krishna', 'Soundarya Sree', 'Rohit Sharma',
  'Chitra Lekha', 'Balaji Raman', 'Haritha Suresh', 'Manoj Kumar', 'Padma Priya',
  'Vishal Nair', 'Kirthana Rajan', 'Deepak Singh', 'Amritha Devi', 'Sudhir Kumar',
  'Nandini Pillai', 'Sarath Raj', 'Jeevitha Balaji', 'Arun Kumar', 'Sowmya Menon',
  'Dinesh Raj', 'Monisha Priya', 'Ganesan Suresh', 'Supriya Nair', 'Madhavan Rajan',
  'Reshma Thomas', 'Shankar Babu', 'Hari Prasad', 'Janaki Devi'
];

const sectionBNames = [
  'Aditi Shah', 'Siddharth Rao', 'Neha Jain', 'Rajan Pillai', 'Pallavi Shetty',
  'Devraj Nambiar', 'Yamini Anand', 'Roshan Mathew', 'Teena George', 'Madan Mohan',
  'Sangeetha Ravi', 'Jithin Raj', 'Nisha Pillai', 'Ashok Kumar', 'Shivangi Reddy',
  'Fahad Hussain', 'Meghana Srinivas', 'Abhishek Nair', 'Saritha Menon', 'Vikas Tiwari',
  'Amitha Krishnan', 'Bineesh Babu', 'Sreelakshmi Raj', 'Aswin Prakash', 'Revathi Nair',
  'Rajith Kumar', 'Divyasree Mohan', 'Sabin Thomas', 'Greeshma Pillai', 'Rajeev Nair',
  'Bindhu Rani', 'Kishore Kumar', 'Athira Raj', 'Sreejith Babu', 'Dhanya Menon',
  'Vishnu Nair', 'Hema Priya', 'Mahesh Kumar', 'Swapna Krishnan', 'Binoy Thomas',
  'Neethu Rajan', 'Pradeep Kumar', 'Santhiya Rani', 'Ajith Nair', 'Seema Pillai',
  'Bibin George', 'Rakhi Balaji', 'Jayesh Kumar', 'Ambika Devi', 'Subin Raj',
  'Lekha Menon', 'Pramod Kumar', 'Sumi Thomas', 'Renjith Nair', 'Jyothika Pillai',
  'Manu Mohan', 'Sini Rajan', 'Vinod Kumar', 'Geethanjali Raj', 'Joji Thomas',
  'Sivanya Nair', 'Nikhil Krishnan', 'Saritha Pillai', 'Abhijit Roy', 'Sumitha Raj',
  'Manoj Menon', 'Vimala Devi', 'Ravindu Kumar', 'Asha Pillai', 'James Philip',
  'Kavya Nair', 'Robin Thomas', 'Anitha Rajan', 'Shijo Mathew'
];

const sectionCNames = [
  'Tasneem Ahmed', 'Chetan Patil', 'Ritu Thakur', 'Yaswanth Reddy', 'Shalini Kumar',
  'Kiran Babu', 'Vandana Nair', 'Mohan Raj', 'Sushma Pillai', 'Navneet Singh',
  'Archana Menon', 'Sibin Thomas', 'Geetha Rani', 'Sujith Kumar', 'Swati Joshi',
  'Ajay Nair', 'Puja Rathi', 'Sumanth Reddy', 'Nisha Gopal', 'Rakesh Babu',
  'Sunita Devi', 'Ajmal Khan', 'Preethi Pillai', 'Raghul Kumar', 'Deepa Menon',
  'Arunkumar Nair', 'Sulochana Raj', 'Dibin George', 'Roshni Thomas', 'Prakashan Nair',
  'Chandrika Pillai', 'Riyas Ahammed', 'Ranjitha Devi', 'Santhosh Kumar', 'Divyalakshmi',
  'Jishnu Raj', 'Leena Pillai', 'Navas Khan', 'Sudha Menon', 'Praveen Thomas',
  'Merly Joseph', 'Shahid Ali', 'Sarika Nair', 'Jayakumar Pillai', 'Nirmala Devi',
  'Aslam Khan', 'Greeshma Raj', 'Tomson George', 'Aswathi Menon', 'Anwar Hussain',
  'Sajeev Kumar', 'Sheeba Thomas', 'Arun Raj', 'Bindu Pillai', 'Sabeesh Nair',
  'Deepthi Menon', 'Subiraj Kumaran', 'Jayasree Pillai', 'Noufal Khan', 'Varsha Nair',
  'Febin Thomas', 'Suvarna Devi', 'Naseem Ahmed', 'Indira Krishnan', 'Shono George',
  'Swetha Pillai', 'Muhammed Rafi', 'Rema Menon', 'Anil Kumar', 'Dhivya Raj',
  'Jabir Khan', 'Apoorva Nair', 'Eldo Thomas', 'Anu Mathew'
];

// Real roll numbers — Section A: 24A31A43A401-A472, B: 24A31A43B401-B472, C: 24A31A43C401-C472
// But YOUR specific roll is 24A31A43G7 — we insert it explicitly as index 0 of Section A
// Correct 10-character logic — e.g., 24A31A43G7
// Base: 24A31A43 (8 chars) + 2 chars serial
function getRollNumber(index) {
  const base = "24A31A43";
  
  // Convert index to a two-char alphanumeric serial (01-99, A0-Z9)
  let serial;
  if (index <= 99) {
    serial = String(index).padStart(2, '0');
  } else {
    // Alphanumeric range for students > 100
    const alphaIndex = Math.floor((index - 100) / 10);
    const digitIndex = (index - 100) % 10;
    const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ"; // Skip I, O to avoid confusion
    const letter = alphabet[alphaIndex] || 'Z';
    serial = `${letter}${digitIndex}`;
  }
  
  return `${base}${serial}`;
}

async function main() {
  console.log('🚀 Seeding Smart Campus DB with 216 students...');

  // ── Clear existing data cleanly ──────────────────
  await prisma.score.deleteMany();
  await prisma.academicProfile.deleteMany();
  await prisma.codingProfile.deleteMany();
  await prisma.attendance.deleteMany();
  await prisma.serviceRequest.deleteMany();
  await prisma.student.deleteMany();
  await prisma.event.deleteMany();
  await prisma.timetable.deleteMany();
  console.log('✓ Cleared old data');

  const defaultSeedPassword = process.env.DEFAULT_STUDENT_PASSWORD;
  if (!defaultSeedPassword) {
    throw new Error('DEFAULT_STUDENT_PASSWORD env var is required for seed.js');
  }
  const defaultSeedPasswordHash = await bcrypt.hash(defaultSeedPassword, 10);

  // ── Seed all 216 students ────────────────────────
  const sections = [
    { letter: 'A', names: sectionANames },
    { letter: 'B', names: sectionBNames },
    { letter: 'C', names: sectionCNames },
  ];

  const subjects = [
    'Machine Learning', 'Data Structures & Algorithms',
    'Cyber Security', 'Internet of Things', 'Web Technologies', 'Operating Systems'
  ];
  const skills = ['React Native', 'Python', 'Java', 'Data Analytics', 'Cloud Computing', 'Node.js'];
  const weaknesses = ['Data Structures', 'Mathematics', 'DBMS', 'Networks', 'Algorithms'];
  const companies = [
    ['TCS', 'Infosys', 'Wipro'],
    ['Google', 'Microsoft', 'Amazon'],
    ['Accenture', 'Cognizant', 'HCL'],
    ['Capgemini', 'IBM', 'Oracle'],
  ];

  let studentCount = 0;
  let globalStudentIdx = 1;

  for (const { letter, names } of sections) {
    for (let i = 0; i < names.length; i++) {
      const rollNumber = getRollNumber(globalStudentIdx++);
      const name = names[i];

      const skill = skills[i % skills.length];
      const weakness = weaknesses[i % weaknesses.length];
      const companySet = companies[i % companies.length];
      const cgpa = parseFloat((6.5 + (i % 4) * 0.5 + Math.random() * 0.3).toFixed(1));
      const prob = `${65 + (i % 30)}%`;

      // Generate attendance (last 30 days, ~85% present)
      const attendanceDays = [];
      for (let d = 30; d >= 1; d--) {
        const date = new Date();
        date.setDate(date.getDate() - d);
        const dayOfWeek = date.getDay();
        if (dayOfWeek === 0 || dayOfWeek === 6) continue; // skip weekends
        const status = (d % 7 === 0 || d % 11 === 0) ? 'ABSENT' : 'PRESENT';
        attendanceDays.push({ date, status });
      }

      await prisma.student.create({
        data: {
          rollNumber,
          name,
          passwordHash: defaultSeedPasswordHash,
          academicStats: {
            create: {
              cgpa,
              topSkill: skill,
              improvementArea: weakness,
              placementProbability: prob,
              recommendedCompanies: companySet,
            }
          },
          attendances: { create: attendanceDays },
          scores: {
            create: subjects.map((subject, si) => ({
              term: 'Spring 2025',
              subject,
              internal: 35 + ((i + si) % 15),
              external: 55 + ((i + si) % 40),
              total: 90 + ((i + si) % 10),
            }))
          }
        }
      });

      studentCount++;
      if (studentCount % 20 === 0) console.log(`  ✓ ${studentCount} students seeded...`);
    }
  }

  // ── Seed Timetable (AI-C Section) ───────────────
  const timetableData = [
    { dayOfWeek: 'Monday',    startTime: '09:00', endTime: '10:00', subject: 'Machine Learning',             room: '501', faculty: 'Dr. Kavitha Rao' },
    { dayOfWeek: 'Monday',    startTime: '10:00', endTime: '11:00', subject: 'Data Structures & Algorithms', room: '502', faculty: 'Prof. Suresh Nair' },
    { dayOfWeek: 'Monday',    startTime: '11:15', endTime: '12:15', subject: 'Web Technologies',             room: '503', faculty: 'Dr. Priya Menon' },
    { dayOfWeek: 'Monday',    startTime: '13:00', endTime: '14:00', subject: 'Cyber Security',               room: '504', faculty: 'Prof. Rajan Pillai' },
    { dayOfWeek: 'Tuesday',   startTime: '09:00', endTime: '10:00', subject: 'Internet of Things',           room: '505', faculty: 'Dr. Anand Kumar' },
    { dayOfWeek: 'Tuesday',   startTime: '10:00', endTime: '11:00', subject: 'Machine Learning',             room: '501', faculty: 'Dr. Kavitha Rao' },
    { dayOfWeek: 'Tuesday',   startTime: '11:15', endTime: '12:15', subject: 'Operating Systems',            room: '502', faculty: 'Prof. Vijay Babu' },
    { dayOfWeek: 'Tuesday',   startTime: '13:00', endTime: '15:00', subject: 'ML Lab',                       room: 'Lab-A', faculty: 'Dr. Kavitha Rao' },
    { dayOfWeek: 'Wednesday', startTime: '09:00', endTime: '10:00', subject: 'Data Structures & Algorithms', room: '502', faculty: 'Prof. Suresh Nair' },
    { dayOfWeek: 'Wednesday', startTime: '10:00', endTime: '11:00', subject: 'Cyber Security',               room: '504', faculty: 'Prof. Rajan Pillai' },
    { dayOfWeek: 'Wednesday', startTime: '11:15', endTime: '12:15', subject: 'Web Technologies',             room: '503', faculty: 'Dr. Priya Menon' },
    { dayOfWeek: 'Wednesday', startTime: '13:00', endTime: '15:00', subject: 'IOT Lab',                      room: 'Lab-B', faculty: 'Dr. Anand Kumar' },
    { dayOfWeek: 'Thursday',  startTime: '09:00', endTime: '10:00', subject: 'Operating Systems',            room: '502', faculty: 'Prof. Vijay Babu' },
    { dayOfWeek: 'Thursday',  startTime: '10:00', endTime: '11:00', subject: 'Internet of Things',           room: '505', faculty: 'Dr. Anand Kumar' },
    { dayOfWeek: 'Thursday',  startTime: '11:15', endTime: '12:15', subject: 'Machine Learning',             room: '501', faculty: 'Dr. Kavitha Rao' },
    { dayOfWeek: 'Thursday',  startTime: '13:00', endTime: '15:00', subject: 'DS Lab',                       room: 'Lab-C', faculty: 'Prof. Suresh Nair' },
    { dayOfWeek: 'Friday',    startTime: '09:00', endTime: '10:00', subject: 'Cyber Security',               room: '504', faculty: 'Prof. Rajan Pillai' },
    { dayOfWeek: 'Friday',    startTime: '10:00', endTime: '11:00', subject: 'Operating Systems',            room: '502', faculty: 'Prof. Vijay Babu' },
    { dayOfWeek: 'Friday',    startTime: '11:15', endTime: '12:15', subject: 'Data Structures & Algorithms', room: '502', faculty: 'Prof. Suresh Nair' },
    { dayOfWeek: 'Friday',    startTime: '13:00', endTime: '14:00', subject: 'Web Technologies',             room: '503', faculty: 'Dr. Priya Menon' },
  ];
  await prisma.timetable.createMany({ data: timetableData });
  console.log('✓ Timetable seeded');

  // ── Seed Events ──────────────────────────────────
  await prisma.event.createMany({
    data: [
      { title: 'Tech Fest 2025', date: 'April 12th, 2025', type: 'onCampus', description: 'Annual technofest with competitions & exhibitions' },
      { title: 'Hackathon Horizon', date: 'April 18th, 2025', type: 'onCampus', description: '24-hour coding competition, prizes worth ₹1L' },
      { title: 'Inter-College Symposium', date: 'May 3rd, 2025', type: 'offCampus', description: 'At JNTU Hyderabad — Paper presentations & workshops' },
      { title: 'Cloud Computing Workshop', date: 'April 25th, 2025', type: 'onCampus', description: 'AWS & Azure hands-on workshop by industry experts' },
      { title: 'Placement Drive – TCS', date: 'May 10th, 2025', type: 'onCampus', description: 'TCS National Qualifier – open to all final year students' },
    ]
  });
  console.log('✓ Events seeded');

  console.log(`\n✅ DONE! ${studentCount} students seeded across 3 sections.`);
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
