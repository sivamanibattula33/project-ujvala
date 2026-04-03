console.log('Testing PostgreSQL connection with different credentials...');

// Test with common PostgreSQL setups
const tests = [
  { user: 'postgres', password: 'password' },
  { user: 'postgres', password: 'postgres' },
  { user: 'postgres', password: '1234' },
  { user: 'postgres', password: '' },
  { user: 'admin', password: 'admin' },
];

const { Client } = require('pg');

async function testCredentials(test) {
  const client = new Client({
    host: 'localhost',
    port: 5432,
    user: test.user,
    password: test.password,
    database: 'postgres' // Connect to default database first
  });

  try {
    await client.connect();
    console.log(`✅ Success! User: ${test.user}, Password: ${test.password}`);
    
    // Now list databases
    const result = await client.query('SELECT datname FROM pg_database WHERE datistemplate = false');
    console.log('\n📋 Available databases:');
    result.rows.forEach(row => {
      console.log(`  - ${row.datname}`);
    });
    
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
      console.log(`\n🎯 Working credentials found!`);
      console.log(`Update your .env with: DATABASE_URL="postgresql://${success.user}:${success.password}@localhost:5432/YOUR_DATABASE_NAME"`);
      break;
    }
  }
}

main().catch(console.error);
