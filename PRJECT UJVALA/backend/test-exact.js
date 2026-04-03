const { Client } = require('pg');

console.log('Testing with your exact credentials...');
console.log('Username: postgres');
console.log('Password: 6301145706');
console.log('Database: smart_campus_db');
console.log('Host: localhost');
console.log('Port: 5432');

const client = new Client({
  host: 'localhost',
  port: 5432,
  user: 'postgres',
  password: '6301145706',
  database: 'smart_campus_db'
});

async function test() {
  try {
    console.log('\n🔄 Attempting to connect...');
    await client.connect();
    console.log('✅ Connection successful!');
    
    // Test query
    const result = await client.query('SELECT version()');
    console.log(`📊 PostgreSQL version: ${result.rows[0].version}`);
    
    // List tables
    const tables = await client.query('SELECT table_name FROM information_schema.tables WHERE table_schema = \'public\' ORDER BY table_name');
    console.log(`\n📋 Found ${tables.rows.length} tables:`);
    tables.rows.forEach(row => {
      console.log(`  - ${row.table_name}`);
    });
    
    await client.end();
    console.log('\n🎯 READY! Your database is working!');
    
  } catch (error) {
    console.error('\n❌ Connection failed:');
    console.error('Error:', error.message);
    console.error('Code:', error.code);
    console.error('Severity:', error.severity);
    console.error('Detail:', error.detail);
    console.error('Hint:', error.hint);
    
    await client.end().catch(() => {});
  }
}

test();
