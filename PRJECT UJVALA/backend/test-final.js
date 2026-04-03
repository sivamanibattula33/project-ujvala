const { PrismaClient } = require('@prisma/client');

console.log('Testing connection to smart_campus_db...');
const prisma = new PrismaClient({
  datasources: {
    db: {
      url: "postgresql://postgres:password@localhost:5432/smart_campus_db"
    }
  }
});

prisma.$connect()
  .then(() => {
    console.log('✅ SUCCESS! Connected to smart_campus_db');
    return prisma.$disconnect();
  })
  .catch(e => {
    console.error('❌ FAILED:', e.message);
    process.exit(1);
  });
