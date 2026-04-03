const { PrismaClient } = require('@prisma/client');

console.log('Testing different database names...');
const possibleNames = [
  'smart_attendance',
  'attendance', 
  'campus_connect',
  'postgres',
  'test',
  'development'
];

async function testDatabase(name) {
  try {
    const prisma = new PrismaClient({
      datasources: {
        db: {
          url: `postgresql://postgres:password@localhost:5432/${name}`
        }
      }
    });
    
    await prisma.$connect();
    console.log(`✅ Database '${name}' exists and is accessible!`);
    await prisma.$disconnect();
    return name;
  } catch (error) {
    console.log(`❌ Database '${name}': ${error.message.split('\n')[0]}`);
    return null;
  }
}

async function main() {
  for (const dbName of possibleNames) {
    const result = await testDatabase(dbName);
    if (result) {
      console.log(`\n🎯 Use this in your .env file:`);
      console.log(`DATABASE_URL="postgresql://postgres:password@localhost:5432/${result}"`);
      break;
    }
  }
}

main().catch(console.error);
