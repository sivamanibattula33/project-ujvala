const http = require('http');

const options = {
    hostname: 'localhost',
    port: 3000,
    path: '/api/auth/login',
    method: 'POST',
    headers: {
        'Content-Type': 'application/json'
    }
};

const req = http.request(options, (res) => {
    let data = '';
    
    res.on('data', (chunk) => {
        data += chunk;
    });
    
    res.on('end', () => {
        console.log('✅ Server received POST request!');
        console.log('Response status:', res.statusCode);
        console.log('Response headers:', res.headers);
        console.log('Response body:', data);
    });
});

req.on('error', (e) => {
    console.error('❌ Request failed:', e.message);
});

// Write test data
req.write(JSON.stringify({
    username: 'testuser',
    password: 'testpass'
}));

req.end();
