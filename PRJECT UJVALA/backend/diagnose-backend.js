const prisma = require('./db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

console.log('🔍 Diagnosing Backend Issues...\n');

// 1. Check Environment Variables
console.log('📋 Environment Variables:');
console.log('DATABASE_URL:', process.env.DATABASE_URL ? '✅ Set' : '❌ Missing');
console.log('JWT_SECRET:', process.env.JWT_SECRET ? '✅ Set' : '❌ Missing');
console.log('PORT:', process.env.PORT || '3000 (default)');

// 2. Test Database Connection
async function testDatabase() {
    try {
        console.log('\n🗄️  Testing Database Connection...');
        await prisma.$connect();
        console.log('✅ Database Connected Successfully');
        
        // Test query
        const studentCount = await prisma.student.count();
        console.log(`📊 Found ${studentCount} students in database`);
        
        await prisma.$disconnect();
        return true;
    } catch (error) {
        console.error('❌ Database Connection Failed:', error.message);
        return false;
    }
}

// 3. Test Required Modules
console.log('\n📦 Checking Required Modules:');
try {
    require('express');
    console.log('✅ Express');
} catch (e) {
    console.log('❌ Express - Run: npm install express');
}

try {
    require('cors');
    console.log('✅ CORS');
} catch (e) {
    console.log('❌ CORS - Run: npm install cors');
}

try {
    require('dotenv');
    console.log('✅ dotenv');
} catch (e) {
    console.log('❌ dotenv - Run: npm install dotenv');
}

try {
    require('bcrypt');
    console.log('✅ bcrypt');
} catch (e) {
    console.log('❌ bcrypt - Run: npm install bcrypt');
}

try {
    require('jsonwebtoken');
    console.log('✅ jsonwebtoken');
} catch (e) {
    console.log('❌ jsonwebtoken - Run: npm install jsonwebtoken');
}

try {
    require('@prisma/client');
    console.log('✅ @prisma/client');
} catch (e) {
    console.log('❌ @prisma/client - Run: npm install @prisma/client');
}

// 4. Test JWT Secret
console.log('\n🔐 Testing JWT Secret:');
try {
    const testToken = jwt.sign({ test: 'data' }, process.env.JWT_SECRET || 'test-secret');
    console.log('✅ JWT Secret Working');
} catch (error) {
    console.log('❌ JWT Secret Issue:', error.message);
}

// 5. Check Common Issues
console.log('\n🔧 Common Backend Issues & Solutions:');
console.log('1. Database not running - Start PostgreSQL service');
console.log('2. Wrong DATABASE_URL - Check connection string');
console.log('3. Missing JWT_SECRET - Add to .env file');
console.log('4. Port 3000 in use - Change port or kill process');
console.log('5. Missing dependencies - Run: npm install');

// Run database test
testDatabase().then(() => {
    console.log('\n🎯 Quick Fix Steps:');
    console.log('1. Ensure PostgreSQL is running');
    console.log('2. Check DATABASE_URL in .env file');
    console.log('3. Add JWT_SECRET to .env file');
    console.log('4. Run: npm install (if missing modules)');
    console.log('5. Start server: node server.js');
    console.log('\n✅ Diagnostics Complete!');
});
