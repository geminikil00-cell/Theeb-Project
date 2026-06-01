const fs = require('fs');
const path = require('path');

// 1. Mock minimal DOM and state
global.window = { __ENV__: { SUPABASE_URL: 'https://test.supabase.co', SUPABASE_ANON_KEY: 'test-key' } };
global.document = { addEventListener: () => {} };
global.state = {
    currentUser: {
        email: 'test@gym.com',
        role: 'isolated_manager',
        tenant_id: 'gym_power_test'
    }
};
global.DATA = {};

// 2. Load API file
const apiCode = fs.readFileSync(path.join(__dirname, '..', 'api.js'), 'utf8');
eval(apiCode);
state = global.state; // Fix local state shadowing due to var hoisting in eval

// 3. Mock fetch to intercept requests
let lastRequestUrl = '';
let lastRequestOptions = {};
global.fetch = function (url, options) {
    lastRequestUrl = url;
    lastRequestOptions = options;
    return Promise.resolve({
        ok: true,
        status: 200,
        text: () => Promise.resolve('[]')
    });
};

// 4. Run tests
console.log('Running API Interception Test...');
API.getSubscribers().then(() => {
    const hasTenantFilter = lastRequestUrl.includes('tenant_id=eq.gym_power_test');
    console.log('GET url:', lastRequestUrl);
    if (hasTenantFilter) {
        console.log('✅ GET query parameter tenant_id injection succeeded!');
    } else {
        console.error('❌ GET query parameter tenant_id injection FAILED.');
        process.exit(1);
    }
});
