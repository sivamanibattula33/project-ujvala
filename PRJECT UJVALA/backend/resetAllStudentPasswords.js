const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt');

const prisma = new PrismaClient();

async function main() {
  const plainPassword = 'password123';
  const passwordHash = await bcrypt.hash(plainPassword, 10);

  const result = await prisma.student.updateMany({
    data: { passwordHash },
  });

  console.log(`Updated passwords for ${result.count} students.`);
  console.log(`Login password is now: ${plainPassword}`);
}

main()
  .catch((err) => {
    console.error('Failed to reset student passwords:', err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

