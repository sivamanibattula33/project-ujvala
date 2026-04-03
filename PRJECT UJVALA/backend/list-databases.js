const { Client } = require('pg');

console.log('Checking existing databases...');
const client = new Client({
  connectionString: 'postgresql://postgres:password@localhost:5432/postgres'
});

client.connect()
  .then(() => {
    return client.query('SELECT datname FROM pg_database WHERE datistemplate = false');
  })
  .then(result => {
    console.log('\n📋 Available Databases:');
    result.rows.forEach(row => {
      console.log(`  - ${row.datname}`);
    });
    console.log('\n💡 Try one of these database names in your .env file');
  })
  .catch(e => {
    console.error('❌ Error connecting to PostgreSQL:', e.message);
    console.log('\n🔧 Make sure PostgreSQL is running and credentials are correct');
  })
  .finally(() => {
    client.end();
  });
