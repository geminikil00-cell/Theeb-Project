const fs = require('fs');

// Mock window and fetch for Node environment
global.window = {
    __ENV__: {
        SUPABASE_URL: 'https://qedkrrsjuwmhbvqdlrgb.supabase.co',
        SUPABASE_ANON_KEY: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFlZGtycnNqdXdtaGJ2cWRscmdiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzM0NzAzMzUsImV4cCI6MjA4OTA0NjMzNX0.GJfVkXYTMy7qxKd9CsgJRm1vpOPpFXu1zgTzQ0uuo7E',
        SUPABASE_TABLE_USERS: 'app_users'
    }
};
// global.fetch = require('node-fetch'); // Ensure fetch is available in this mock if not Node 18+
global.DATA = {};

// Load api.js
const apiCode = fs.readFileSync('dist/api.js', 'utf8');
eval(apiCode);

async function test() {
    try {
        const res = await window.API.login('superuser@stepfitness.com', '00pp00pp');
        console.log('Login success:', res);
    } catch (e) {
        console.error('Login failed:', e);
    }
}
test();
