// ============= API SERVICE LAYER =============
// All functions currently resolve from local DATA object.
// To connect to a real backend, replace the body of each function
// with a fetch() call to your API endpoint.
//
// Example swap:
//   Before: return Promise.resolve(DATA.subscribers);
//   After:  return fetch('/api/subscribers').then(r => r.json());

var API = {
    // ---------- BASE URL (change when connecting to real API) ----------
    BASE_URL: '/api',

    _request: function (method, endpoint, body) {
        // Placeholder: when you have a real API, uncomment this:
        // return fetch(API.BASE_URL + endpoint, {
        //   method: method,
        //   headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + API.getToken() },
        //   body: body ? JSON.stringify(body) : undefined
        // }).then(function(r) { if (!r.ok) throw new Error(r.statusText); return r.json(); });
        console.log('[API ' + method + '] ' + endpoint, body || '');
        return Promise.resolve({ success: true });
    },

    getToken: function () {
        return localStorage.getItem('auth_token') || '';
    },

    // ---------- SUBSCRIBERS ----------
    getSubscribers: function (filters) {
        console.log('[API] getSubscribers', filters);
        return Promise.resolve(DATA.subscribers);
    },
    addSubscriber: function (data) {
        console.log('[API] addSubscriber', data);
        var newId = Math.max.apply(null, DATA.subscribers.map(function (s) { return s.id })) + 1;
        var rec = { id: newId, name: data.name, phone: data.phone, addr: data.addr || 'مز', status: 'فعال', date: new Date().toISOString().split('T')[0], subs: 0 };
        DATA.subscribers.unshift(rec);
        return Promise.resolve(rec);
    },
    deleteSubscriber: function (id) {
        console.log('[API] deleteSubscriber', id);
        DATA.subscribers = DATA.subscribers.filter(function (s) { return s.id !== id });
        return Promise.resolve({ success: true });
    },
    updateSubscriber: function (id, data) {
        console.log('[API] updateSubscriber', id, data);
        var s = DATA.subscribers.find(function (s) { return s.id === id });
        if (s) Object.assign(s, data);
        return Promise.resolve(s);
    },

    // ---------- CHECK-INS ----------
    getCheckins: function (filters) {
        console.log('[API] getCheckins', filters);
        return Promise.resolve(DATA.checkins);
    },
    addCheckin: function (data) {
        console.log('[API] addCheckin', data);
        var newId = Math.max.apply(null, DATA.checkins.map(function (c) { return c.id })) + 1;
        var rec = { id: newId, name: data.name, date: new Date().toISOString().replace('T', ' ').substring(0, 19), subDate: data.subDate || '', membership: data.membership || '', status: 'فعال' };
        DATA.checkins.unshift(rec);
        return Promise.resolve(rec);
    },
    deleteCheckin: function (id) {
        console.log('[API] deleteCheckin', id);
        DATA.checkins = DATA.checkins.filter(function (c) { return c.id !== id });
        return Promise.resolve({ success: true });
    },

    // ---------- MEMBERSHIPS (types) ----------
    getMemberships: function () {
        return Promise.resolve(DATA.membershipTypes);
    },
    addMembership: function (data) {
        console.log('[API] addMembership', data);
        var newId = Math.max.apply(null, DATA.membershipTypes.map(function (m) { return m.id })) + 1;
        var rec = { id: newId, name: data.name, price: parseFloat(data.price), months: parseInt(data.months), extra: parseInt(data.extra) || 0, from: data.from || new Date().toISOString().split('T')[0], to: data.to || '2030-12-31', addDate: new Date().toLocaleTimeString('en-GB') + ' ' + new Date().toISOString().split('T')[0] };
        DATA.membershipTypes.unshift(rec);
        return Promise.resolve(rec);
    },
    deleteMembership: function (id) {
        console.log('[API] deleteMembership', id);
        DATA.membershipTypes = DATA.membershipTypes.filter(function (m) { return m.id !== id });
        return Promise.resolve({ success: true });
    },

    // ---------- EXPENSES ----------
    getExpenses: function () {
        return Promise.resolve(DATA.expenses);
    },
    addExpense: function (data) {
        console.log('[API] addExpense', data);
        var rec = { name: data.name, amount: parseFloat(data.amount), date: data.date || new Date().toISOString().split('T')[0], category: data.category || '', addDate: new Date().toLocaleTimeString('en-GB') + ' ' + new Date().toISOString().split('T')[0] };
        DATA.expenses.unshift(rec);
        return Promise.resolve(rec);
    },
    deleteExpense: function (idx) {
        console.log('[API] deleteExpense', idx);
        DATA.expenses.splice(idx, 1);
        return Promise.resolve({ success: true });
    },

    // ---------- EMPLOYEES ----------
    getEmployees: function () {
        return Promise.resolve(DATA.employees);
    },
    addEmployee: function (data) {
        console.log('[API] addEmployee', data);
        var newId = Math.max.apply(null, DATA.employees.map(function (e) { return e.id })) + 1;
        var rec = { id: newId, name: data.name, phone: data.phone || '', email: data.email || '', addDate: new Date().toLocaleTimeString('en-GB') + ' ' + new Date().toISOString().split('T')[0], lastLogin: '' };
        DATA.employees.unshift(rec);
        return Promise.resolve(rec);
    },
    deleteEmployee: function (id) {
        console.log('[API] deleteEmployee', id);
        DATA.employees = DATA.employees.filter(function (e) { return e.id !== id });
        return Promise.resolve({ success: true });
    },
    updateEmployee: function (id, data) {
        console.log('[API] updateEmployee', id, data);
        var e = DATA.employees.find(function (e) { return e.id === id });
        if (e) Object.assign(e, data);
        return Promise.resolve(e);
    },

    // ---------- PAYMENTS ----------
    getPayments: function (filters) {
        console.log('[API] getPayments', filters);
        return Promise.resolve(DATA.payments);
    },

    // ---------- DEBTS ----------
    getDebts: function (filters) {
        console.log('[API] getDebts', filters);
        return Promise.resolve(DATA.debts);
    },

    // ---------- DEFINITIONS ----------
    getDefinitions: function () {
        return Promise.resolve(DATA.definitions);
    },

    // ---------- SETTINGS ----------
    getSettings: function () {
        return Promise.resolve({
            gymName: localStorage.getItem('setting_gymName') || 'Step Fitness Gym',
            gymPhone: localStorage.getItem('setting_gymPhone') || '077-000-0000',
            gymAddress: localStorage.getItem('setting_gymAddress') || 'المزار الجنوبي',
            nightMode: localStorage.getItem('setting_nightMode') === 'true',
            language: localStorage.getItem('setting_language') || 'ar',
            smsEnabled: localStorage.getItem('setting_smsEnabled') !== 'false',
            autoLogoutMin: parseInt(localStorage.getItem('setting_autoLogout')) || 30
        });
    },
    updateSetting: function (key, value) {
        console.log('[API] updateSetting', key, value);
        localStorage.setItem('setting_' + key, value);
        return Promise.resolve({ success: true });
    },

    // ---------- AUTH ----------
    login: function (email, password) {
        console.log('[API] login', email);
        // Placeholder: accept any credentials
        localStorage.setItem('auth_token', 'placeholder_token_' + Date.now());
        return Promise.resolve({ success: true, user: { name: 'سلام اليونس', email: email } });
    },
    logout: function () {
        console.log('[API] logout');
        localStorage.removeItem('auth_token');
        return Promise.resolve({ success: true });
    },

    // ---------- DASHBOARD STATS ----------
    getDashboardStats: function () {
        return Promise.resolve({
            activeSubscribers: DATA.subscribers.filter(function (s) { return s.status === 'فعال' }).length,
            totalSubscribers: DATA.subscribers.length,
            totalSubscriptions: 38,
            totalEmployees: DATA.employees.length,
            budget: 72.00,
            expenses: 279.00,
            todayVisits: 5,
            debts: 45.00
        });
    },

    // ---------- SUBSCRIPTIONS (for renew) ----------
    renewSubscription: function (data) {
        console.log('[API] renewSubscription', data);
        return Promise.resolve({ success: true, message: 'تم تجديد الاشتراك بنجاح' });
    },
    addSubscription: function (data) {
        console.log('[API] addSubscription', data);
        return Promise.resolve({ success: true, message: 'تم إضافة الاشتراك بنجاح' });
    }
};
