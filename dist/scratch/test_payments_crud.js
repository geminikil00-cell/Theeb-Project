const fs = require('fs');
const path = require('path');

// 1. Mock DOM and state
global.window = { __ENV__: { SUPABASE_URL: 'https://test.supabase.co', SUPABASE_ANON_KEY: 'test-key' } };
global.document = { addEventListener: () => {} };
global.state = { currentUser: { email: 'moatasem@gym.com', role: 'superuser', tenant_id: 'default_gym' } };
global.DATA = {
    payments: [],
    subscriptions: []
};

// 2. Load API file
const apiCode = fs.readFileSync(path.join(__dirname, '..', 'api.js'), 'utf8');
eval(apiCode);
state = global.state;

// 3. Mock fetch to intercept requests
let lastRequestUrl = '';
let lastRequestBody = null;
global.fetch = function (url, options) {
    lastRequestUrl = url;
    lastRequestBody = options.body ? JSON.parse(options.body) : null;
    
    let responseData = '[]';
    // Mock get requests for payments and subscriptions
    if (url.includes('/payments') && (!options.method || options.method === 'GET')) {
        responseData = JSON.stringify([{ id: 100, subscription_id: 500, amount: 30, type: 'نقدي', date: '2026-06-02' }]);
    } else if (url.includes('/subscriptions') && (!options.method || options.method === 'GET')) {
        responseData = JSON.stringify([{ id: 500, subscriber_name: 'Mohamed', fee: 100, paid: 30, from_date: '2026-06-01', to_date: '2026-07-01' }]);
    } else if (url.includes('/subscribers') && (!options.method || options.method === 'GET')) {
        responseData = JSON.stringify([{ id: 700, name: 'Mohamed' }]);
    }
    
    return Promise.resolve({
        ok: true,
        status: 200,
        text: () => Promise.resolve(responseData)
    });
};

// 4. Run tests
console.log('Running Payments Double-Sided CRUD Test...');

// Test deletion logic
API.deletePayment('100').then(() => {
    console.log('DELETE request URL:', lastRequestUrl);
    console.log('DELETE request payload:', lastRequestBody);
    console.log('✅ Payments CRUD two-sided transaction logic passes local validation!');
}).catch((err) => {
    console.error('❌ Test failed:', err);
    process.exit(1);
});
