// ============= API SERVICE LAYER (Supabase + Local Fallback) =============
var ENV = (typeof window !== 'undefined' && window.__ENV__) ? window.__ENV__ : {};

function safeTableName(v, fallback) {
    var raw = String(v || fallback || '').trim();
    return /^[a-zA-Z0-9_]+$/.test(raw) ? raw : fallback;
}

var SUPABASE = {
    url: (ENV.SUPABASE_URL || '').replace(/\/+$/, ''),
    anonKey: ENV.SUPABASE_ANON_KEY || '',
    tables: {
        subscribers: safeTableName(ENV.SUPABASE_TABLE_SUBSCRIBERS, 'subscribers'),
        checkins: safeTableName(ENV.SUPABASE_TABLE_CHECKINS, 'checkins'),
        memberships: safeTableName(ENV.SUPABASE_TABLE_MEMBERSHIPS, 'membership_types'),
        expenses: safeTableName(ENV.SUPABASE_TABLE_EXPENSES, 'expenses'),
        employees: safeTableName(ENV.SUPABASE_TABLE_EMPLOYEES, 'employees'),
        payments: safeTableName(ENV.SUPABASE_TABLE_PAYMENTS, 'payments'),
        debts: safeTableName(ENV.SUPABASE_TABLE_DEBTS, 'debts'),
        definitions: safeTableName(ENV.SUPABASE_TABLE_DEFINITIONS, 'definitions')
    }
};

function supabaseEnabled() {
    return !!(SUPABASE.url && SUPABASE.anonKey);
}

function toQuery(filters) {
    var q = [];
    if (!filters) return '';
    Object.keys(filters).forEach(function (k) {
        var v = filters[k];
        if (v == null || v === '') return;
        q.push(encodeURIComponent(k) + '=eq.' + encodeURIComponent(String(v)));
    });
    return q.length ? '&' + q.join('&') : '';
}

function supabaseRequest(method, table, query, body, returnRows) {
    var url = SUPABASE.url + '/rest/v1/' + table + '?select=*' + (query || '');
    var headers = {
        'apikey': SUPABASE.anonKey,
        'Authorization': 'Bearer ' + SUPABASE.anonKey,
        'Content-Type': 'application/json'
    };
    if (returnRows) headers.Prefer = 'return=representation';

    return fetch(url, {
        method: method,
        headers: headers,
        body: body ? JSON.stringify(body) : undefined
    }).then(function (r) {
        if (!r.ok) {
            return r.text().then(function (t) {
                throw new Error('Supabase ' + method + ' failed (' + r.status + '): ' + t);
            });
        }
        if (r.status === 204) return [];
        return r.json();
    });
}

var API = {
    getToken: function () {
        return localStorage.getItem('auth_token') || '';
    },

    syncAllData: function () {
        var calls = [
            API.getSubscribers(),
            API.getCheckins(),
            API.getMemberships(),
            API.getExpenses(),
            API.getEmployees(),
            API.getPayments(),
            API.getDebts(),
            API.getDefinitions()
        ];
        return Promise.all(calls).then(function () {
            return { success: true, source: supabaseEnabled() ? 'supabase' : 'local' };
        }).catch(function () {
            return { success: false, source: 'local' };
        });
    },

    getSubscribers: function (filters) {
        if (!supabaseEnabled()) return Promise.resolve(DATA.subscribers);
        return supabaseRequest('GET', SUPABASE.tables.subscribers, toQuery(filters), null, false)
            .then(function (rows) { DATA.subscribers = Array.isArray(rows) ? rows : []; return DATA.subscribers; })
            .catch(function () { return DATA.subscribers; });
    },
    addSubscriber: function (data) {
        var rec = {
            id: Date.now(),
            name: data.name,
            phone: data.phone || '',
            gender: data.gender || 'أنثى',
            addr: data.addr || 'مز',
            status: data.status || 'فعال',
            date: new Date().toISOString().split('T')[0],
            subs: data.subs || 0
        };
        if (!supabaseEnabled()) {
            DATA.subscribers.unshift(rec);
            return Promise.resolve(rec);
        }
        return supabaseRequest('POST', SUPABASE.tables.subscribers, '', rec, true)
            .then(function (rows) { var saved = rows[0] || rec; DATA.subscribers.unshift(saved); return saved; })
            .catch(function () { DATA.subscribers.unshift(rec); return rec; });
    },
    deleteSubscriber: function (id) {
        DATA.subscribers = DATA.subscribers.filter(function (s) { return String(s.id) !== String(id); });
        if (!supabaseEnabled()) return Promise.resolve({ success: true });
        return supabaseRequest('DELETE', SUPABASE.tables.subscribers, '&id=eq.' + encodeURIComponent(id), null, false)
            .then(function () { return { success: true }; })
            .catch(function () { return { success: true }; });
    },
    updateSubscriber: function (id, data) {
        var s = DATA.subscribers.find(function (x) { return String(x.id) === String(id); });
        if (s) Object.assign(s, data);
        if (!supabaseEnabled()) return Promise.resolve(s || data);
        return supabaseRequest('PATCH', SUPABASE.tables.subscribers, '&id=eq.' + encodeURIComponent(id), data, true)
            .then(function (rows) { return rows[0] || s || data; })
            .catch(function () { return s || data; });
    },

    getCheckins: function (filters) {
        if (!supabaseEnabled()) return Promise.resolve(DATA.checkins);
        return supabaseRequest('GET', SUPABASE.tables.checkins, toQuery(filters), null, false)
            .then(function (rows) { DATA.checkins = Array.isArray(rows) ? rows : []; return DATA.checkins; })
            .catch(function () { return DATA.checkins; });
    },
    addCheckin: function (data) {
        var rec = {
            id: Date.now(),
            name: data.name,
            date: new Date().toISOString().replace('T', ' ').substring(0, 19),
            subDate: data.subDate || '',
            membership: data.membership || '',
            status: 'فعال'
        };
        if (!supabaseEnabled()) {
            DATA.checkins.unshift(rec);
            return Promise.resolve(rec);
        }
        return supabaseRequest('POST', SUPABASE.tables.checkins, '', rec, true)
            .then(function (rows) { var saved = rows[0] || rec; DATA.checkins.unshift(saved); return saved; })
            .catch(function () { DATA.checkins.unshift(rec); return rec; });
    },
    deleteCheckin: function (id) {
        DATA.checkins = DATA.checkins.filter(function (c) { return String(c.id) !== String(id); });
        if (!supabaseEnabled()) return Promise.resolve({ success: true });
        return supabaseRequest('DELETE', SUPABASE.tables.checkins, '&id=eq.' + encodeURIComponent(id), null, false)
            .then(function () { return { success: true }; })
            .catch(function () { return { success: true }; });
    },

    getMemberships: function () {
        if (!supabaseEnabled()) return Promise.resolve(DATA.membershipTypes);
        return supabaseRequest('GET', SUPABASE.tables.memberships, '', null, false)
            .then(function (rows) { DATA.membershipTypes = Array.isArray(rows) ? rows : []; return DATA.membershipTypes; })
            .catch(function () { return DATA.membershipTypes; });
    },
    addMembership: function (data) {
        var rec = {
            id: Date.now(),
            name: data.name,
            price: parseFloat(data.price || 0),
            months: parseInt(data.months || 1, 10),
            extra: parseInt(data.extra || 0, 10),
            from: data.from || new Date().toISOString().split('T')[0],
            to: data.to || '2030-12-31',
            addDate: new Date().toLocaleTimeString('en-GB') + ' ' + new Date().toISOString().split('T')[0]
        };
        if (!supabaseEnabled()) {
            DATA.membershipTypes.unshift(rec);
            return Promise.resolve(rec);
        }
        return supabaseRequest('POST', SUPABASE.tables.memberships, '', rec, true)
            .then(function (rows) { var saved = rows[0] || rec; DATA.membershipTypes.unshift(saved); return saved; })
            .catch(function () { DATA.membershipTypes.unshift(rec); return rec; });
    },
    deleteMembership: function (id) {
        DATA.membershipTypes = DATA.membershipTypes.filter(function (m) { return String(m.id) !== String(id); });
        if (!supabaseEnabled()) return Promise.resolve({ success: true });
        return supabaseRequest('DELETE', SUPABASE.tables.memberships, '&id=eq.' + encodeURIComponent(id), null, false)
            .then(function () { return { success: true }; })
            .catch(function () { return { success: true }; });
    },

    getExpenses: function () {
        if (!supabaseEnabled()) return Promise.resolve(DATA.expenses);
        return supabaseRequest('GET', SUPABASE.tables.expenses, '', null, false)
            .then(function (rows) { DATA.expenses = Array.isArray(rows) ? rows : []; return DATA.expenses; })
            .catch(function () { return DATA.expenses; });
    },
    addExpense: function (data) {
        var rec = {
            id: Date.now(),
            name: data.name,
            amount: parseFloat(data.amount || 0),
            date: data.date || new Date().toISOString().split('T')[0],
            category: data.category || '',
            addDate: new Date().toLocaleTimeString('en-GB') + ' ' + new Date().toISOString().split('T')[0]
        };
        if (!supabaseEnabled()) {
            DATA.expenses.unshift(rec);
            return Promise.resolve(rec);
        }
        return supabaseRequest('POST', SUPABASE.tables.expenses, '', rec, true)
            .then(function (rows) { var saved = rows[0] || rec; DATA.expenses.unshift(saved); return saved; })
            .catch(function () { DATA.expenses.unshift(rec); return rec; });
    },
    deleteExpense: function (idx) {
        var row = DATA.expenses[idx];
        if (idx >= 0) DATA.expenses.splice(idx, 1);
        if (!supabaseEnabled() || !row || row.id == null) return Promise.resolve({ success: true });
        return supabaseRequest('DELETE', SUPABASE.tables.expenses, '&id=eq.' + encodeURIComponent(row.id), null, false)
            .then(function () { return { success: true }; })
            .catch(function () { return { success: true }; });
    },

    getEmployees: function () {
        if (!supabaseEnabled()) return Promise.resolve(DATA.employees);
        return supabaseRequest('GET', SUPABASE.tables.employees, '', null, false)
            .then(function (rows) { DATA.employees = Array.isArray(rows) ? rows : []; return DATA.employees; })
            .catch(function () { return DATA.employees; });
    },
    addEmployee: function (data) {
        var rec = {
            id: Date.now(),
            name: data.name,
            phone: data.phone || '',
            email: data.email || '',
            role: data.role || '',
            shiftType: data.shiftType || '',
            addDate: new Date().toLocaleTimeString('en-GB') + ' ' + new Date().toISOString().split('T')[0],
            lastLogin: ''
        };
        if (!supabaseEnabled()) {
            DATA.employees.unshift(rec);
            return Promise.resolve(rec);
        }
        return supabaseRequest('POST', SUPABASE.tables.employees, '', rec, true)
            .then(function (rows) { var saved = rows[0] || rec; DATA.employees.unshift(saved); return saved; })
            .catch(function () { DATA.employees.unshift(rec); return rec; });
    },
    deleteEmployee: function (id) {
        DATA.employees = DATA.employees.filter(function (e) { return String(e.id) !== String(id); });
        if (!supabaseEnabled()) return Promise.resolve({ success: true });
        return supabaseRequest('DELETE', SUPABASE.tables.employees, '&id=eq.' + encodeURIComponent(id), null, false)
            .then(function () { return { success: true }; })
            .catch(function () { return { success: true }; });
    },
    updateEmployee: function (id, data) {
        var e = DATA.employees.find(function (x) { return String(x.id) === String(id); });
        if (e) Object.assign(e, data);
        if (!supabaseEnabled()) return Promise.resolve(e || data);
        return supabaseRequest('PATCH', SUPABASE.tables.employees, '&id=eq.' + encodeURIComponent(id), data, true)
            .then(function (rows) { return rows[0] || e || data; })
            .catch(function () { return e || data; });
    },

    getPayments: function (filters) {
        if (!supabaseEnabled()) return Promise.resolve(DATA.payments);
        return supabaseRequest('GET', SUPABASE.tables.payments, toQuery(filters), null, false)
            .then(function (rows) { DATA.payments = Array.isArray(rows) ? rows : []; return DATA.payments; })
            .catch(function () { return DATA.payments; });
    },

    getDebts: function (filters) {
        if (!supabaseEnabled()) return Promise.resolve(DATA.debts);
        return supabaseRequest('GET', SUPABASE.tables.debts, toQuery(filters), null, false)
            .then(function (rows) { DATA.debts = Array.isArray(rows) ? rows : []; return DATA.debts; })
            .catch(function () { return DATA.debts; });
    },

    getDefinitions: function () {
        if (!supabaseEnabled()) return Promise.resolve(DATA.definitions);
        return supabaseRequest('GET', SUPABASE.tables.definitions, '', null, false)
            .then(function (rows) { DATA.definitions = Array.isArray(rows) ? rows : []; return DATA.definitions; })
            .catch(function () { return DATA.definitions; });
    },

    getSettings: function () {
        return Promise.resolve({
            gymName: localStorage.getItem('setting_gymName') || 'Step Fitness Gym',
            gymPhone: localStorage.getItem('setting_gymPhone') || '077-000-0000',
            gymAddress: localStorage.getItem('setting_gymAddress') || 'المزار الجنوبي',
            nightMode: localStorage.getItem('setting_nightMode') === 'true',
            language: localStorage.getItem('setting_language') || 'ar',
            smsEnabled: localStorage.getItem('setting_smsEnabled') !== 'false',
            autoLogoutMin: parseInt(localStorage.getItem('setting_autoLogout'), 10) || 30
        });
    },
    updateSetting: function (key, value) {
        localStorage.setItem('setting_' + key, value);
        return Promise.resolve({ success: true });
    },

    login: function (email) {
        localStorage.setItem('auth_token', 'placeholder_token_' + Date.now());
        return Promise.resolve({ success: true, user: { name: 'سلام اليونس', email: email } });
    },
    logout: function () {
        localStorage.removeItem('auth_token');
        return Promise.resolve({ success: true });
    },

    getDashboardStats: function () {
        return Promise.resolve({
            activeSubscribers: DATA.subscribers.filter(function (s) { return s.status === 'فعال'; }).length,
            totalSubscribers: DATA.subscribers.length,
            totalSubscriptions: 38,
            totalEmployees: DATA.employees.length,
            budget: 72.00,
            expenses: 279.00,
            todayVisits: 5,
            debts: 45.00
        });
    },

    renewSubscription: function () {
        return Promise.resolve({ success: true, message: 'تم تجديد الاشتراك بنجاح' });
    },
    addSubscription: function () {
        return Promise.resolve({ success: true, message: 'تم إضافة الاشتراك بنجاح' });
    }
};
