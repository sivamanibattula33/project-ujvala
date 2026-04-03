const prisma = require('./db');

async function setProfileImages() {
  const images = [
    { rollNumber: '25A35A4316', profileImage: '/resources/siva.jpeg' },
    { rollNumber: '24A31A43H5', profileImage: '/resources/sandy.jpeg' },
  ];

  for (const item of images) {
    try {
      const student = await prisma.student.update({
        where: { rollNumber: item.rollNumber },
        data: { profileImage: item.profileImage },
      });
      console.log(`Updated ${item.rollNumber} -> ${item.profileImage}`);
    } catch (e) {
      console.error(`Failed for ${item.rollNumber}:`, e.message || e);
    }
  }

  console.log('Done updating profile images.');
  process.exit(0);
}

setProfileImages().catch((e) => {
  console.error('Script failure', e);
  process.exit(1);
});