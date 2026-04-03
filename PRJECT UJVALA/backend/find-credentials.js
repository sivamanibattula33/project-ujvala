console.log('Testing different PostgreSQL usernames for smart_campus_db...');

const tests = [
  { user: 'postgres', password: 'password' },
  { user: 'postgres', password: 'postgres' },
  { user: 'postgres', password: '1234' },
  { user: 'postgres', password: '' },
  { user: 'admin', password: 'admin' },
  { user: 'smart_campus', password: 'smart_campus' },
  { user: 'smart_campus_user', password: 'smart_campus' },
];

const { Client } = require('pg');

async function testCredentials(test) {
  const client = new Client({
    host: 'localhost',
    port: 5432,
    user: test.user,
    password: test.password,
    database: 'smart_campus_db'
  });

  try {
    await client.connect();
    console.log(`✅ SUCCESS! User: ${test.user}, Password: ${test.password}`);
    
    // Test basic query
    const result = await client.query('SELECT COUNT(*) FROM information_schema.tables WHERE table_schema = \'public\'');
    console.log(`📊 Found ${result.rows[0].count} tables in smart_campus_db`);
    
    await client.end();
    return test;
  } catch (error) {
    console.log(`❌ Failed - User: ${test.user}, Password: ${test.password}`);
    await client.end().catch(() => {});
    return null;
  }
}

async function main() {
  for (const test of tests) {
    const success = await testCredentials(test);
    if (success) {
      console.log(`\n🎯 WORKING CREDENTIALS FOUND!`);
      console.log(`Update your .env with:`);
      console.log(`DATABASE_URL="postgresql://${success.user}:${success.password}@localhost:5432/smart_campus_db"`);
      break;
    }
  }
}

main().catch(console.error);
