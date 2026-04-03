const { PrismaClient } = require('@prisma/client');

console.log('Testing database connection...');
const prisma = new PrismaClient();

prisma.$connect()
  .then(() => {
    console.log('✅ Database connected successfully!');
    return prisma.$disconnect();
  })
  .catch(e => {
    console.error('❌ Database connection failed:', e.message);
    process.exit(1);
  });
