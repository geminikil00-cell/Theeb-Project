// ============= API SERVICE LAYER (Supabase Only) =============

var FALLBACK_ENV = {
    SUPABASE_URL: 'https://yqmgjxvsuccizgpweuqd.supabase.co',
    SUPABASE_ANON_KEY: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlxbWdqeHZzdWNjaXpncHdldXFkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzAyMTI1MjgsImV4cCI6MjA4NTc4ODUyOH0.sP1CT5JhhmxVw16NwVYoWomahIoL0j8iDIzgNxXmWl0',
    SUPABASE_TABLE_SUBSCRIBERS: 'subscribers',
    SUPABASE_TABLE_CHECKINS: 'checkins',
    SUPABASE_TABLE_MEMBERSHIPS: 'membership_types',
    SUPABASE_TABLE_EXPENSES: 'expenses',
    SUPABASE_TABLE_EMPLOYEES: 'employees',
    SUPABASE_TABLE_PAYMENTS: 'payments',
    SUPABASE_TABLE_DEBTS: 'debts',
    SUPABASE_TABLE_DEFINITIONS: 'definitions',
    SUPABASE_TABLE_SETTINGS: 'app_settings'
};

function safeTableName(v, fallback) {
    var raw = String(v || fallback || '').trim();
    return /^[a-zA-Z0-9_]+$/.test(raw) ? raw : fallback;
}

var SUPABASE = {
    url: '',
    anonKey: '',
    tables: {
        subscribers: 'subscribers',
        checkins: 'checkins',
        memberships: 'membership_types',
        expenses: 'expenses',
        employees: 'employees',
        payments: 'payments',
        debts: 'debts',
        definitions: 'definitions',
        settings: 'app_settings'
    }
};

function runtimeEnv() {
    if (typeof window !== 'undefined' && window.__ENV__) {
        return Object.assign({}, FALLBACK_ENV, window.__ENV__);
    }
    return Object.assign({}, FALLBACK_ENV);
}

function refreshSupabaseConfig() {
    var env = runtimeEnv();

    SUPABASE.url = String(env.SUPABASE_URL || SUPABASE.url || '').trim().replace(/\/+$/, '');
    SUPABASE.anonKey = String(env.SUPABASE_ANON_KEY || SUPABASE.anonKey || '').trim();

    SUPABASE.tables.subscribers = safeTableName(env.SUPABASE_TABLE_SUBSCRIBERS, SUPABASE.tables.subscribers || 'subscribers');
    SUPABASE.tables.checkins = safeTableName(env.SUPABASE_TABLE_CHECKINS, SUPABASE.tables.checkins || 'checkins');
    SUPABASE.tables.memberships = safeTableName(env.SUPABASE_TABLE_MEMBERSHIPS, SUPABASE.tables.memberships || 'membership_types');
    SUPABASE.tables.expenses = safeTableName(env.SUPABASE_TABLE_EXPENSES, SUPABASE.tables.expenses || 'expenses');
    SUPABASE.tables.employees = safeTableName(env.SUPABASE_TABLE_EMPLOYEES, SUPABASE.tables.employees || 'employees');
    SUPABASE.tables.payments = safeTableName(env.SUPABASE_TABLE_PAYMENTS, SUPABASE.tables.payments || 'payments');
    SUPABASE.tables.debts = safeTableName(env.SUPABASE_TABLE_DEBTS, SUPABASE.tables.debts || 'debts');
    SUPABASE.tables.definitions = safeTableName(env.SUPABASE_TABLE_DEFINITIONS, SUPABASE.tables.definitions || 'definitions');
    SUPABASE.tables.settings = safeTableName(env.SUPABASE_TABLE_SETTINGS, SUPABASE.tables.settings || 'app_settings');
}

function tryLoadEnvFromServer() {
    if (typeof window === 'undefined' || typeof fetch !== 'function') return Promise.resolve();

    return fetch('/env.js', { cache: 'no-store' })
        .then(function (r) {
            if (!r.ok) return '';
            return r.text();
        })
        .then(function (txt) {
            if (!txt) return;

            var m = txt.match(/window\.__ENV__\s*=\s*(\{[\s\S]*\})\s*;/);
            if (!m) return;

            try {
                window.__ENV__ = JSON.parse(m[1]);
            } catch {
                // Ignore parse failures; we'll fail with a clear config error if still missing.
            }
        })
        .catch(function () {
            // Ignore network failures here; caller validates config after this attempt.
        });
}

function supabaseEnabled() {
    refreshSupabaseConfig();
    return !!(SUPABASE.url && SUPABASE.anonKey);
}

function ensureSupabaseConfigured() {
    if (supabaseEnabled()) return Promise.resolve();

    return tryLoadEnvFromServer().then(function () {
        refreshSupabaseConfig();
        if (!SUPABASE.url || !SUPABASE.anonKey) {
            throw new Error('Supabase configuration could not be resolved at runtime.');
        }
    });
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

function normalizeRows(rows) {
    return Array.isArray(rows) ? rows : [];
}

function supabaseRequest(method, table, query, body, options) {
    return ensureSupabaseConfigured().then(function () {
        var opts = options || {};
        var select = opts.select || '*';
        var url = SUPABASE.url + '/rest/v1/' + table + '?select=' + encodeURIComponent(select) + (query || '');

        var headers = {
            apikey: SUPABASE.anonKey,
            Authorization: 'Bearer ' + SUPABASE.anonKey,
            'Content-Type': 'application/json'
        };

        if (opts.prefer) {
            headers.Prefer = opts.prefer;
        } else if (opts.returnRows) {
            headers.Prefer = 'return=representation';
        }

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

            return r.text().then(function (txt) {
                if (!txt) return [];
                try {
                    return JSON.parse(txt);
                } catch {
                    return [];
                }
            });
        });
    });
}

function settingsFromRows(rows) {
    var settings = {
        nightMode: false,
        gymName: '',
        gymPhone: '',
        gymAddress: '',
        language: 'ar',
        smsEnabled: true,
        autoLogout: '30'
    };

    normalizeRows(rows).forEach(function (row) {
        var key = String(row.key || '').trim();
        var value = row.value;
        if (!key) return;

        if (key === 'nightMode') settings.nightMode = String(value) === 'true';
        else if (key === 'smsEnabled') settings.smsEnabled = String(value) !== 'false';
        else if (key === 'autoLogout') settings.autoLogout = String(value || '30');
        else if (key === 'language') settings.language = String(value || 'ar');
        else if (key === 'gymName') settings.gymName = String(value || '');
        else if (key === 'gymPhone') settings.gymPhone = String(value || '');
        else if (key === 'gymAddress') settings.gymAddress = String(value || '');
    });

    return settings;
}

function upsertSetting(key, value) {
    var rec = { key: key, value: String(value) };
    return supabaseRequest('POST', SUPABASE.tables.settings, '&on_conflict=key', rec, {
        returnRows: true,
        prefer: 'resolution=merge-duplicates,return=representation'
    });
}

var API = {
    getToken: function () {
        return '';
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
            return { success: true, source: 'supabase' };
        }).catch(function (err) {
            return { success: false, source: 'supabase', error: err && err.message ? err.message : 'sync failed' };
        });
    },

    getSubscribers: function (filters) {
        return supabaseRequest('GET', SUPABASE.tables.subscribers, toQuery(filters), null, { returnRows: false })
            .then(function (rows) {
                DATA.subscribers = normalizeRows(rows);
                return DATA.subscribers;
            });
    },
    addSubscriber: function (data) {
        var rec = {
            name: data.name,
            phone: data.phone || '',
            gender: data.gender || 'أنثى',
            addr: data.addr || '',
            status: data.status || 'فعال',
            date: data.date || new Date().toISOString().split('T')[0],
            subs: data.subs || 0
        };

        return supabaseRequest('POST', SUPABASE.tables.subscribers, '', rec, { returnRows: true })
            .then(function (rows) {
                var saved = normalizeRows(rows)[0] || rec;
                DATA.subscribers.unshift(saved);
                return saved;
            });
    },
    deleteSubscriber: function (id) {
        return supabaseRequest('DELETE', SUPABASE.tables.subscribers, '&id=eq.' + encodeURIComponent(id), null, { returnRows: false })
            .then(function () {
                DATA.subscribers = DATA.subscribers.filter(function (s) { return String(s.id) !== String(id); });
                return { success: true };
            });
    },
    updateSubscriber: function (id, data) {
        return supabaseRequest('PATCH', SUPABASE.tables.subscribers, '&id=eq.' + encodeURIComponent(id), data, { returnRows: true })
            .then(function (rows) {
                var saved = normalizeRows(rows)[0] || data;
                var idx = DATA.subscribers.findIndex(function (x) { return String(x.id) === String(id); });
                if (idx !== -1) DATA.subscribers[idx] = Object.assign({}, DATA.subscribers[idx], saved);
                return saved;
            });
    },

    getCheckins: function (filters) {
        return supabaseRequest('GET', SUPABASE.tables.checkins, toQuery(filters), null, { returnRows: false })
            .then(function (rows) {
                DATA.checkins = normalizeRows(rows);
                return DATA.checkins;
            });
    },
    addCheckin: function (data) {
        var rec = {
            name: data.name,
            date: new Date().toISOString().replace('T', ' ').substring(0, 19),
            subDate: data.subDate || '',
            membership: data.membership || '',
            status: 'فعال'
        };

        return supabaseRequest('POST', SUPABASE.tables.checkins, '', rec, { returnRows: true })
            .then(function (rows) {
                var saved = normalizeRows(rows)[0] || rec;
                DATA.checkins.unshift(saved);
                return saved;
            });
    },
    deleteCheckin: function (id) {
        return supabaseRequest('DELETE', SUPABASE.tables.checkins, '&id=eq.' + encodeURIComponent(id), null, { returnRows: false })
            .then(function () {
                DATA.checkins = DATA.checkins.filter(function (c) { return String(c.id) !== String(id); });
                return { success: true };
            });
    },

    getMemberships: function () {
        return supabaseRequest('GET', SUPABASE.tables.memberships, '', null, { returnRows: false })
            .then(function (rows) {
                DATA.membershipTypes = normalizeRows(rows);
                return DATA.membershipTypes;
            });
    },
    addMembership: function (data) {
        var rec = {
            name: data.name,
            price: parseFloat(data.price || 0),
            months: parseInt(data.months || 1, 10),
            extra: parseInt(data.extra || 0, 10),
            from: data.from || new Date().toISOString().split('T')[0],
            to: data.to || '2030-12-31',
            addDate: new Date().toLocaleTimeString('en-GB') + ' ' + new Date().toISOString().split('T')[0]
        };

        return supabaseRequest('POST', SUPABASE.tables.memberships, '', rec, { returnRows: true })
            .then(function (rows) {
                var saved = normalizeRows(rows)[0] || rec;
                DATA.membershipTypes.unshift(saved);
                return saved;
            });
    },
    deleteMembership: function (id) {
        return supabaseRequest('DELETE', SUPABASE.tables.memberships, '&id=eq.' + encodeURIComponent(id), null, { returnRows: false })
            .then(function () {
                DATA.membershipTypes = DATA.membershipTypes.filter(function (m) { return String(m.id) !== String(id); });
                return { success: true };
            });
    },

    getExpenses: function () {
        return supabaseRequest('GET', SUPABASE.tables.expenses, '', null, { returnRows: false })
            .then(function (rows) {
                DATA.expenses = normalizeRows(rows);
                return DATA.expenses;
            });
    },
    addExpense: function (data) {
        var rec = {
            name: data.name,
            amount: parseFloat(data.amount || 0),
            date: data.date || new Date().toISOString().split('T')[0],
            category: data.category || '',
            addDate: new Date().toLocaleTimeString('en-GB') + ' ' + new Date().toISOString().split('T')[0]
        };

        return supabaseRequest('POST', SUPABASE.tables.expenses, '', rec, { returnRows: true })
            .then(function (rows) {
                var saved = normalizeRows(rows)[0] || rec;
                DATA.expenses.unshift(saved);
                return saved;
            });
    },
    deleteExpense: function (idx) {
        var row = DATA.expenses[idx];
        if (!row || row.id == null) {
            return Promise.reject(new Error('Expense row not found for deletion.'));
        }

        return supabaseRequest('DELETE', SUPABASE.tables.expenses, '&id=eq.' + encodeURIComponent(row.id), null, { returnRows: false })
            .then(function () {
                DATA.expenses.splice(idx, 1);
                return { success: true };
            });
    },

    getEmployees: function () {
        return supabaseRequest('GET', SUPABASE.tables.employees, '', null, { returnRows: false })
            .then(function (rows) {
                DATA.employees = normalizeRows(rows);
                return DATA.employees;
            });
    },
    addEmployee: function (data) {
        var rec = {
            name: data.name,
            phone: data.phone || '',
            email: data.email || '',
            role: data.role || '',
            shiftType: data.shiftType || '',
            addDate: new Date().toLocaleTimeString('en-GB') + ' ' + new Date().toISOString().split('T')[0],
            lastLogin: ''
        };

        return supabaseRequest('POST', SUPABASE.tables.employees, '', rec, { returnRows: true })
            .then(function (rows) {
                var saved = normalizeRows(rows)[0] || rec;
                DATA.employees.unshift(saved);
                return saved;
            });
    },
    deleteEmployee: function (id) {
        return supabaseRequest('DELETE', SUPABASE.tables.employees, '&id=eq.' + encodeURIComponent(id), null, { returnRows: false })
            .then(function () {
                DATA.employees = DATA.employees.filter(function (e) { return String(e.id) !== String(id); });
                return { success: true };
            });
    },
    updateEmployee: function (id, data) {
        return supabaseRequest('PATCH', SUPABASE.tables.employees, '&id=eq.' + encodeURIComponent(id), data, { returnRows: true })
            .then(function (rows) {
                var saved = normalizeRows(rows)[0] || data;
                var idx = DATA.employees.findIndex(function (x) { return String(x.id) === String(id); });
                if (idx !== -1) DATA.employees[idx] = Object.assign({}, DATA.employees[idx], saved);
                return saved;
            });
    },

    getPayments: function (filters) {
        return supabaseRequest('GET', SUPABASE.tables.payments, toQuery(filters), null, { returnRows: false })
            .then(function (rows) {
                DATA.payments = normalizeRows(rows);
                return DATA.payments;
            });
    },

    getDebts: function (filters) {
        return supabaseRequest('GET', SUPABASE.tables.debts, toQuery(filters), null, { returnRows: false })
            .then(function (rows) {
                DATA.debts = normalizeRows(rows);
                return DATA.debts;
            });
    },

    getDefinitions: function () {
        return supabaseRequest('GET', SUPABASE.tables.definitions, '', null, { returnRows: false })
            .then(function (rows) {
                DATA.definitions = normalizeRows(rows);
                return DATA.definitions;
            });
    },

    getSettings: function () {
        return supabaseRequest('GET', SUPABASE.tables.settings, '', null, { returnRows: false })
            .then(function (rows) { return settingsFromRows(rows); });
    },
    updateSetting: function (key, value) {
        return upsertSetting(key, value).then(function () { return { success: true }; });
    },

    login: function (email) {
        return Promise.resolve({ success: true, user: { name: email || '', email: email || '' } });
    },
    logout: function () {
        return Promise.resolve({ success: true });
    },

    getDashboardStats: function () {
        var activeSubscribers = DATA.subscribers.filter(function (s) { return s.status === 'فعال'; }).length;
        var totalSubscribers = DATA.subscribers.length;
        var totalEmployees = DATA.employees.length;
        var totalSubscriptions = DATA.membershipTypes.length;
        var expenses = DATA.expenses.reduce(function (sum, e) { return sum + Number(e.amount || 0); }, 0);
        var credits = DATA.payments.reduce(function (sum, p) {
            if (String(p.moveType || 'دائن') === 'دائن') return sum + Number(p.amount || 0);
            return sum;
        }, 0);
        var budget = credits - expenses;
        var debts = DATA.debts.reduce(function (sum, d) { return sum + Number(d.amount || 0); }, 0);
        var today = new Date().toISOString().split('T')[0];
        var todayVisits = DATA.checkins.filter(function (c) { return String(c.date || '').indexOf(today) === 0; }).length;

        return Promise.resolve({
            activeSubscribers: activeSubscribers,
            totalSubscribers: totalSubscribers,
            totalSubscriptions: totalSubscriptions,
            totalEmployees: totalEmployees,
            budget: budget,
            expenses: expenses,
            todayVisits: todayVisits,
            debts: debts
        });
    },

    renewSubscription: function (data) {
        var rec = {
            subId: Number(data.subId || 0),
            source: 'إشتراك',
            desc: '(' + String(data.from || '') + ' - ' + String(data.to || '') + ')',
            amount: Number(data.paid || 0),
            type: 'نقدي',
            moveType: 'دائن',
            date: new Date().toISOString().replace('T', ' ').substring(0, 19),
            by: 'system'
        };

        return supabaseRequest('POST', SUPABASE.tables.payments, '', rec, { returnRows: true })
            .then(function () {
                return API.getPayments().then(function () {
                    return { success: true, message: 'تم تجديد الاشتراك بنجاح' };
                });
            });
    },
    addSubscription: function (data) {
        return API.renewSubscription(data || {});
    }
};
