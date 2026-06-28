// ============= SAFE GLOBAL FALLBACKS FOR STANDALONE SCOPE =============
var DATA = typeof DATA !== 'undefined' ? DATA : {
    memberships: [],
    visits: [],
    subscribers: [],
    checkins: [],
    debts: [],
    expenses: [],
    membershipTypes: [],
    employees: [],
    subscriptions: [],
    users: [],
    definitions: [],
    payments: [],
    roles: []
};

var state = typeof state !== 'undefined' ? state : {
    currentPage: 'home',
    charts: [],
    currentFilters: {},
    currentUser: null,
    settings: {
        nightMode: false,
        gymName: '',
        gymPhone: '',
        gymAddress: '',
        language: 'ar',
        smsEnabled: true,
        autoLogout: '30',
        activeTheme: 'blush_rose'
    }
};

// ============= API SERVICE LAYER (Supabase Only) =============

function getCurrentUserTenantId() {
    if (typeof state !== 'undefined' && state && state.currentUser && state.currentUser.tenant_id) {
        return String(state.currentUser.tenant_id).trim();
    }
    return 'default_gym';
}

function hashPassword(plain) {
    var str = String(plain || '');
    if (!str) return '';
    var salt1 = 0;
    for (var i = 0; i < str.length; i++) {
        salt1 = ((salt1 << 5) - salt1) + str.charCodeAt(i);
        salt1 = salt1 & salt1;
    }
    var salted = 'sg_v2_' + str + '_' + String(Math.abs(salt1));
    var b64 = '';
    try { b64 = btoa(salted); } catch (e) { b64 = salted; }
    return b64.replace(/=/g, '');
}

function verifyPassword(plain, stored) {
    var str = String(plain || '');
    if (!str || !stored) return false;
    if (String(stored || '') === str) return true;
    return hashPassword(str) === stored;
}

var FALLBACK_ENV = {
    SUPABASE_URL: 'https://qedkrrsjuwmhbvqdlrgb.supabase.co',
    SUPABASE_ANON_KEY: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFlZGtycnNqdXdtaGJ2cWRscmdiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzM0NzAzMzUsImV4cCI6MjA4OTA0NjMzNX0.GJfVkXYTMy7qxKd9CsgJRm1vpOPpFXu1zgTzQ0uuo7E',
    SUPABASE_TABLE_SUBSCRIBERS: 'subscribers',
    SUPABASE_TABLE_CHECKINS: 'checkins',
    SUPABASE_TABLE_MEMBERSHIPS: 'membership_types',
    SUPABASE_TABLE_EXPENSES: 'expenses',
    SUPABASE_TABLE_EMPLOYEES: 'employees',
    SUPABASE_TABLE_PAYMENTS: 'payments',
    SUPABASE_TABLE_DEBTS: 'debts',
    SUPABASE_TABLE_DEFINITIONS: 'definitions',
    SUPABASE_TABLE_SETTINGS: 'app_settings',
    SUPABASE_TABLE_USERS: 'app_users',
    SUPABASE_TABLE_SUBSCRIPTIONS: 'subscriptions',
    SUPABASE_TABLE_SYSTEM_CONFIG: 'system_config'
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
        settings: 'app_settings',
        users: 'app_users',
        subscriptions: 'subscriptions',
        system_config: 'system_config'
    }
};

function runtimeEnv() {
    var env = Object.assign({}, FALLBACK_ENV);
    if (typeof window === 'undefined' || !window.__ENV__) {
        return env;
    }

    Object.keys(window.__ENV__).forEach(function (key) {
        var value = window.__ENV__[key];
        if (value == null) return;
        if (typeof value === 'string' && value.trim() === '') return;
        env[key] = value;
    });

    return env;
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
    SUPABASE.tables.users = safeTableName(env.SUPABASE_TABLE_USERS, SUPABASE.tables.users || 'app_users');
    SUPABASE.tables.subscriptions = safeTableName(env.SUPABASE_TABLE_SUBSCRIPTIONS, SUPABASE.tables.subscriptions || 'subscriptions');
    SUPABASE.tables.system_config = safeTableName(env.SUPABASE_TABLE_SYSTEM_CONFIG, SUPABASE.tables.system_config || 'system_config');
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

function normalizeEmployeeRow(row) {
    var out = normalizeAuditFields(row);
    if ((out.salary == null || String(out.salary).trim() === '') && out.monthly_salary != null) {
        out.salary = out.monthly_salary;
    }
    if ((out.salary == null || String(out.salary).trim() === '') && out.salary_amount != null) {
        out.salary = out.salary_amount;
    }
    if ((out.shiftType == null || String(out.shiftType).trim() === '') && out.shift_type != null) {
        out.shiftType = out.shift_type;
    }
    if ((out.addDate == null || String(out.addDate).trim() === '') && out.add_date != null) {
        out.addDate = out.add_date;
    }
    if ((out.lastLogin == null || String(out.lastLogin).trim() === '') && out.last_login != null) {
        out.lastLogin = out.last_login;
    }
    return out;
}

function normalizeAuditFields(row) {
    var out = Object.assign({}, row || {});
    var auditBy = String(out.by || out.added_by || out.created_by || out.createdBy || '').trim();
    var auditEmail = String(out.by_email || out.added_by_email || out.created_by_email || out.createdByEmail || '').trim().toLowerCase();
    var auditName = String(out.by_name || out.added_by_name || out.created_by_name || out.createdByName || '').trim();

    if (!auditEmail && auditBy) {
        var emailMatch = auditBy.match(/\(([A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,})\)/);
        if (!emailMatch) emailMatch = auditBy.match(/([A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,})/);
        if (emailMatch && emailMatch[1]) auditEmail = String(emailMatch[1]).trim().toLowerCase();
    }

    if (!auditName && auditBy) {
        var nameMatch = auditBy.match(/^\s*([^(@]+?)\s*(?:\(|@|$)/);
        if (nameMatch && nameMatch[1]) {
            auditName = String(nameMatch[1]).trim();
            if (auditName.toLowerCase() === 'system') auditName = '';
        }
    }

    if (auditBy) {
        if (!String(out.by || '').trim()) out.by = auditBy;
        if (!String(out.added_by || '').trim()) out.added_by = auditBy;
        if (!String(out.created_by || '').trim()) out.created_by = auditBy;
    }
    if (auditEmail) {
        if (!String(out.by_email || '').trim()) out.by_email = auditEmail;
        if (!String(out.added_by_email || '').trim()) out.added_by_email = auditEmail;
        if (!String(out.created_by_email || '').trim()) out.created_by_email = auditEmail;
    }
    if (auditName) {
        if (!String(out.by_name || '').trim()) out.by_name = auditName;
        if (!String(out.added_by_name || '').trim()) out.added_by_name = auditName;
        if (!String(out.created_by_name || '').trim()) out.created_by_name = auditName;
    }
    if (!String(out.created_at || '').trim() && String(out.createdAt || '').trim()) out.created_at = out.createdAt;
    if (!String(out.createdAt || '').trim() && String(out.created_at || '').trim()) out.createdAt = out.created_at;
    return out;
}

var JSON_STORAGE_TABLE = 'system_config';
var JSON_STORAGE_PREFIX = 'theeb_gym_';
var TABLE_MODE = {};

function cloneJson(value) {
    try {
        return JSON.parse(JSON.stringify(value));
    } catch {
        return value;
    }
}

function parseQueryMeta(query) {
    var out = { filters: {}, onConflict: '' };
    var raw = String(query || '').replace(/^&+/, '');
    if (!raw) return out;

    raw.split('&').forEach(function (part) {
        if (!part) return;
        var idx = part.indexOf('=');
        if (idx === -1) return;

        var key = decodeURIComponent(part.slice(0, idx));
        var value = part.slice(idx + 1);

        if (key === 'on_conflict') {
            out.onConflict = decodeURIComponent(value);
            return;
        }

        if (String(value).indexOf('eq.') === 0) {
            out.filters[key] = decodeURIComponent(value.slice(3));
        }
    });

    return out;
}

function matchesFilters(row, filters) {
    if (!filters) return true;

    return Object.keys(filters).every(function (k) {
        return String(row && row[k]) === String(filters[k]);
    });
}

function storageKeyForTable(table) {
    return JSON_STORAGE_PREFIX + String(table || '').trim();
}

function fetchWithTimeout(url, options, timeoutMs) {
    var ms = Number(timeoutMs || 15000);
    if (!ms || ms < 1 || typeof AbortController === 'undefined') {
        return fetch(url, options);
    }

    var ctrl = new AbortController();
    var timer = setTimeout(function () {
        ctrl.abort();
    }, ms);

    var reqOptions = Object.assign({}, options || {}, { signal: ctrl.signal });
    return fetch(url, reqOptions)
        .catch(function (err) {
            if (err && err.name === 'AbortError') {
                throw new Error('انتهت مهلة الاتصال بالخادم. حاول مرة أخرى.');
            }
            throw err;
        })
        .finally(function () {
            clearTimeout(timer);
        });
}

function isCredentialError(err) {
    var msg = String(err && err.message || '').toLowerCase();
    if (!msg) return false;
    return msg.indexOf('البريد الإلكتروني أو كلمة المرور غير صحيحة') !== -1
        || msg.indexOf('يرجى إدخال البريد الإلكتروني وكلمة المرور') !== -1
        || msg.indexOf('invalid login credentials') !== -1
        || msg.indexOf('email not confirmed') !== -1
        || msg.indexOf('هذا الحساب مجمّد') !== -1;
}

function nativeSupabaseRequest(method, table, query, body, options) {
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

    return fetchWithTimeout(url, {
        method: method,
        headers: headers,
        cache: 'no-store',
        body: body ? JSON.stringify(body) : undefined
    }, 15000).then(function (r) {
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
}

function loadJsonStore(table) {
    var key = storageKeyForTable(table);

    return nativeSupabaseRequest(
        'GET',
        JSON_STORAGE_TABLE,
        '&config_type=eq.' + encodeURIComponent(key),
        null,
        { returnRows: false, select: 'id,config_type,config_data' }
    ).then(function (rows) {
        var row = normalizeRows(rows)[0] || null;
        var items = row && Array.isArray(row.config_data) ? row.config_data : [];

        return {
            key: key,
            rowId: row ? row.id : null,
            items: normalizeRows(items).map(function (item) {
                return cloneJson(item);
            })
        };
    });
}

function saveJsonStore(store, items) {
    var payload = {
        config_type: store.key,
        config_data: cloneJson(items)
    };

    if (!store.rowId) {
        return nativeSupabaseRequest('POST', JSON_STORAGE_TABLE, '', payload, {
            returnRows: true,
            select: 'id,config_type,config_data'
        }).then(function (rows) {
            var saved = normalizeRows(rows)[0] || {};
            store.rowId = saved.id || store.rowId;
            return items;
        });
    }

    return nativeSupabaseRequest(
        'PATCH',
        JSON_STORAGE_TABLE,
        '&id=eq.' + encodeURIComponent(store.rowId),
        { config_data: cloneJson(items) },
        { returnRows: false }
    ).then(function () {
        return items;
    });
}

function buildStoredRecord(body) {
    var rec = cloneJson(body || {});
    if (rec == null || typeof rec !== 'object' || Array.isArray(rec)) {
        rec = {};
    }

    if (rec.id == null || rec.id === '') {
        rec.id = String(Date.now()) + String(Math.floor(Math.random() * 100000));
    }

    return rec;
}

function jsonStoreRequest(method, table, query, body, options) {
    var opts = options || {};
    var meta = parseQueryMeta(query);

    return loadJsonStore(table).then(function (store) {
        var items = normalizeRows(store.items);

        if (method === 'GET') {
            return items.filter(function (row) {
                return matchesFilters(row, meta.filters);
            });
        }

        if (method === 'POST') {
            if (meta.onConflict === 'key') {
                var settingRec = cloneJson(body || {});
                var settingKey = String(settingRec.key || '').trim();
                if (!settingKey) return [];

                var sIdx = items.findIndex(function (x) {
                    return String(x && x.key) === settingKey;
                });

                if (sIdx === -1) {
                    items.push(settingRec);
                } else {
                    items[sIdx] = Object.assign({}, items[sIdx], settingRec);
                }

                return saveJsonStore(store, items).then(function () {
                    return [settingRec];
                });
            }

            var inserted = buildStoredRecord(body);
            items.unshift(inserted);

            return saveJsonStore(store, items).then(function () {
                if (opts.returnRows || (opts.prefer && String(opts.prefer).indexOf('return=representation') !== -1)) {
                    return [inserted];
                }
                return [];
            });
        }

        if (method === 'PATCH') {
            var patchId = meta.filters.id;
            if (patchId == null) {
                throw new Error('Patch requires id filter in fallback mode.');
            }

            var pIdx = items.findIndex(function (x) {
                return String(x && x.id) === String(patchId);
            });

            if (pIdx === -1) {
                return [];
            }

            items[pIdx] = Object.assign({}, items[pIdx], cloneJson(body || {}));
            var patched = items[pIdx];

            return saveJsonStore(store, items).then(function () {
                return opts.returnRows ? [patched] : [];
            });
        }

        if (method === 'DELETE') {
            var deleteId = meta.filters.id;
            if (deleteId == null) {
                throw new Error('Delete requires id filter in fallback mode.');
            }

            var removedItems = items.filter(function (x) {
                return String(x && x.id) === String(deleteId);
            });

            var nextItems = items.filter(function (x) {
                return String(x && x.id) !== String(deleteId);
            });

            if (!removedItems.length || nextItems.length === items.length) {
                throw new Error('Delete target not found in fallback mode.');
            }

            return saveJsonStore(store, nextItems).then(function () {
                return removedItems;
            });
        }

        throw new Error('Fallback mode does not support method ' + method + '.');
    });
}

function shouldUseJsonFallback(err) {
    return String(err && err.message || '').indexOf('PGRST205') !== -1;
}

function extractMissingColumnName(err) {
    var msg = String(err && err.message || '');
    var m = msg.match(/Could not find the '([^']+)' column/i);
    if (m && m[1]) return m[1];
    m = msg.match(/column ['\"]?([A-Za-z0-9_]+)['\"]?/i);
    if (m && m[1]) return m[1];
    return '';
}

function insertWithColumnFallback(table, record, fallbackColumns, options) {
    var payload = Object.assign({}, record || {});
    var allowed = Array.isArray(fallbackColumns) ? fallbackColumns.slice() : [];

    function attempt() {
        return supabaseRequest('POST', table, '', payload, options).catch(function (err) {
            var missing = extractMissingColumnName(err);
            if (missing && allowed.indexOf(missing) !== -1 && Object.prototype.hasOwnProperty.call(payload, missing)) {
                delete payload[missing];
                allowed = allowed.filter(function (c) { return c !== missing; });
                return attempt();
            }
            throw err;
        });
    }

    return attempt();
}

function supabaseRequest(method, table, query, body, options) {
    return ensureSupabaseConfigured().then(function () {
        if (TABLE_MODE[table] === 'json') {
            return jsonStoreRequest(method, table, query, body, options);
        }

        var tenantId = getCurrentUserTenantId();
        var modifiedQuery = query || '';
        var modifiedBody = body;

        // Skip partitioning for login lookup (when currentUser is not set yet)
        var isLoginLookup = (table === SUPABASE.tables.users && (!state || !state.currentUser));

        if (!isLoginLookup) {
            // 1. Inject tenant_id in GET / PATCH / DELETE query string
            if (modifiedQuery.indexOf('tenant_id=eq.') === -1) {
                modifiedQuery += '&tenant_id=eq.' + encodeURIComponent(tenantId);
            }

            // 2. Inject tenant_id into POST / PATCH / PUT payloads
            if (modifiedBody && typeof modifiedBody === 'object') {
                if (Array.isArray(modifiedBody)) {
                   modifiedBody = modifiedBody.map(function (item) {
                       var cloned = Object.assign({}, item);
                       cloned.tenant_id = tenantId;
                       return cloned;
                   });
                } else {
                   modifiedBody = Object.assign({}, modifiedBody);
                   modifiedBody.tenant_id = tenantId;
                }
            }
        }

        return nativeSupabaseRequest(method, table, modifiedQuery, modifiedBody, options)
            .catch(function (err) {
                if (table !== JSON_STORAGE_TABLE && shouldUseJsonFallback(err)) {
                    TABLE_MODE[table] = 'json';
                    return jsonStoreRequest(method, table, modifiedQuery, modifiedBody, options);
                }
                throw err;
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
        autoLogout: '30',
        profileFirstName: '',
        profileLastName: '',
        profilePhone: '',
        profileNationalId: '',
        profileAvatar: '',
        activeTheme: 'blush_rose',
        whatsappTemplate: ''
    };

    normalizeRows(rows).forEach(function (row) {
        var key = String(row.key || '').trim();
        var value = row.value;
        if (!key) return;

        if (key === 'nightMode') settings.nightMode = String(value) === 'true';
        else if (key === 'smsEnabled') settings.smsEnabled = String(value) !== 'false';
        else if (key === 'autoLogout') settings.autoLogout = String(value || '30');
        else if (key === 'language') settings.language = String(value || 'ar');
        else if (key === 'activeTheme') settings.activeTheme = String(value || 'blush_rose');
        else if (key === 'gymName') settings.gymName = String(value || '');
        else if (key === 'gymPhone') settings.gymPhone = String(value || '');
        else if (key === 'gymAddress') settings.gymAddress = String(value || '');
        else if (key === 'profileFirstName') settings.profileFirstName = String(value || '');
        else if (key === 'profileLastName') settings.profileLastName = String(value || '');
        else if (key === 'profilePhone') settings.profilePhone = String(value || '');
        else if (key === 'profileNationalId') settings.profileNationalId = String(value || '');
        else if (key === 'profileAvatar') settings.profileAvatar = String(value || '');
        else if (key === 'whatsappTemplate') settings.whatsappTemplate = String(value || '');
    });

    return settings;
}

function upsertSetting(key, value) {
    var rec = { key: key, value: String(value) };
    return supabaseRequest('GET', SUPABASE.tables.settings, '&key=eq.' + encodeURIComponent(key), null, { returnRows: false })
        .then(function (rows) {
            var existing = normalizeRows(rows)[0] || null;
            if (existing && existing.key != null) {
                return supabaseRequest('PATCH', SUPABASE.tables.settings, '&key=eq.' + encodeURIComponent(key), rec, {
                    returnRows: true
                });
            }
            return supabaseRequest('POST', SUPABASE.tables.settings, '', rec, {
                returnRows: true
            });
        });
}

function normalizeUserEmail(v) {
    return String(v || '').trim().toLowerCase();
}

function toPublicUser(user) {
    return {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        status: user.status,
        createdAt: user.createdAt,
        lastLogin: user.lastLogin || '',
        tenant_id: user.tenant_id || 'default_gym'
    };
}

function usersFromRows(rows) {
    return normalizeRows(rows).map(function (u) {
        return {
            id: u.id,
            name: String(u.name || u.email || ''),
            email: normalizeUserEmail(u.email),
            password: String(u.password || ''),
            role: String(u.role || 'staff').toLowerCase(),
            status: String(u.status || 'active').toLowerCase(),
            createdAt: String(u.createdAt || u.created_at || ''),
            lastLogin: String(u.lastLogin || u.last_login || ''),
            tenant_id: String(u.tenant_id || u.tenantId || 'default_gym')
        };
    });
}

function upsertEmployeeUserAccount(profile, passwordOverride) {
    var email = normalizeUserEmail(profile && profile.email);
    if (!email || email.indexOf('@') === -1) return Promise.resolve(null);

    return API.getUsers().catch(function () {
        return [];
    }).then(function (users) {
        var existing = normalizeRows(users).find(function (u) {
            return normalizeUserEmail(u.email) === email;
        }) || null;

        var password = String(
            passwordOverride != null && String(passwordOverride).trim() !== ''
                ? passwordOverride
                : (existing && existing.password) || ''
        ).trim();

        if (!password) return null;

        var rec = {
            name: String((profile && profile.name) || (existing && existing.name) || email),
            email: email,
            password: hashPassword(password),
            role: String((profile && profile.role) || (existing && existing.role) || 'staff').toLowerCase(),
            status: String((existing && existing.status) || 'active').toLowerCase(),
            createdAt: String((existing && existing.createdAt) || new Date().toISOString()),
            lastLogin: String((existing && existing.lastLogin) || '')
        };

        if (existing && existing.id) {
            return supabaseRequest('PATCH', SUPABASE.tables.users, '&id=eq.' + encodeURIComponent(existing.id), rec, {
                returnRows: true
            }).then(function () {
                return rec;
            });
        } else {
            return supabaseRequest('POST', SUPABASE.tables.users, '', rec, {
                returnRows: true
            }).then(function () {
                return rec;
            });
        }
    });
}

function normalizePaymentRow(row) {
    var out = normalizeAuditFields(row || {});
    if (out.subId == null && out.subid != null) out.subId = out.subid;
    if (out.subId == null && out.subscriber_id != null) out.subId = out.subscriber_id;
    if (!String(out.moveType || '').trim() && out.movetype != null) out.moveType = out.movetype;
    if (!String(out.moveType || '').trim() && out.move_type != null) out.moveType = out.move_type;
    if (!String(out.desc || '').trim() && out.description != null) out.desc = out.description;
    if (!String(out.payment_type || '').trim() && out.paymentType != null) out.payment_type = out.paymentType;
    if (out.subscription_id == null && out.subscriptionId != null) out.subscription_id = out.subscriptionId;
    return out;
}

function ensureDeleteAffected(rows, label) {
    if (!normalizeRows(rows).length) {
        throw new Error(label + ' غير موجود أو تم حذفه مسبقاً.');
    }
}

function parseDateOnly(v) {
    if (!v) return null;
    var s = String(v).trim().replace(/\u200f|\u200e/g, '');
    if (!s) return null;
    var iso = s.match(/(\d{4})-(\d{1,2})-(\d{1,2})/);
    if (iso) {
        var id = new Date(Number(iso[1]), Number(iso[2]) - 1, Number(iso[3]));
        if (!isNaN(id.getTime())) {
            id.setHours(0, 0, 0, 0);
            return id;
        }
    }
    var slash = s.match(/(\d{1,2})[\/-](\d{1,2})[\/-](\d{4})/);
    if (slash) {
        var a = Number(slash[1]);
        var b = Number(slash[2]);
        var y = Number(slash[3]);
        var day = a;
        var month = b;
        if (a <= 12 && b <= 12) {
            month = a;
            day = b;
        } else if (a <= 12 && b > 12) {
            month = a;
            day = b;
        }
        var sd = new Date(y, month - 1, day);
        if (!isNaN(sd.getTime())) {
            sd.setHours(0, 0, 0, 0);
            return sd;
        }
    }
    var d = new Date(s);
    if (isNaN(d.getTime())) return null;
    d.setHours(0, 0, 0, 0);
    return d;
}

function formatYmd(d) {
    if (!d) return '';
    var mm = String(d.getMonth() + 1).padStart(2, '0');
    var dd = String(d.getDate()).padStart(2, '0');
    return d.getFullYear() + '-' + mm + '-' + dd;
}

function todayDateOnly() {
    var d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
}

function toDateOnlyText(value) {
    var parsed = parseDateOnly(value);
    if (!parsed) return '';
    return formatYmd(parsed);
}

function normalizeSubscriberRow(row) {
    var out = normalizeAuditFields(row);
    if (!out.birthDate && out.birth_date) out.birthDate = out.birth_date;
    if (!out.birthDate && out.birthdate) out.birthDate = out.birthdate;
    if (!out.birthDate && out.date_of_birth) out.birthDate = out.date_of_birth;
    if (!out.date && out.addDate) out.date = out.addDate;
    return out;
}

function getMembershipNameById(id) {
    var found = normalizeRows(DATA.membershipTypes).find(function (m) { return String(m.id) === String(id); });
    return found ? String(found.name || '') : '';
}

function getMembershipById(id) {
    return normalizeRows(DATA.membershipTypes).find(function (m) { return String(m.id) === String(id); }) || null;
}

function getMembershipByAny(membershipId, membershipName) {
    var list = normalizeRows(DATA.membershipTypes);
    var idText = String(membershipId == null ? '' : membershipId).trim();
    var nameText = String(membershipName || '').trim().toLowerCase();

    if (idText) {
        var byId = list.find(function (m) { return String(m.id).trim() === idText; });
        if (byId) return byId;
    }

    if (nameText) {
        var byName = list.find(function (m) {
            return String(m.name || '').trim().toLowerCase() === nameText;
        });
        if (byName) return byName;
    }

    return null;
}

function getEffectiveMembershipPrice(membership, fallbackFee) {
    return toMoney(membership && membership.price != null ? membership.price : fallbackFee);
}

function toMoney(v) {
    var n = Number(v);
    return isNaN(n) ? 0 : n;
}

var EMPLOYEE_SALARY_TABLE = 'employee_salaries';

function upsertEmployeeSalarySnapshot(employeeId, salaryValue, note) {
    var employeeIdNum = Number(employeeId || 0);
    if (!isFinite(employeeIdNum) || employeeIdNum <= 0) return Promise.resolve(null);
    var salaryNum = toMoney(salaryValue);
    var payload = {
        employee_id: employeeIdNum,
        salary: salaryNum,
        effective_from: formatYmd(todayDateOnly()),
        note: String(note || '')
    };
    return supabaseRequest('GET', EMPLOYEE_SALARY_TABLE, '&employee_id=eq.' + encodeURIComponent(employeeIdNum), null, { returnRows: false })
        .then(function (rows) {
            var existing = normalizeRows(rows)[0] || null;
            if (existing && existing.id != null) {
                return supabaseRequest('PATCH', EMPLOYEE_SALARY_TABLE, '&id=eq.' + encodeURIComponent(existing.id), payload, {
                    returnRows: true
                });
            }
            return supabaseRequest('POST', EMPLOYEE_SALARY_TABLE, '', payload, {
                returnRows: true
            });
        }).catch(function () {
            return null;
        });
}

function getEmployeeSalarySnapshotMap() {
    return supabaseRequest('GET', EMPLOYEE_SALARY_TABLE, '', null, { returnRows: false })
        .then(function (rows) {
            var map = {};
            normalizeRows(rows).forEach(function (row) {
                var key = String(row.employee_id || '').trim();
                if (!key) return;
                map[key] = toMoney(row.salary);
            });
            return map;
        }).catch(function () {
            return {};
        });
}

function toNumberLoose(v) {
    if (v == null) return 0;
    var s = String(v).trim();
    if (!s) return 0;
    s = s
        .replace(/\u0660/g, '0').replace(/\u0661/g, '1').replace(/\u0662/g, '2').replace(/\u0663/g, '3').replace(/\u0664/g, '4')
        .replace(/\u0665/g, '5').replace(/\u0666/g, '6').replace(/\u0667/g, '7').replace(/\u0668/g, '8').replace(/\u0669/g, '9')
        .replace(/\u06F0/g, '0').replace(/\u06F1/g, '1').replace(/\u06F2/g, '2').replace(/\u06F3/g, '3').replace(/\u06F4/g, '4')
        .replace(/\u06F5/g, '5').replace(/\u06F6/g, '6').replace(/\u06F7/g, '7').replace(/\u06F8/g, '8').replace(/\u06F9/g, '9')
        .replace(/،/g, '.')
        .replace(/,/g, '.');
    var n = Number(s.replace(/[^0-9.\-]/g, ''));
    return isNaN(n) ? 0 : n;
}

function getAuditActorLabel() {
    var now = new Date();
    var stamp = now.getFullYear() + '-'
        + String(now.getMonth() + 1).padStart(2, '0') + '-'
        + String(now.getDate()).padStart(2, '0') + ' '
        + String(now.getHours()).padStart(2, '0') + ':'
        + String(now.getMinutes()).padStart(2, '0') + ':'
        + String(now.getSeconds()).padStart(2, '0');
    if (!state || !state.currentUser) return 'System (system) @ ' + stamp;
    var userName = String(state.currentUser.name || '').trim();
    var userEmail = String(state.currentUser.email || '').trim().toLowerCase();
    if (userName && userEmail) return userName + ' (' + userEmail + ') @ ' + stamp;
    if (userEmail) return userEmail + ' @ ' + stamp;
    if (userName) return userName + ' (system) @ ' + stamp;
    return 'System (system) @ ' + stamp;
}

function getAuditActorMeta() {
    if (!state || !state.currentUser) {
        return {
            label: getAuditActorLabel(),
            username: 'System',
            email: 'system'
        };
    }
    var userName = String(state.currentUser.name || '').trim() || 'System';
    var userEmail = String(state.currentUser.email || '').trim().toLowerCase() || 'system';
    return {
        label: getAuditActorLabel(),
        username: userName,
        email: userEmail
    };
}

function getRequiredAuditActorMeta() {
    var auditMeta = getAuditActorMeta();
    var username = String(auditMeta.username || '').trim();
    var email = String(auditMeta.email || '').trim().toLowerCase();
    if (!username || !email || email === 'system') {
        throw new Error('يجب تسجيل الدخول بمستخدم يحتوي اسم وبريد إلكتروني قبل تنفيذ هذه العملية.');
    }
    return {
        label: String(auditMeta.label || '').trim() || (username + ' (' + email + ')'),
        username: username,
        email: email
    };
}

function patchWithColumnFallback(table, query, record, fallbackColumns, options) {
    var payload = Object.assign({}, record || {});
    var allowed = Array.isArray(fallbackColumns) ? fallbackColumns.slice() : [];

    function attempt() {
        return supabaseRequest('PATCH', table, query, payload, options).catch(function (err) {
            var missing = extractMissingColumnName(err);
            if (missing && allowed.indexOf(missing) !== -1 && Object.prototype.hasOwnProperty.call(payload, missing)) {
                delete payload[missing];
                allowed = allowed.filter(function (c) { return c !== missing; });
                return attempt();
            }
            throw err;
        });
    }

    return attempt();
}

function addMonthsToDate(date, months) {
    var d = new Date(date.getTime());
    d.setMonth(d.getMonth() + Math.max(1, Number(months || 1)));
    return d;
}

function addDaysToDate(date, days) {
    var d = new Date(date.getTime());
    d.setDate(d.getDate() + Math.max(1, Number(days || 1)));
    return d;
}

function addYearsToDate(date, years) {
    var d = new Date(date.getTime());
    d.setFullYear(d.getFullYear() + Math.max(1, Number(years || 1)));
    return d;
}

function normalizeExpensePaymentStatus(value) {
    var text = normalizeText(value || '');
    if (!text) return 'غير مدفوع';
    if (text === 'paid' || text === 'مدفوع' || text === 'مدفوعة' || text === 'تم الدفع' || text === 'مكتمل') return 'مدفوع';
    return 'غير مدفوع';
}

function getExpenseStoredPaymentStatus(row) {
    return normalizeExpensePaymentStatus(row && (row.payment_status || row.status || row.paid_status || row.is_paid || ''));
}

function getExpenseCycleKind(expenseType) {
    var text = normalizeText(expenseType || '');
    if (!text) return '';
    if (text.indexOf('يومي') !== -1 || text.indexOf('daily') !== -1) return 'day';
    if (text.indexOf('أسبوع') !== -1 || text.indexOf('weekly') !== -1) return 'week';
    if (text.indexOf('شهري') !== -1 || text.indexOf('monthly') !== -1) return 'month';
    if (text.indexOf('سنوي') !== -1 || text.indexOf('yearly') !== -1 || text.indexOf('annual') !== -1) return 'year';
    return '';
}

function getExpenseNextDueDate(expenseType, baseDate) {
    var d = baseDate instanceof Date ? new Date(baseDate.getTime()) : parseDateOnly(baseDate);
    if (!d) return '';
    var kind = getExpenseCycleKind(expenseType);
    if (!kind) return '';
    if (kind === 'day') d = addDaysToDate(d, 1);
    else if (kind === 'week') d = addDaysToDate(d, 7);
    else if (kind === 'month') d = addMonthsToDate(d, 1);
    else if (kind === 'year') d = addYearsToDate(d, 1);
    return formatYmd(d);
}

function resolveSubscriptionDates(fromValue, toValue, membership) {
    var fromDate = parseDateOnly(fromValue) || todayDateOnly();
    var toDate = parseDateOnly(toValue);
    if (!toDate) {
        toDate = addMonthsToDate(fromDate, membership ? membership.months : 1);
    }
    if (toDate.getTime() < fromDate.getTime()) {
        toDate = addMonthsToDate(fromDate, membership ? membership.months : 1);
    }
    return { fromDate: fromDate, toDate: toDate };
}

function resolveSubscriptionAmounts(data, membership) {
    var hasCustomFee = data && data.fee != null && String(data.fee).trim() !== '';
    var baseFee = hasCustomFee ? toMoney(data.fee) : getEffectiveMembershipPrice(membership, data.fee);
    var discountPercent = toMoney(data && data.discountPercent != null ? data.discountPercent : 0);
    if (discountPercent < 0) discountPercent = 0;
    if (discountPercent > 100) discountPercent = 100;
    if (discountPercent > 0) {
        baseFee = Math.max(baseFee - (baseFee * discountPercent / 100), 0);
    }
    var paid = toMoney(data.paid);
    if (paid < 0) paid = 0;
    var remaining = Math.max(baseFee - paid, 0);
    return { fee: baseFee, paid: paid, remaining: remaining };
}

function findLatestSubscription(subscriberId) {
    var rows = normalizeRows(DATA.subscriptions).filter(function (s) {
        return String(s.subscriber_id || s.subId || '') === String(subscriberId || '');
    });

    rows.sort(function (a, b) {
        var da = parseDateOnly(a.to_date || a.to || a.subscription_to);
        var db = parseDateOnly(b.to_date || b.to || b.subscription_to);
        return (db ? db.getTime() : 0) - (da ? da.getTime() : 0);
    });

    return rows[0] || null;
}

function applySubscriberStateFromSubscriptions() {
    if (!Array.isArray(DATA.subscribers)) DATA.subscribers = [];

    var today = todayDateOnly();
    DATA.subscribers = DATA.subscribers.map(function (s) {
        var sub = Object.assign({}, s);
        var latest = findLatestSubscription(sub.id);

        if (latest) {
            var toDate = parseDateOnly(latest.to_date || latest.to || latest.subscription_to);
            var fromDate = parseDateOnly(latest.from_date || latest.from || latest.subscription_from);
            var isFrozenManual = latest.is_frozen_manual === true || latest.is_frozen_manual === 'true';
            var isFrozenByStatus = normalizeText(latest.status || '') === normalizeText('مجمد');
            var fee = toMoney(latest.fee);
            var paid = toMoney(latest.paid);
            var remaining = Math.max(fee - paid, 0);
            var totalDebt = typeof getSubscriberDebt === 'function' ? getSubscriberDebt(sub.name) : 0;

            if (isFrozenManual || isFrozenByStatus) {
                sub.status = 'مجمد';
                sub.subs = 0;
            } else if (toDate && fromDate && fromDate.getTime() <= today.getTime()) {
                // Grace period: extend end date to 5:00 AM the next day
                var graceEnd = new Date(toDate.getTime());
                graceEnd.setDate(graceEnd.getDate() + 1);
                graceEnd.setHours(5, 0, 0, 0);
                if (new Date().getTime() <= graceEnd.getTime()) {
                    sub.status = 'فعال';
                    sub.subs = 1;
                } else {
                    sub.status = 'غير فعال';
                    sub.subs = 0;
                }
            } else {
                sub.status = 'غير فعال';
                sub.subs = 0;
            }

            sub.membership = String(latest.membership_name || latest.membership || getMembershipNameById(latest.membership_id) || '');
            sub.membership_price = fee;
            sub.subscription_fee = fee;
            sub.paid = paid;
            sub.remaining = remaining;
            sub.debt = totalDebt;
            sub.subscription_from = formatYmd(fromDate);
            sub.subscription_to = formatYmd(toDate);
            if (sub.subscription_from) sub.date = sub.subscription_from;
        } else {
            sub.status = 'غير فعال';
            sub.subs = 0;
            sub.membership_price = 0;
            sub.subscription_fee = 0;
            sub.paid = 0;
            sub.remaining = 0;
            sub.debt = 0;
        }

        return sub;
    });
}

var SUPERUSER_EMAIL = 'superuser@stepfitness.com';

function getBuiltInSuperuser() {
    // This is now just a helper for structure, not for hardcoded login bypass
    return {
        success: true,
        user: {
            id: 'superuser-placeholder',
            name: 'Superuser',
            email: SUPERUSER_EMAIL,
            role: 'superuser',
            status: 'active',
            createdAt: '',
            lastLogin: ''
        }
    };
}

function loginWithSupabaseAuth(email, password) {
    return ensureSupabaseConfigured().then(function () {
        var url = SUPABASE.url + '/auth/v1/token?grant_type=password';
        return fetchWithTimeout(url, {
            method: 'POST',
            headers: {
                apikey: SUPABASE.anonKey,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email: email, password: password })
        }, 15000).then(function (r) {
            if (!r.ok) {
                return r.text().then(function (t) {
                    throw new Error(t || 'البريد الإلكتروني أو كلمة المرور غير صحيحة.');
                });
            }
            return r.json();
        });
    }).then(function (payload) {
        var authUser = payload && payload.user ? payload.user : null;
        if (!authUser) {
            throw new Error('تعذر تسجيل الدخول');
        }

        return API.getUsers().catch(function () {
            return [];
        }).then(function (users) {
            var found = users.find(function (u) {
                return normalizeUserEmail(u.email) === normalizeUserEmail(authUser.email || '');
            });

            if (found) {
                return { success: true, user: toPublicUser(found) };
            }

            var emailNorm = normalizeUserEmail(authUser.email || '');
            var isSuper = emailNorm === SUPERUSER_EMAIL;
            return {
                success: true,
                user: {
                    id: authUser.id,
                    name: String(authUser.user_metadata && authUser.user_metadata.full_name || authUser.email || ''),
                    email: emailNorm,
                    role: isSuper ? 'superuser' : 'staff',
                    status: 'active',
                    createdAt: String(authUser.created_at || ''),
                    lastLogin: '',
                    source: 'supabase-auth'
                }
            };
        });
    });
}

var API = {
    getToken: function () {
        return '';
    },

    syncAllData: function () {
        var calls = [
            API.getRolesConfig(),
            API.getSubscriptions(),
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

    getRolesConfig: function () {
        return supabaseRequest('GET', SUPABASE.tables.system_config, '&config_type=eq.roles_permissions', null, { returnRows: false })
            .then(function (rows) {
                var list = normalizeRows(rows);
                if (!list.length) {
                    DATA.roles = [];
                    return DATA.roles;
                }
                var payload = list[0] && list[0].config_data;
                DATA.roles = Array.isArray(payload) ? payload : [];
                return DATA.roles;
            }).catch(function () {
                DATA.roles = Array.isArray(DATA.roles) ? DATA.roles : [];
                return DATA.roles;
            });
    },

    saveRolesConfig: function (roles) {
        var payload = {
            config_type: 'roles_permissions',
            config_data: Array.isArray(roles) ? roles : []
        };
        return supabaseRequest('GET', SUPABASE.tables.system_config, '&config_type=eq.roles_permissions', null, { returnRows: false })
            .then(function (rows) {
                var existing = normalizeRows(rows)[0] || null;
                if (existing && existing.id != null) {
                    return supabaseRequest('PATCH', SUPABASE.tables.system_config, '&id=eq.' + encodeURIComponent(existing.id), payload, {
                        returnRows: true
                    });
                }
                return supabaseRequest('POST', SUPABASE.tables.system_config, '', payload, {
                    returnRows: true
                });
            }).then(function () {
                DATA.roles = Array.isArray(roles) ? roles : [];
                return DATA.roles;
            });
    },

    getSubscribers: function (filters) {
        return supabaseRequest('GET', SUPABASE.tables.subscribers, toQuery(filters), null, { returnRows: false })
            .then(function (rows) {
                DATA.subscribers = normalizeRows(rows).map(normalizeSubscriberRow);
                applySubscriberStateFromSubscriptions();
                return DATA.subscribers;
            });
    },
    addSubscriber: function (data) {
        var auditLabel = getAuditActorLabel();
        var phone = String(data.phone || '').trim();

        var rec = {
            name: data.name,
            phone: phone || null,
            gender: data.gender || 'أنثى',
            addr: data.addr || '',
            city: data.city || '',
            address_details: data.address_details || '',
            birthDate: data.birthDate || null,
            birthdate: data.birthDate || null,
            birth_date: data.birthDate || null,
            date_of_birth: data.birthDate || null,
            how_known: data.how_known || data.howKnow || '',
            responsible_employee: data.responsible_employee || data.employee || '',
            occupation: data.occupation || data.job || '',
            national_id: data.national_id || data.nationalId || '',
            by: auditLabel,
            added_by: auditLabel,
            created_by: auditLabel,
            created_at: new Date().toISOString(),
            status: data.status || 'فعال',
            date: data.date || new Date().toISOString().split('T')[0],
            subs: 1
        };

        var membership = getMembershipByAny(data.membershipId, data.membershipName);
        var membershipId = membership && membership.id != null ? Number(membership.id) : null;
        if (!membership) {
            return Promise.reject(new Error('يرجى اختيار نوع العضوية.'));
        }

        var dates = resolveSubscriptionDates(data.from, data.to, membership);
        var amounts = resolveSubscriptionAmounts(data, membership);

        return insertWithColumnFallback(SUPABASE.tables.subscribers, rec, ['birthDate', 'birthdate', 'birth_date', 'date_of_birth', 'by', 'added_by', 'created_by', 'created_at', 'city', 'address_details', 'how_known', 'responsible_employee', 'occupation', 'national_id'], { returnRows: true })
            .then(function (rows) {
            var saved = normalizeSubscriberRow(normalizeRows(rows)[0] || rec);
                var fromDate = formatYmd(dates.fromDate);
                var toDate = formatYmd(dates.toDate);
                var subscriptionRec = {
                    subscriber_id: saved.id,
                    subscriber_name: saved.name,
                    membership_id: membershipId,
                    membership_name: String(membership.name || getMembershipNameById(membershipId) || ''),
                    from_date: fromDate,
                    to_date: toDate,
                    fee: amounts.fee,
                    paid: amounts.paid,
                    status: 'فعال',
                    by: auditLabel,
                    added_by: auditLabel,
                    created_by: auditLabel,
                    created_at: new Date().toISOString()
                };

                var totalVisits = data.total_visits != null ? Math.max(0, Number(data.total_visits) || 0) : Math.max(0, Number(membership && (membership.visits_count != null ? membership.visits_count : membership.allowed_visits) || 0));
                subscriptionRec.total_visits = totalVisits;
                subscriptionRec.remaining_visits = totalVisits;
                subscriptionRec.used_visits = 0;

                return insertWithColumnFallback(SUPABASE.tables.subscriptions, subscriptionRec, ['by', 'added_by', 'created_by', 'created_at', 'total_visits', 'remaining_visits', 'used_visits'], { returnRows: true })
                    .then(function (subscrRows) {
                        var createdSubscr = normalizeRows(subscrRows)[0];
                        var subscrId = createdSubscr ? createdSubscr.id : null;
                        if (amounts.paid > 0) {
                            var payRec = {
                                subId: saved.id,
                                subscription_id: subscrId,
                                name: saved.name,
                                source: 'إشتراك',
                                desc: '(' + fromDate + ' - ' + toDate + ')',
                                amount: amounts.paid,
                                type: data.payMethod || 'نقدي',
                                bank: data.bank || 'بدون بنك',
                                payment_type: data.paymentType || 'أول مرة',
                                moveType: 'دائن',
                                date: new Date().toISOString().replace('T', ' ').substring(0, 19),
                                by: getAuditActorLabel()
                            };
                            return API.addPayment(payRec);
                        }
                        return [];
                    })
                    .then(function () {
                        return Promise.all([API.getSubscriptions(), API.getSubscribers(), API.getPayments()]).then(function () { return saved; });
                    });
            });
    },
    deleteSubscriber: function (id) {
        return supabaseRequest('DELETE', SUPABASE.tables.subscribers, '&id=eq.' + encodeURIComponent(id), null, { returnRows: true })
            .then(function (rows) {
                ensureDeleteAffected(rows, 'المشترك');
                DATA.subscribers = DATA.subscribers.filter(function (s) { return String(s.id) !== String(id); });
                return { success: true };
            });
    },
    updateSubscriber: function (id, data) {
        var payload = Object.assign({}, data || {});
        var nowIso = new Date().toISOString();
        payload.updated_at = nowIso;
        payload.updatedAt = nowIso;
        if (Object.prototype.hasOwnProperty.call(payload, 'phone')) {
            if (!payload.phone || String(payload.phone).trim() === '') {
                payload.phone = null;
            }
        }
        if (Object.prototype.hasOwnProperty.call(payload, 'birthDate')) {
            var dob = payload.birthDate || null;
            payload.birthDate = dob;
            payload.birthdate = dob;
            payload.birth_date = dob;
            payload.date_of_birth = dob;
        }
        return patchWithColumnFallback(SUPABASE.tables.subscribers, '&id=eq.' + encodeURIComponent(id), payload, ['birthDate', 'birthdate', 'birth_date', 'date_of_birth', 'updated_at', 'updatedAt', 'city', 'address_details', 'how_known', 'responsible_employee', 'occupation', 'national_id'], { returnRows: true })
            .then(function (rows) {
                var saved = normalizeSubscriberRow(normalizeRows(rows)[0] || payload);
                var idx = DATA.subscribers.findIndex(function (x) { return String(x.id) === String(id); });
                if (idx !== -1) DATA.subscribers[idx] = Object.assign({}, DATA.subscribers[idx], saved);
                return saved;
            });
    },

    getCheckins: function (filters) {
        return supabaseRequest('GET', SUPABASE.tables.checkins, toQuery(filters), null, { returnRows: false })
            .then(function (rows) {
                DATA.checkins = normalizeRows(rows).map(normalizeAuditFields);
                return DATA.checkins;
            });
    },
    addCheckin: function (data) {
        var auditLabel = getAuditActorLabel();
        var subscriberId = Number(data && data.subId || 0);
        var membership = getMembershipByAny(data && data.membId, data && data.membership);
        var today = todayDateOnly();
        var sameSubscriberRows = normalizeRows(DATA.subscriptions).filter(function (sub) {
            return String(sub.subscriber_id || sub.subId || '') === String(subscriberId || '');
        });

        sameSubscriberRows.sort(function (a, b) {
            var da = parseDateOnly(a.to_date || a.to || a.subscription_to);
            var db = parseDateOnly(b.to_date || b.to || b.subscription_to);
            return (db ? db.getTime() : 0) - (da ? da.getTime() : 0);
        });

        var matchedMembershipSub = sameSubscriberRows.find(function (sub) {
            var sameMembById = membership && String(sub.membership_id || '') === String(membership.id || '');
            var sameMembByName = membership && normalizeText(sub.membership_name || '') === normalizeText(membership.name || '');
            return sameMembById || sameMembByName;
        }) || null;

        var latestSub = matchedMembershipSub || sameSubscriberRows[0] || null;
        var subDateText = '';
        if (latestSub) {
            var fromText = String(latestSub.from_date || latestSub.from || '').slice(0, 10);
            var toText = String(latestSub.to_date || latestSub.to || '').slice(0, 10);
            subDateText = '(' + fromText + ' - ' + toText + ')';
        }

        var trackableSub = null;
        var hasExplicitSub = false;
        if (data && data.subscriptionId) {
            hasExplicitSub = true;
            var specificSub = sameSubscriberRows.find(function (sub) {
                return String(sub.id) === String(data.subscriptionId);
            });
            if (specificSub) {
                latestSub = specificSub;
                var fromText = String(specificSub.from_date || specificSub.from || '').slice(0, 10);
                var toText = String(specificSub.to_date || specificSub.to || '').slice(0, 10);
                subDateText = '(' + fromText + ' - ' + toText + ')';

                var specMembership = getMembershipByAny(specificSub.membership_id, specificSub.membership_name);
                var isVisitBased = (specificSub.remaining_visits != null)
                    || (specificSub.total_visits != null && Number(specificSub.total_visits) > 0)
                    || (specMembership && (specMembership.allow_visits === true || specMembership.allow_visits === 'true' || Number(specMembership.allow_visits || 0) === 1));
                if (isVisitBased) {
                    trackableSub = specificSub;
                }
            }
        }
        if (!trackableSub && !hasExplicitSub) {
            for (var i = 0; i < sameSubscriberRows.length; i++) {
                var row = sameSubscriberRows[i];
                var fromDate = parseDateOnly(row.from_date || row.from || row.subscription_from);
                var toDate = parseDateOnly(row.to_date || row.to || row.subscription_to);
                var activeNow = fromDate && toDate && fromDate.getTime() <= today.getTime();
                if (activeNow && toDate) {
                    // Grace period: extend end date to 5:00 AM the next day
                    var graceEnd = new Date(toDate.getTime());
                    graceEnd.setDate(graceEnd.getDate() + 1);
                    graceEnd.setHours(5, 0, 0, 0);
                    activeNow = new Date().getTime() <= graceEnd.getTime();
                }
                if (!activeNow) continue;
                var rowMembership = getMembershipByAny(row.membership_id, row.membership_name);
                var allowsVisits = (row.remaining_visits != null && Number(row.remaining_visits) > 0)
                    || (row.total_visits != null && Number(row.total_visits) > 0)
                    || (rowMembership && (rowMembership.allow_visits === true || rowMembership.allow_visits === 'true' || Number(rowMembership.allow_visits || 0) === 1));
                if (!allowsVisits) continue;
                if (membership) {
                    var sameById = String(row.membership_id || '') === String(membership.id || '');
                    var sameByName = normalizeText(row.membership_name || '') === normalizeText(membership.name || '');
                    if (!sameById && !sameByName) continue;
                }
                trackableSub = row;
                break;
            }
        }

        if (trackableSub) {
            var trackMembership = getMembershipByAny(trackableSub.membership_id, trackableSub.membership_name);
            var totalVisits = Number(trackableSub.total_visits != null ? trackableSub.total_visits : (trackMembership && (trackMembership.visits_count != null ? trackMembership.visits_count : trackMembership.allowed_visits) || 0));
            if (totalVisits < 0) totalVisits = 0;
            var remainingVisits = Number(trackableSub.remaining_visits != null ? trackableSub.remaining_visits : totalVisits);
            if (remainingVisits <= 0) {
                return Promise.reject(new Error('لا يمكن تسجيل الدخول: لا توجد زيارات متبقية لهذا الاشتراك.'));
            }
        }

        var rec = {
            name: data.name,
            date: String(data.date || new Date().toISOString().replace('T', ' ').substring(0, 19)),
            subDate: data.subDate || subDateText || '',
            membership: data.membership || '',
            status: 'فعال',
            exit_date: String(data.exit_date || ''),
            by: auditLabel,
            added_by: auditLabel,
            created_by: auditLabel,
            created_at: new Date().toISOString()
        };

        return insertWithColumnFallback(SUPABASE.tables.checkins, rec, ['by', 'added_by', 'created_by', 'created_at', 'exit_date'], { returnRows: true })
            .then(function (rows) {
                var saved = normalizeAuditFields(normalizeRows(rows)[0] || rec);
                DATA.checkins.unshift(saved);
                if (!trackableSub) return saved;

                var currentTotal = Number(trackableSub.total_visits != null ? trackableSub.total_visits : 0);
                var currentRemaining = Number(trackableSub.remaining_visits != null ? trackableSub.remaining_visits : currentTotal);
                var nextRemaining = Math.max(currentRemaining - 1, 0);
                var currentUsed = Number(trackableSub.used_visits != null ? trackableSub.used_visits : (currentTotal - currentRemaining));
                var nextUsed = Math.max(currentUsed + 1, 0);

                return patchWithColumnFallback(
                    SUPABASE.tables.subscriptions,
                    '&id=eq.' + Number(trackableSub.id),
                    {
                        total_visits: currentTotal,
                        remaining_visits: nextRemaining,
                        used_visits: nextUsed
                    },
                    ['total_visits', 'remaining_visits', 'used_visits'],
                    { returnRows: true }
                ).then(function () {
                    return API.getSubscriptions().then(function () {
                        return API.getSubscribers().then(function () {
                            return saved;
                        });
                    });
                }).catch(function () {
                    return saved;
                });
            });
    },
    deleteCheckin: function (id) {
        return supabaseRequest('DELETE', SUPABASE.tables.checkins, '&id=eq.' + encodeURIComponent(id), null, { returnRows: true })
            .then(function (rows) {
                ensureDeleteAffected(rows, 'عملية الدخول');
                DATA.checkins = DATA.checkins.filter(function (c) { return String(c.id) !== String(id); });
                return { success: true };
            });
    },
    updateCheckin: function (id, data) {
        if (id == null || id === '') {
            return Promise.reject(new Error('معرّف الدخول غير صالح.'));
        }

        var payload = {
            name: String(data && data.name || ''),
            date: String(data && data.date || ''),
            subDate: String(data && data.subDate || ''),
            membership: String(data && data.membership || ''),
            status: String(data && data.status || 'فعال'),
            exit_date: String(data && data.exit_date || '')
        };

        return supabaseRequest('PATCH', SUPABASE.tables.checkins, '&id=eq.' + encodeURIComponent(id), payload, { returnRows: true })
            .then(function (rows) {
                var saved = normalizeRows(rows)[0] || payload;
                var idx = DATA.checkins.findIndex(function (c) { return String(c.id) === String(id); });
                if (idx !== -1) DATA.checkins[idx] = Object.assign({}, DATA.checkins[idx], saved);
                return saved;
            });
    },

    getMemberships: function () {
        return supabaseRequest('GET', SUPABASE.tables.memberships, '', null, { returnRows: false })
            .then(function (rows) {
                DATA.membershipTypes = normalizeRows(rows).map(normalizeAuditFields);
                return DATA.membershipTypes;
            });
    },
    addMembership: function (data) {
        var auditMeta = getAuditActorMeta();
        var auditLabel = auditMeta.label;
        var rec = {
            name: data.name,
            price: parseFloat(data.price || 0),
            membership_kind: String(data.membership_kind || 'normal'),
            discount_percent: parseFloat(data.discount_percent || 0),
            badge_icon: String(data.badge_icon || ''),
            membership_preset: String(data.membership_preset || ''),
            months: parseInt(data.months !== undefined && data.months !== null ? data.months : 1, 10),
            extra: parseInt(data.extra || 0, 10),
            allow_visits: data.allow_visits === true || data.allow_visits === 'true',
            visits_count: parseInt(data.visits_count || 0, 10),
            converted_price: parseFloat(data.converted_price || 0),
            description: String(data.description || ''),
            show_for_users: data.show_for_users === true || data.show_for_users === 'true',
            from: data.from || new Date().toISOString().split('T')[0],
            to: data.to || '2030-12-31',
            addDate: new Date().toLocaleTimeString('en-GB') + ' ' + new Date().toISOString().split('T')[0],
            by: auditLabel,
            added_by: auditLabel,
            created_by: auditLabel,
            by_name: auditMeta.username,
            added_by_name: auditMeta.username,
            created_by_name: auditMeta.username,
            by_email: auditMeta.email,
            added_by_email: auditMeta.email,
            created_by_email: auditMeta.email,
            created_at: new Date().toISOString()
        };

        return insertWithColumnFallback(SUPABASE.tables.memberships, rec, ['by', 'added_by', 'created_by', 'by_name', 'added_by_name', 'created_by_name', 'by_email', 'added_by_email', 'created_by_email', 'created_at', 'allow_visits', 'visits_count', 'converted_price', 'description', 'show_for_users'], { returnRows: true })
            .then(function (rows) {
                var saved = normalizeAuditFields(Object.assign({}, rec, normalizeRows(rows)[0] || {}));
                DATA.membershipTypes.unshift(saved);
                return saved;
            });
    },
    deleteMembership: function (id) {
        return supabaseRequest('DELETE', SUPABASE.tables.memberships, '&id=eq.' + encodeURIComponent(id), null, { returnRows: true })
            .then(function (rows) {
                ensureDeleteAffected(rows, 'العضوية');
                DATA.membershipTypes = DATA.membershipTypes.filter(function (m) { return String(m.id) !== String(id); });
                return { success: true };
            });
    },
    updateMembership: function (id, data) {
        var current = normalizeRows(DATA.membershipTypes).find(function (m) { return String(m.id) === String(id); }) || {};
        var auditMeta = getAuditActorMeta();
        var payload = Object.assign({}, data || {}, {
            by: String((data && data.by) || current.by || current.added_by || current.created_by || auditMeta.label),
            added_by: String((data && data.added_by) || current.added_by || current.created_by || current.by || auditMeta.label),
            created_by: String((data && data.created_by) || current.created_by || current.added_by || current.by || auditMeta.label),
            by_name: String((data && data.by_name) || current.by_name || current.added_by_name || current.created_by_name || auditMeta.username),
            added_by_name: String((data && data.added_by_name) || current.added_by_name || current.created_by_name || current.by_name || auditMeta.username),
            created_by_name: String((data && data.created_by_name) || current.created_by_name || current.added_by_name || current.by_name || auditMeta.username),
            by_email: String((data && data.by_email) || current.by_email || current.added_by_email || current.created_by_email || auditMeta.email).toLowerCase(),
            added_by_email: String((data && data.added_by_email) || current.added_by_email || current.created_by_email || current.by_email || auditMeta.email).toLowerCase(),
            created_by_email: String((data && data.created_by_email) || current.created_by_email || current.added_by_email || current.by_email || auditMeta.email).toLowerCase()
        });
        return patchWithColumnFallback(SUPABASE.tables.memberships, '&id=eq.' + encodeURIComponent(id), payload, ['allow_visits', 'visits_count', 'converted_price', 'description', 'show_for_users', 'by', 'added_by', 'created_by', 'by_name', 'added_by_name', 'created_by_name', 'by_email', 'added_by_email', 'created_by_email'], { returnRows: true })
            .then(function (rows) {
                var saved = normalizeAuditFields(Object.assign({}, payload, normalizeRows(rows)[0] || {}));
                var idx = DATA.membershipTypes.findIndex(function (m) { return String(m.id) === String(id); });
                if (idx !== -1) DATA.membershipTypes[idx] = Object.assign({}, DATA.membershipTypes[idx], saved);
                return saved;
            });
    },

    getExpenses: function () {
        return supabaseRequest('GET', SUPABASE.tables.expenses, '', null, { returnRows: false })
            .then(function (rows) {
                var normalized = normalizeRows(rows).map(normalizeAuditFields);
                var auditMeta = getAuditActorMeta();
                var fallbackLabel = String(auditMeta.label || '').trim() || (String(auditMeta.username || '').trim() + ' (' + String(auditMeta.email || '').trim().toLowerCase() + ')');
                var fallbackName = String(auditMeta.username || '').trim() || 'System';
                var fallbackEmail = String(auditMeta.email || '').trim().toLowerCase() || 'system';

                var repairPromises = normalized.map(function (row) {
                    var needsBy = !String(row.by || row.added_by || row.created_by || '').trim();
                    var needsName = !String(row.by_name || row.added_by_name || row.created_by_name || '').trim();
                    var needsEmail = !String(row.by_email || row.added_by_email || row.created_by_email || '').trim();
                    var typeText = String(row.expense_type || row.type || '').trim();
                    var isRecurring = typeText === 'يومي' || typeText === 'شهري' || typeText === 'سنوي';
                    var dueDate = parseDateOnly(row.next_due_date || '');
                    var isPaid = normalizeExpensePaymentStatus(row.payment_status || row.status || (row.paid_at ? 'مدفوع' : 'غير مدفوع')) === 'مدفوع';
                    var shouldResetRecurring = !!(isRecurring && isPaid && dueDate && dueDate.getTime() <= todayDateOnly().getTime());

                    if (!needsBy && !needsName && !needsEmail && !shouldResetRecurring) return null;
                    if (row.id == null || row.id === '') return null;

                    var payload = {
                        by: String(row.by || row.added_by || row.created_by || fallbackLabel),
                        added_by: String(row.added_by || row.created_by || row.by || fallbackLabel),
                        created_by: String(row.created_by || row.added_by || row.by || fallbackLabel),
                        by_name: String(row.by_name || row.added_by_name || row.created_by_name || fallbackName),
                        added_by_name: String(row.added_by_name || row.created_by_name || row.by_name || fallbackName),
                        created_by_name: String(row.created_by_name || row.added_by_name || row.by_name || fallbackName),
                        by_email: String(row.by_email || row.added_by_email || row.created_by_email || fallbackEmail).toLowerCase(),
                        added_by_email: String(row.added_by_email || row.created_by_email || row.by_email || fallbackEmail).toLowerCase(),
                        created_by_email: String(row.created_by_email || row.added_by_email || row.by_email || fallbackEmail).toLowerCase()
                    };

                    if (shouldResetRecurring) {
                        payload.payment_status = 'غير مدفوع';
                        payload.status = 'غير مدفوع';
                        payload.paid_at = null;
                    }

                    return patchWithColumnFallback(
                        SUPABASE.tables.expenses,
                        '&id=eq.' + encodeURIComponent(row.id),
                        payload,
                        ['by', 'added_by', 'created_by', 'by_name', 'added_by_name', 'created_by_name', 'by_email', 'added_by_email', 'created_by_email', 'payment_status', 'status', 'paid_at'],
                        { returnRows: true }
                    ).then(function (updatedRows) {
                        return normalizeAuditFields(Object.assign({}, row, payload, normalizeRows(updatedRows)[0] || {}));
                    }).catch(function () {
                        return normalizeAuditFields(Object.assign({}, row, payload));
                    });
                }).filter(function (x) { return !!x; });

                if (!repairPromises.length) {
                    DATA.expenses = normalized;
                    return DATA.expenses;
                }

                return Promise.all(repairPromises).then(function (repairedRows) {
                    var repairedMap = {};
                    repairedRows.forEach(function (r) {
                        repairedMap[String(r.id)] = r;
                    });
                    DATA.expenses = normalized.map(function (row) {
                        var key = String(row.id);
                        return repairedMap[key] ? Object.assign({}, row, repairedMap[key]) : row;
                    });
                    return DATA.expenses;
                });
            });
    },
    addExpense: function (data) {
        var auditMeta = getRequiredAuditActorMeta();
        var auditLabel = auditMeta.label;
        var paymentStatus = normalizeExpensePaymentStatus(data.payment_status || data.status || (data.paid ? 'مدفوع' : 'غير مدفوع'));
        var paidAtValue = data.paid_at || data.paidAt || '';
        if (paymentStatus === 'مدفوع' && !paidAtValue) paidAtValue = new Date().toISOString();
        var baseDate = parseDateOnly(paidAtValue || data.date || new Date().toISOString().split('T')[0]) || todayDateOnly();
        var safeDate = toDateOnlyText(data.date || new Date().toISOString().split('T')[0]) || formatYmd(todayDateOnly());
        var safePaidAt = paymentStatus === 'مدفوع' ? (toDateOnlyText(paidAtValue || safeDate) || safeDate) : null;
        var safeNextDue = toDateOnlyText(getExpenseNextDueDate(data.expense_type || data.type || 'يومي', baseDate));
        var rec = {
            name: data.name,
            amount: parseFloat(data.amount || 0),
            date: safeDate,
            category: data.category || '',
            expense_type: data.expense_type || data.type || 'يومي',
            description: data.description || data.desc || '',
            payment_status: paymentStatus,
            status: paymentStatus,
            paid_at: safePaidAt,
            next_due_date: safeNextDue || null,
            by: auditLabel,
            added_by: auditLabel,
            created_by: auditLabel,
            by_name: auditMeta.username,
            added_by_name: auditMeta.username,
            created_by_name: auditMeta.username,
            by_email: auditMeta.email,
            added_by_email: auditMeta.email,
            created_by_email: auditMeta.email,
            created_at: new Date().toISOString(),
            addDate: new Date().toLocaleTimeString('en-GB') + ' ' + new Date().toISOString().split('T')[0]
        };

        return insertWithColumnFallback(SUPABASE.tables.expenses, rec, ['by', 'added_by', 'created_by', 'by_name', 'added_by_name', 'created_by_name', 'by_email', 'added_by_email', 'created_by_email', 'created_at', 'expense_type', 'description', 'payment_status', 'status', 'paid_at', 'next_due_date'], { returnRows: true })
            .then(function (rows) {
                var saved = normalizeAuditFields(Object.assign({}, rec, normalizeRows(rows)[0] || {}));
                DATA.expenses.unshift(saved);
                return saved;
            });
    },
    deleteExpense: function (id) {
        if (id == null || id === '') {
            return Promise.reject(new Error('معرّف المصروف غير صالح.'));
        }

        return supabaseRequest('DELETE', SUPABASE.tables.expenses, '&id=eq.' + encodeURIComponent(id), null, { returnRows: true })
            .then(function (rows) {
                ensureDeleteAffected(rows, 'المصروف');
                DATA.expenses = DATA.expenses.filter(function (x) { return String(x.id) !== String(id); });
                return { success: true };
            });
    },
    updateExpense: function (id, data) {
        if (id == null || id === '') {
            return Promise.reject(new Error('معرّف المصروف غير صالح.'));
        }

        var current = normalizeRows(DATA.expenses).find(function (x) { return String(x.id) === String(id); }) || {};
        var auditMeta = getRequiredAuditActorMeta();
        var payload = Object.assign({}, data || {});
        if (Object.prototype.hasOwnProperty.call(payload, 'amount')) {
            payload.amount = Number(payload.amount || 0);
        }
        if (Object.prototype.hasOwnProperty.call(payload, 'date')) {
            var safePayloadDate = toDateOnlyText(payload.date);
            if (safePayloadDate) payload.date = safePayloadDate;
            else delete payload.date;
        }
        if (Object.prototype.hasOwnProperty.call(payload, 'description') && !Object.prototype.hasOwnProperty.call(payload, 'desc')) {
            payload.desc = payload.description;
        }
        if (Object.prototype.hasOwnProperty.call(payload, 'expense_type') && !Object.prototype.hasOwnProperty.call(payload, 'type')) {
            payload.type = payload.expense_type;
        }

        var effectiveType = String(payload.expense_type || payload.type || current.expense_type || current.type || 'يومي');
        var hasStatus = Object.prototype.hasOwnProperty.call(payload, 'payment_status') || Object.prototype.hasOwnProperty.call(payload, 'status') || Object.prototype.hasOwnProperty.call(payload, 'paid_at') || Object.prototype.hasOwnProperty.call(payload, 'paidAt');
        var nextStatus = normalizeExpensePaymentStatus(payload.payment_status || payload.status || current.payment_status || current.status || (current.paid_at ? 'مدفوع' : 'غير مدفوع'));
        if (hasStatus) {
            payload.payment_status = nextStatus;
            payload.status = nextStatus;
            if (nextStatus === 'مدفوع') {
                var paidAtDate = toDateOnlyText(payload.paid_at || payload.paidAt || current.paid_at || new Date().toISOString()) || formatYmd(todayDateOnly());
                payload.paid_at = paidAtDate;
                payload.next_due_date = toDateOnlyText(getExpenseNextDueDate(effectiveType, parseDateOnly(paidAtDate) || todayDateOnly())) || null;
            } else {
                payload.paid_at = null;
                var dueDate = toDateOnlyText(payload.next_due_date || current.next_due_date || '');
                payload.next_due_date = dueDate || null;
            }
        }

        payload.by = String(payload.by || current.by || current.added_by || current.created_by || auditMeta.label);
        payload.added_by = String(payload.added_by || current.added_by || current.created_by || current.by || auditMeta.label);
        payload.created_by = String(payload.created_by || current.created_by || current.added_by || current.by || auditMeta.label);
        payload.by_name = String(payload.by_name || current.by_name || current.added_by_name || current.created_by_name || auditMeta.username);
        payload.added_by_name = String(payload.added_by_name || current.added_by_name || current.created_by_name || current.by_name || auditMeta.username);
        payload.created_by_name = String(payload.created_by_name || current.created_by_name || current.added_by_name || current.by_name || auditMeta.username);
        payload.by_email = String(payload.by_email || current.by_email || current.added_by_email || current.created_by_email || auditMeta.email).toLowerCase();
        payload.added_by_email = String(payload.added_by_email || current.added_by_email || current.created_by_email || current.by_email || auditMeta.email).toLowerCase();
        payload.created_by_email = String(payload.created_by_email || current.created_by_email || current.added_by_email || current.by_email || auditMeta.email).toLowerCase();

        return patchWithColumnFallback(SUPABASE.tables.expenses, '&id=eq.' + encodeURIComponent(id), payload, ['expense_type', 'description', 'desc', 'type', 'payment_status', 'status', 'paid_at', 'next_due_date', 'by', 'added_by', 'created_by', 'by_name', 'added_by_name', 'created_by_name', 'by_email', 'added_by_email', 'created_by_email'], { returnRows: true })
            .then(function (rows) {
                var saved = normalizeAuditFields(Object.assign({}, payload, normalizeRows(rows)[0] || {}));
                var idx = DATA.expenses.findIndex(function (x) { return String(x.id) === String(id); });
                if (idx !== -1) DATA.expenses[idx] = Object.assign({}, DATA.expenses[idx], saved);
                return saved;
            });
    },

    getEmployees: function () {
        return supabaseRequest('GET', SUPABASE.tables.employees, '', null, { returnRows: false })
            .then(function (rows) {
                var normalizedEmployees = normalizeRows(rows).map(normalizeEmployeeRow);
                return getEmployeeSalarySnapshotMap().then(function (salaryMap) {
                    DATA.employees = normalizedEmployees.map(function (emp) {
                        var idKey = String(emp.id || '').trim();
                        if (!idKey) return emp;
                        if (!Object.prototype.hasOwnProperty.call(salaryMap, idKey)) return emp;
                        var salaryValue = toMoney(salaryMap[idKey]);
                        return Object.assign({}, emp, {
                            salary: salaryValue,
                            monthly_salary: salaryValue,
                            salary_amount: salaryValue
                        });
                    });
                    return DATA.employees;
                });
            });
    },
    addEmployee: function (data) {
        var auditLabel = getAuditActorLabel();
        var email = normalizeUserEmail(data.email || '');
        var password = String(data.password || '').trim();
        if (!email || email.indexOf('@') === -1) {
            return Promise.reject(new Error('يرجى إدخال بريد إلكتروني صالح للموظف.'));
        }
        if (password.length < 6) {
            return Promise.reject(new Error('كلمة مرور الموظف يجب أن تكون 6 أحرف على الأقل.'));
        }
        var duplicateEmployeeEmail = normalizeRows(DATA.employees).some(function (emp) {
            return normalizeUserEmail(emp.email) === email;
        });
        if (duplicateEmployeeEmail) {
            return Promise.reject(new Error('البريد الإلكتروني مستخدم لموظف آخر.'));
        }
        var salaryValue = toNumberLoose(data.salary);
        var rec = {
            name: data.name,
            phone: data.phone || '',
            email: email,
            role: data.role || '',
            shiftType: data.shiftType || '',
            job_title: data.job_title || '',
            salary: salaryValue,
            monthly_salary: salaryValue,
            salary_amount: salaryValue,
            by: auditLabel,
            added_by: auditLabel,
            created_by: auditLabel,
            created_at: new Date().toISOString(),
            addDate: new Date().toLocaleTimeString('en-GB') + ' ' + new Date().toISOString().split('T')[0],
            lastLogin: ''
        };

        return insertWithColumnFallback(SUPABASE.tables.employees, rec, ['salary', 'monthly_salary', 'salary_amount', 'by', 'added_by', 'created_by', 'created_at'], { returnRows: true })
            .then(function (rows) {
                var saved = normalizeEmployeeRow(normalizeRows(rows)[0] || rec);
                DATA.employees.unshift(saved);
                return upsertEmployeeSalarySnapshot(saved.id, salaryValue, 'initial salary').then(function () {
                    return upsertEmployeeUserAccount({
                        name: saved.name || rec.name,
                        email: saved.email || rec.email,
                        role: saved.role || rec.role || 'staff'
                    }, password).then(function () {
                        return saved;
                    });
                });
            });
    },
    deleteEmployee: function (id) {
        return supabaseRequest('DELETE', SUPABASE.tables.employees, '&id=eq.' + encodeURIComponent(id), null, { returnRows: true })
            .then(function (rows) {
                ensureDeleteAffected(rows, 'الموظف');
                DATA.employees = DATA.employees.filter(function (e) { return String(e.id) !== String(id); });
                return { success: true };
            });
    },
    updateEmployee: function (id, data) {
        var payload = Object.assign({}, data || {});
        if (Object.prototype.hasOwnProperty.call(payload, 'email')) {
            var normalizedEmail = normalizeUserEmail(payload.email || '');
            if (!normalizedEmail || normalizedEmail.indexOf('@') === -1) {
                return Promise.reject(new Error('يرجى إدخال بريد إلكتروني صالح للموظف.'));
            }
            var duplicateEmployeeEmail = normalizeRows(DATA.employees).some(function (emp) {
                return String(emp.id) !== String(id) && normalizeUserEmail(emp.email) === normalizedEmail;
            });
            if (duplicateEmployeeEmail) {
                return Promise.reject(new Error('البريد الإلكتروني مستخدم لموظف آخر.'));
            }
            payload.email = normalizedEmail;
        }
        if (Object.prototype.hasOwnProperty.call(payload, 'salary')) {
            var salaryValue = toNumberLoose(payload.salary);
            payload.salary = salaryValue;
            payload.monthly_salary = salaryValue;
            payload.salary_amount = salaryValue;
        }
        return patchWithColumnFallback(SUPABASE.tables.employees, '&id=eq.' + encodeURIComponent(id), payload, ['salary', 'monthly_salary', 'salary_amount'], { returnRows: true })
            .then(function (rows) {
                var saved = normalizeEmployeeRow(normalizeRows(rows)[0] || payload);
                var idx = DATA.employees.findIndex(function (x) { return String(x.id) === String(id); });
                if (idx !== -1) DATA.employees[idx] = Object.assign({}, DATA.employees[idx], saved);
                var salaryToStore = Object.prototype.hasOwnProperty.call(payload, 'salary') ? payload.salary : saved.salary;
                return upsertEmployeeSalarySnapshot(id, salaryToStore, 'salary update').then(function () {
                    return upsertEmployeeUserAccount({
                        name: saved.name || payload.name,
                        email: saved.email || payload.email,
                        role: saved.role || payload.role || 'staff'
                    }, null).then(function () {
                        return saved;
                    });
                });
            });
    },

    updateEmployeeLogin: function (employeeId, password) {
        var pass = String(password || '').trim();
        if (pass.length < 6) {
            return Promise.reject(new Error('كلمة المرور يجب أن تكون 6 أحرف على الأقل.'));
        }

        var employee = normalizeRows(DATA.employees).find(function (e) {
            return String(e.id) === String(employeeId);
        }) || null;

        if (!employee) {
            return Promise.reject(new Error('تعذر العثور على الموظف.'));
        }

        var email = normalizeUserEmail(employee.email || '');
        if (!email || email.indexOf('@') === -1) {
            return Promise.reject(new Error('يرجى إدخال بريد إلكتروني صالح للموظف قبل تعيين كلمة المرور.'));
        }

        return upsertEmployeeUserAccount({
            name: employee.name || email,
            email: email,
            role: employee.role || 'staff'
        }, pass).then(function (userRec) {
            if (!userRec) {
                throw new Error('تعذر حفظ بيانات دخول الموظف.');
            }
            return { success: true };
        });
    },

    getPayments: function (filters) {
        return supabaseRequest('GET', SUPABASE.tables.payments, toQuery(filters), null, { returnRows: false })
            .then(function (rows) {
                DATA.payments = normalizeRows(rows).map(normalizePaymentRow);
                return DATA.payments;
            });
    },
    addPayment: function (data) {
        var rec = {
            subId: data.subId != null ? data.subId : null,
            subscription_id: data.subscription_id != null ? data.subscription_id : null,
            name: data.name || '',
            source: data.source || '',
            desc: data.desc || '',
            amount: Number(data.amount || 0),
            type: data.type || 'نقدي',
            bank: data.bank || 'بدون بنك',
            payment_type: data.payment_type || '',
            moveType: data.moveType || 'دائن',
            date: data.date || new Date().toISOString().replace('T', ' ').substring(0, 19),
            by: data.by || getAuditActorLabel()
        };
        var payload = Object.assign({}, rec, {
            subid: rec.subId,
            subscriber_id: rec.subId,
            description: rec.desc,
            movetype: rec.moveType,
            move_type: rec.moveType,
            paymentType: rec.payment_type
        });
        
        var paymentPrm = insertWithColumnFallback(SUPABASE.tables.payments, payload, ['subId', 'subid', 'subscriber_id', 'subscription_id', 'desc', 'description', 'moveType', 'movetype', 'move_type', 'payment_type', 'paymentType', 'bank', 'type', 'source', 'by', 'added_by', 'created_by', 'created_at'], { returnRows: true });
        
        if (rec.subscription_id && rec.amount > 0 && rec.moveType === 'دائن') {
            var subIdToPatch = String(rec.subscription_id);
            var amountToPatch = rec.amount;
            var existingSub = (DATA.subscriptions || []).find(function(s) { return String(s.id) === subIdToPatch; });
            if (existingSub) {
                var nextPaid = Math.max(Number(existingSub.paid || 0) + amountToPatch, 0);
                paymentPrm = paymentPrm.then(function(paymentRows) {
                    return supabaseRequest('PATCH', SUPABASE.tables.subscriptions, '&id=eq.' + encodeURIComponent(subIdToPatch), { paid: nextPaid }, { returnRows: true })
                        .then(function() { return API.getSubscriptions(); })
                        .then(function() { return paymentRows; });
                });
            }
        }
        
        return paymentPrm.then(function (rows) {
            var saved = normalizePaymentRow(normalizeRows(rows)[0] || rec);
            DATA.payments.unshift(saved);
            return saved;
        });
    },

    deletePayment: function (id, restoreDebt) {
        if (restoreDebt === undefined) restoreDebt = true;
        return API.getPayments().then(function (payments) {
            var p = payments.find(function (x) { return String(x.id) === String(id); });
            if (!p) throw new Error('الدفعة غير موجودة.');
            
            var nextPrm = Promise.resolve();
            if (p.subscription_id && restoreDebt) {
                nextPrm = API.getSubscriptions().then(function (subs) {
                    var s = subs.find(function (x) { return String(x.id) === String(p.subscription_id); });
                    if (s) {
                        var nextPaid = Math.max(Number(s.paid || 0) - Number(p.amount || 0), 0);
                        return supabaseRequest('PATCH', SUPABASE.tables.subscriptions, '&id=eq.' + encodeURIComponent(s.id), { paid: nextPaid });
                    }
                });
            }
            
            return nextPrm.then(function () {
                return supabaseRequest('DELETE', SUPABASE.tables.payments, '&id=eq.' + encodeURIComponent(id), null, { returnRows: true })
                    .then(function () {
                        DATA.payments = DATA.payments.filter(function (x) { return String(x.id) !== String(id); });
                        return Promise.all([API.getSubscriptions(), API.getSubscribers(), API.getPayments()]);
                    });
            });
        });
    },

    updatePayment: function (id, data) {
        return API.getPayments().then(function (payments) {
            var p = payments.find(function (x) { return String(x.id) === String(id); });
            if (!p) throw new Error('الدفعة غير موجودة.');
            
            var diff = Number(data.amount || 0) - Number(p.amount || 0);
            var nextPrm = Promise.resolve();
            
            if (p.subscription_id && diff !== 0) {
                nextPrm = API.getSubscriptions().then(function (subs) {
                    var s = subs.find(function (x) { return String(x.id) === String(p.subscription_id); });
                    if (s) {
                        var nextPaid = Math.max(Number(s.paid || 0) + diff, 0);
                        return supabaseRequest('PATCH', SUPABASE.tables.subscriptions, '&id=eq.' + encodeURIComponent(s.id), { paid: nextPaid });
                    }
                });
            }
            
            return nextPrm.then(function () {
                var payload = {
                    amount: Number(data.amount || 0),
                    type: data.type || p.type,
                    bank: data.bank || p.bank,
                    date: data.date || p.date
                };
                return supabaseRequest('PATCH', SUPABASE.tables.payments, '&id=eq.' + encodeURIComponent(id), payload, { returnRows: true })
                    .then(function () {
                        return Promise.all([API.getSubscriptions(), API.getSubscribers(), API.getPayments()]);
                    });
            });
        });
    },

    getSubscriptions: function (filters) {
        return supabaseRequest('GET', SUPABASE.tables.subscriptions, toQuery(filters), null, { returnRows: false })
            .then(function (rows) {
                DATA.subscriptions = normalizeRows(rows).map(normalizeAuditFields);
                applySubscriberStateFromSubscriptions();
                return DATA.subscriptions;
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

    getUsers: function () {
        return supabaseRequest('GET', SUPABASE.tables.users, '', null, { returnRows: false })
            .then(function (rows) {
                DATA.users = usersFromRows(rows);
                return DATA.users;
            });
    },
    ensureSuperuser: function () {
        return API.getUsers().then(function (users) {
            var email = normalizeUserEmail(SUPERUSER_EMAIL);
            var found = users.find(function (u) { return normalizeUserEmail(u.email) === email; });

            if (!found) {
                // If not found, we can't create it with a hardcoded password anymore.
                // But it should have been created by the DB setup script.
                console.warn('Superuser account not found in database.');
                return users;
            }

            if (found.role !== 'superuser' || found.status !== 'active') {
                return supabaseRequest(
                    'PATCH',
                    SUPABASE.tables.users,
                    '&id=eq.' + encodeURIComponent(found.id),
                    { role: 'superuser', status: 'active' },
                    { returnRows: false }
                ).then(function () {
                    return API.getUsers();
                });
            }

            return users;
        }).catch(function () {
            return [];
        });
    },
    createUser: function (data) {
        var currentUser = state && state.currentUser ? state.currentUser : null;
        if (!currentUser || String(currentUser.role || '').toLowerCase() !== 'superuser') {
            return Promise.reject(new Error('فقط المشرف العام يمكنه إنشاء مستخدمين.'));
        }

        var email = normalizeUserEmail(data && data.email);
        var password = String(data && data.password || '');
        if (!email || email.indexOf('@') === -1) {
            return Promise.reject(new Error('البريد الإلكتروني غير صالح.'));
        }
        if (!password || password.length < 6) {
            return Promise.reject(new Error('كلمة المرور يجب أن تكون 6 أحرف على الأقل.'));
        }

        return API.getUsers().then(function (users) {
            var exists = users.some(function (u) { return normalizeUserEmail(u.email) === email; });
            if (exists) {
                throw new Error('البريد الإلكتروني مستخدم بالفعل.');
            }

            var rec = {
                name: String(data.name || email),
                email: email,
                password: hashPassword(password),
                role: String(data.role || 'staff').toLowerCase(),
                status: String(data.status || 'active').toLowerCase(),
                createdAt: new Date().toISOString(),
                lastLogin: ''
            };

            return supabaseRequest('POST', SUPABASE.tables.users, '', rec, { returnRows: true })
                .then(function () {
                    return API.getUsers();
                });
        });
    },
    deleteUser: function (id) {
        var currentUser = state && state.currentUser ? state.currentUser : null;
        if (!currentUser || String(currentUser.role || '').toLowerCase() !== 'superuser') {
            return Promise.reject(new Error('فقط المشرف العام يمكنه حذف المستخدمين.'));
        }

        return API.getUsers().then(function (users) {
            var target = users.find(function (u) { return String(u.id) === String(id); });
            if (!target) {
                throw new Error('المستخدم غير موجود.');
            }
            if (normalizeUserEmail(target.email) === SUPERUSER_EMAIL) {
                throw new Error('لا يمكن حذف حساب المشرف العام.');
            }

            return supabaseRequest('DELETE', SUPABASE.tables.users, '&id=eq.' + encodeURIComponent(id), null, { returnRows: true })
                .then(function (rows) {
                    ensureDeleteAffected(rows, 'المستخدم');
                    DATA.users = DATA.users.filter(function (u) { return String(u.id) !== String(id); });
                    return { success: true };
                });
        });
    },
    updateUserPassword: function (userId, newPassword) {
        return supabaseRequest('PATCH', SUPABASE.tables.users, '&id=eq.' + encodeURIComponent(userId), {
            password: hashPassword(newPassword)
        }, { returnRows: true }).then(function () {
            return { success: true };
        });
    },
    validateSessionUser: function (sessionUser) {
        if (!sessionUser || !sessionUser.email) return Promise.resolve(null);

        if (String(sessionUser.source || '').toLowerCase() === 'supabase-auth') {
            return Promise.resolve({
                id: sessionUser.id,
                name: String(sessionUser.name || sessionUser.email || ''),
                email: normalizeUserEmail(sessionUser.email),
                role: String(sessionUser.role || 'staff').toLowerCase(),
                status: String(sessionUser.status || 'active').toLowerCase(),
                createdAt: String(sessionUser.createdAt || ''),
                lastLogin: String(sessionUser.lastLogin || ''),
                source: 'supabase-auth'
            });
        }

        return API.getUsers().then(function (users) {
            var email = normalizeUserEmail(sessionUser.email);
            var found = users.find(function (u) { return normalizeUserEmail(u.email) === email; });
            if (!found || found.status === 'frozen') return null;
            return toPublicUser(found);
        });
    },
    login: function (email, password) {
        var normalizedEmail = normalizeUserEmail(email);
        var pass = String(password || '').trim();

        if (!normalizedEmail || !pass) {
            return Promise.reject(new Error('يرجى إدخال البريد الإلكتروني وكلمة المرور.'));
        }

        return API.ensureSuperuser().then(function () {
            return API.getUsers();
        }).then(function (users) {
            var found = users.find(function (u) {
                return normalizeUserEmail(u.email) === normalizedEmail && verifyPassword(pass, String(u.password || ''));
            });

            if (!found) {
                throw new Error('البريد الإلكتروني أو كلمة المرور غير صحيحة.');
            }
            if (found.status === 'frozen') {
                throw new Error('هذا الحساب مجمّد.');
            }

            var loginTime = new Date().toISOString();
            return supabaseRequest(
                'PATCH',
                SUPABASE.tables.users,
                '&id=eq.' + encodeURIComponent(found.id),
                { lastLogin: loginTime },
                { returnRows: false }
            ).catch(function () {
                return [];
            }).then(function () {
                found.lastLogin = loginTime;
                return { success: true, user: toPublicUser(found) };
            });
        });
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
        var auditLabel = getAuditActorLabel();
        var subId = Number(data.subId || 0);
        var subscriber = normalizeRows(DATA.subscribers).find(function (s) { return String(s.id) === String(subId); });
        var membership = getMembershipByAny(data.membId, data.membershipName);
        var membershipId = membership && membership.id != null ? Number(membership.id) : null;
        if (!membership) {
            return Promise.reject(new Error('يرجى اختيار نوع العضوية.'));
        }
        var dates = resolveSubscriptionDates(data.from, data.to, membership);
        var fromDate = formatYmd(dates.fromDate);
        var toDate = formatYmd(dates.toDate);
        var amounts = resolveSubscriptionAmounts(data, membership);

        var subscriptionRec = {
            subscriber_id: subId,
            subscriber_name: subscriber ? String(subscriber.name || '') : '',
            membership_id: membershipId,
            membership_name: String(membership.name || getMembershipNameById(membershipId) || ''),
            from_date: fromDate,
            to_date: toDate,
            fee: amounts.fee,
            paid: amounts.paid,
            status: 'فعال',
            by: auditLabel,
            added_by: auditLabel,
            created_by: auditLabel,
            created_at: new Date().toISOString()
        };

        var totalVisits = data.total_visits != null ? Math.max(0, Number(data.total_visits) || 0) : Math.max(0, Number(membership && (membership.visits_count != null ? membership.visits_count : membership.allowed_visits) || 0));
        subscriptionRec.total_visits = totalVisits;
        subscriptionRec.remaining_visits = totalVisits;
        subscriptionRec.used_visits = 0;

        var rec = {
            subId: subId,
            name: subscriber ? String(subscriber.name || '') : '',
            source: 'إشتراك',
            desc: '(' + String(fromDate || '') + ' - ' + String(toDate || '') + ')',
            amount: amounts.paid,
            type: data.payMethod || 'نقدي',
            bank: data.bank || 'بدون بنك',
            payment_type: data.paymentType || 'تجديد',
            moveType: 'دائن',
            date: new Date().toISOString().replace('T', ' ').substring(0, 19),
            by: auditLabel
        };

        return insertWithColumnFallback(SUPABASE.tables.subscriptions, subscriptionRec, ['by', 'added_by', 'created_by', 'created_at', 'total_visits', 'remaining_visits', 'used_visits'], { returnRows: true })
            .then(function (subscrRows) {
                var createdSubscr = normalizeRows(subscrRows)[0];
                var subscrId = createdSubscr ? createdSubscr.id : null;
                if (amounts.paid > 0) {
                    rec.subscription_id = subscrId;
                    return API.addPayment(rec);
                }
                return [];
            })
            .then(function () {
                return Promise.all([API.getSubscriptions(), API.getSubscribers(), API.getPayments()]).then(function () {
                    return { success: true, message: 'تم تجديد الاشتراك بنجاح' };
                });
            });
    },
    addSubscription: function (data) {
        return API.renewSubscription(data || {});
    },
    updateSubscriptionDebt: function (subscriptionId, data) {
        var idNum = Number(subscriptionId || 0);
        if (!idNum) {
            return Promise.reject(new Error('معرف الاشتراك غير صالح'));
        }

        var fee = Number(data && data.fee != null ? data.fee : 0);
        var paid = Number(data && data.paid != null ? data.paid : 0);
        if (fee < 0 || paid < 0) {
            return Promise.reject(new Error('القيم لا يمكن أن تكون سالبة'));
        }

        return supabaseRequest('PATCH', SUPABASE.tables.subscriptions, '&id=eq.' + idNum, {
            fee: fee,
            paid: paid
        }, { returnRows: true }).then(function () {
            return Promise.all([API.getSubscriptions(), API.getSubscribers()]).then(function () {
                return { success: true };
            });
        });
    },
    updateSubscriptionRecord: function (subscriptionId, data) {
        var idNum = Number(subscriptionId || 0);
        if (!idNum) {
            return Promise.reject(new Error('معرف الاشتراك غير صالح'));
        }

        var membership = getMembershipByAny(data.membId, data.membershipName);
        if (!membership) {
            return Promise.reject(new Error('يرجى اختيار نوع العضوية.'));
        }

        var dates = resolveSubscriptionDates(data.from, data.to, membership);
        var amounts = resolveSubscriptionAmounts(data, membership);
        var payload = {
            membership_id: Number(membership.id),
            membership_name: String(membership.name || ''),
            from_date: formatYmd(dates.fromDate),
            to_date: formatYmd(dates.toDate),
            fee: amounts.fee,
            paid: amounts.paid,
            status: data.status || 'فعال'
        };
        var membershipAllowsVisits = (membership.allow_visits === true || membership.allow_visits === 'true' || Number(membership.allow_visits || 0) === 1);
        if (!membershipAllowsVisits) {
            payload.total_visits = null;
            payload.remaining_visits = null;
            payload.used_visits = null;
        }
        if (data.total_visits != null) {
            payload.total_visits = Math.max(0, Number(data.total_visits) || 0);
        }
        if (data.remaining_visits != null) {
            payload.remaining_visits = Math.max(0, Number(data.remaining_visits) || 0);
        }
        if (membershipAllowsVisits && (payload.total_visits != null || payload.remaining_visits != null)) {
            var totalVisits = payload.total_visits != null ? payload.total_visits : Math.max(0, Number(data.total_visits) || 0);
            var remainingVisits = payload.remaining_visits != null ? payload.remaining_visits : Math.max(0, Number(data.remaining_visits) || 0);
            if (remainingVisits > totalVisits) remainingVisits = totalVisits;
            payload.total_visits = totalVisits;
            payload.remaining_visits = remainingVisits;
            payload.used_visits = Math.max(0, totalVisits - remainingVisits);
        }

        return patchWithColumnFallback(SUPABASE.tables.subscriptions, '&id=eq.' + idNum, payload, ['total_visits', 'remaining_visits', 'used_visits'], { returnRows: true })
            .then(function () {
                return Promise.all([API.getSubscriptions(), API.getSubscribers(), API.getPayments()]).then(function () {
                    return { success: true };
                });
            });
    },
    deleteSubscriptionRecord: function (subscriptionId) {
        var idNum = Number(subscriptionId || 0);
        if (!idNum) {
            return Promise.reject(new Error('معرف الاشتراك غير صالح'));
        }
        return supabaseRequest('DELETE', SUPABASE.tables.subscriptions, '&id=eq.' + encodeURIComponent(idNum), null, { returnRows: true })
            .then(function () {
                return Promise.all([API.getSubscriptions(), API.getSubscribers(), API.getPayments()]).then(function () {
                    return { success: true };
                });
            });
    },
    freezeSubscription: function (subscriberId, isFrozen) {
        var latest = findLatestSubscription(subscriberId);
        if (!latest || !latest.id) {
            return Promise.reject(new Error('No active subscription found'));
        }
        var nowIso = new Date().toISOString();
        var updateData = {
            is_frozen_manual: isFrozen === true,
            status: isFrozen ? 'مجمد' : 'فعال',
            frozen_at: isFrozen ? nowIso : null,
            freeze_reason: isFrozen ? 'تجميد يدوي' : null
        };
        return patchWithColumnFallback(
            SUPABASE.tables.subscriptions,
            '&id=eq.' + Number(latest.id),
            updateData,
            ['is_frozen_manual', 'status', 'frozen_at', 'freeze_reason'],
            { returnRows: true }
        )
            .then(function () {
                return API.getSubscriptions().then(function () {
                    return API.getSubscribers().then(function () {
                        return { success: true, message: isFrozen ? 'تم تجميد الاشتراك' : 'تم إلغاء التجميد' };
                    });
                });
            });
    }
};

if (typeof window !== 'undefined') {
    window.API = API;
}

