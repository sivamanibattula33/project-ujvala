async function test() {
    try {
        const res = await fetch('http://localhost:3000/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ rollNumber: '24A31A43G7', password: 'password123' })
        });
        const data = await res.json();
        console.log('Login API Response:', JSON.stringify(data));
        
        const res2 = await fetch('http://localhost:3000/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ rollNumber: '24A31A43G7', password: 'password@123' })
        });
        const data2 = await res2.json();
        console.log('Login API Response (with @):', JSON.stringify(data2));
    } catch(e) {
        console.log('API Error:', e.message);
    }
}
test();
