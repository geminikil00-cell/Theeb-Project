// ============= GLOBAL STATE =============
var state = {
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
        profileFirstName: '',
        profileLastName: '',
        profilePhone: '',
        profileNationalId: '',
        profileAvatar: '',
        activeTheme: 'blush_rose'
    }
};

// ============= APP DATA CACHE =============
var DATA = {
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

var ROLE_STORAGE_KEY = 'theeb_roles_v1';

function getRolePermissionCatalog() {
    return [
        {
            section: 'الصفحة الرئيسية',
            options: [
                { key: 'home.view', label: 'عرض' },
                { key: 'home.search_subscriber', label: 'البحث عن مشترك' },
                { key: 'home.hide_price', label: 'إخفاء السعر' }
            ]
        },
        {
            section: 'الإشتراكات',
            options: [
                { key: 'subscriptions.view', label: 'عرض' },
                { key: 'subscriptions.add', label: 'إضافة' },
                { key: 'subscriptions.edit', label: 'تعديل' },
                { key: 'subscriptions.delete', label: 'حذف' },
                { key: 'subscriptions.total', label: 'عرض المجموع' },
                { key: 'subscriptions.visits_count', label: 'عدد الزيارات' },
                { key: 'subscriptions.freeze', label: 'تجميد' },
                { key: 'subscriptions.unfreeze_amount', label: 'إرجاع المبلغ' }
            ]
        },
        {
            section: 'الموظفين',
            options: [
                { key: 'employees.view', label: 'عرض' },
                { key: 'employees.add', label: 'إضافة' },
                { key: 'employees.edit', label: 'تعديل' },
                { key: 'employees.delete', label: 'حذف' },
                { key: 'employees.change_password', label: 'تغيير كلمة المرور' }
            ]
        },
        {
            section: 'التعريفات',
            options: [
                { key: 'definitions.view', label: 'عرض' },
                { key: 'definitions.add', label: 'إضافة' },
                { key: 'definitions.edit', label: 'تعديل' },
                { key: 'definitions.delete', label: 'حذف' }
            ]
        },
        {
            section: 'الأدوار',
            options: [
                { key: 'roles.view', label: 'عرض' },
                { key: 'roles.add', label: 'إضافة' },
                { key: 'roles.edit', label: 'تعديل' },
                { key: 'roles.delete', label: 'حذف' }
            ]
        },
        {
            section: 'العضويات',
            options: [
                { key: 'memberships.view', label: 'عرض' },
                { key: 'memberships.add', label: 'إضافة' },
                { key: 'memberships.edit', label: 'تعديل' },
                { key: 'memberships.delete', label: 'حذف' }
            ]
        },
        {
            section: 'المشتركين',
            options: [
                { key: 'subscribers.view', label: 'عرض' },
                { key: 'subscribers.edit', label: 'تعديل' },
                { key: 'subscribers.delete', label: 'حذف' },
                { key: 'subscribers.export_excel', label: 'تنزيل اكسل' },
                { key: 'subscribers.add_with_subscription', label: 'إضافة مشترك واشتراك' },
                { key: 'subscribers.show_all', label: 'عرض الكل' },
                { key: 'subscribers.capture_image', label: 'إلتقاط صورة' }
            ]
        },
        {
            section: 'المصاريف',
            options: [
                { key: 'expenses.view', label: 'عرض' },
                { key: 'expenses.add', label: 'إضافة' },
                { key: 'expenses.edit', label: 'تعديل' },
                { key: 'expenses.delete', label: 'حذف' }
            ]
        },
        {
            section: 'الإعدادات',
            options: [
                { key: 'settings.view', label: 'عرض' },
                { key: 'settings.edit', label: 'تعديل' }
            ]
        },
        {
            section: 'التقارير',
            options: [
                { key: 'reports.debts', label: 'تقرير الديون' },
                { key: 'reports.inactive_subscribers', label: 'المشتركين الغير فعالين' },
                { key: 'reports.payments', label: 'دفع الدين' },
                { key: 'reports.active_subscribers', label: 'المشتركين الفعالين' },
                { key: 'reports.subscriptions', label: 'تقرير الإشتراكات' },
                { key: 'reports.sales_expenses', label: 'تقرير الأرباح والمصاريف' },
                { key: 'reports.employee_salaries', label: 'تقرير رواتب الموظفين' },
                { key: 'reports.budget', label: 'تقرير الميزانية' },
                { key: 'reports.payments_overview', label: 'تقرير الدفعات' },
                { key: 'reports.frozen_subscriptions', label: 'تقرير الإشتراكات المجمدة' },
                { key: 'reports.memberships', label: 'تقرير العضويات' }
            ]
        },
        {
            section: 'رسائلي',
            options: [
                { key: 'messages.view', label: 'عرض' }
            ]
        },
        {
            section: 'رواتب الموظفين',
            options: [
                { key: 'salaries.view', label: 'عرض' },
                { key: 'salaries.add', label: 'إضافة' },
                { key: 'salaries.edit', label: 'تعديل' },
                { key: 'salaries.delete', label: 'حذف' }
            ]
        },
        {
            section: 'طباعة',
            options: [
                { key: 'print.budget', label: 'طباعة تقرير الميزانية' },
                { key: 'print.payments', label: 'طباعة تقرير الدفعات' },
                { key: 'print.employee_salaries', label: 'طباعة رواتب الموظفين' },
                { key: 'print.expenses', label: 'طباعة تقرير المصاريف' }
            ]
        },
        {
            section: 'نظرة عامة',
            options: [
                { key: 'overview.accounting', label: 'المحاسبة' },
                { key: 'overview.subscribers', label: 'المشتركين' },
                { key: 'overview.employees', label: 'الموظفين' }
            ]
        },
        {
            section: 'التنزيلات',
            options: [
                { key: 'downloads.debts', label: 'تنزيل تقرير الديون' },
                { key: 'downloads.subscriptions', label: 'تنزيل تقرير الإشتراكات' },
                { key: 'downloads.sales_expenses', label: 'تنزيل تقرير المصاريف والمبيعات' },
                { key: 'downloads.active_subscribers', label: 'تنزيل تقرير الفعالين' },
                { key: 'downloads.inactive_subscribers', label: 'تنزيل تقرير الغير فعالين' },
                { key: 'downloads.budget', label: 'تنزيل تقرير الميزانية' },
                { key: 'downloads.salaries', label: 'تنزيل تقرير الرواتب' },
                { key: 'downloads.payments', label: 'تنزيل تقرير الدفعات' },
                { key: 'downloads.users', label: 'تنزيل المستخدمين' }
            ]
        },
        {
            section: 'دخول المشتركين',
            options: [
                { key: 'checkins.view', label: 'عرض' },
                { key: 'checkins.add', label: 'إضافة' },
                { key: 'checkins.edit', label: 'تعديل' },
                { key: 'checkins.delete', label: 'حذف' }
            ]
        }
    ];
}

function getAllPermissionKeys() {
    var keys = [];
    getRolePermissionCatalog().forEach(function (group) {
        (group.options || []).forEach(function (opt) {
            if (opt && opt.key) keys.push(String(opt.key));
        });
    });
    return keys;
}

function inferLegacyRolePermissions(roleName) {
    var role = normalizeText(roleName || '');
    if (role === 'مدير' || role === 'manager') {
        return getAllPermissionKeys().filter(function (key) { return key !== 'user-management.view'; });
    }
    if (role === 'موظف' || role === 'staff') {
        return ['home.view', 'home.search_subscriber', 'overview.employees', 'subscribers.view', 'checkins.view', 'checkins.add', 'reports.payments_overview'];
    }
    if (role === 'isolated_manager') {
        return [
            'home.view', 'home.search_subscriber',
            'subscribers.view', 'subscribers.add', 'subscribers.edit', 'subscribers.delete',
            'checkins.view', 'checkins.add',
            'reports.payments_overview',
            'expenses.view', 'expenses.add', 'expenses.edit', 'expenses.delete',
            'debts.view', 'debts.add', 'debts.edit', 'debts.delete',
            'memberships.view'
        ];
    }
    return [];
}

function normalizeRoleEntry(entry) {
    if (!entry || !entry.name) return null;
    var allowedKeys = getAllPermissionKeys();
    var permissions = Array.isArray(entry.permissions) ? entry.permissions.map(function (p) { return String(p || '').trim(); }).filter(function (p) { return p && allowedKeys.indexOf(p) !== -1; }) : [];
    if (!permissions.length) permissions = inferLegacyRolePermissions(entry.name);
    return {
        name: String(entry.name || '').trim(),
        description: String(entry.description || ''),
        addDate: String(entry.addDate || ''),
        permissions: permissions
    };
}

// ============= HELPERS =============
function esc(v) { var s = String(v == null ? '' : v); return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;'); }

function getRecordCreatorMeta(record) {
    var out = { label: '—', username: '—', email: '—' };
    if (!record || typeof record !== 'object') return out;

    var rawLabel = String(record.by || record.added_by || record.created_by || record.createdBy || '').trim();
    var rawEmail = String(record.by_email || record.added_by_email || record.created_by_email || record.createdByEmail || '').trim().toLowerCase();
    var rawName = String(record.by_name || record.added_by_name || record.created_by_name || record.createdByName || '').trim();

    var label = rawLabel || '';
    var email = rawEmail || '';
    var username = rawName || '';

    if (!email && label) {
        var emailMatch = label.match(/\(([A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,})\)/);
        if (!emailMatch) emailMatch = label.match(/([A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,})/);
        if (emailMatch && emailMatch[1]) email = String(emailMatch[1]).trim().toLowerCase();
    }

    if (!username && label) {
        var nameMatch = label.match(/^\s*([^(@]+?)\s*(?:\(|@|$)/);
        if (nameMatch && nameMatch[1]) {
            username = String(nameMatch[1]).trim();
            if (username.toLowerCase() === 'system') username = '';
        }
    }

    if (!label && (username || email)) {
        label = username && email ? (username + ' (' + email + ')') : (username || email);
    }

    if (!username && state && state.currentUser) {
        username = String(state.currentUser.name || '').trim();
    }
    if (!email && state && state.currentUser) {
        email = String(state.currentUser.email || '').trim().toLowerCase();
    }
    if (!label && (username || email)) {
        label = username && email ? (username + ' (' + email + ')') : (username || email);
    }

    out.label = label || '—';
    out.username = username || '—';
    out.email = email || '—';
    return out;
}

function isCurrentUserSuperuser() {
    if (!state.currentUser) return false;
    var email = String(state.currentUser.email || '').trim().toLowerCase();
    return String(state.currentUser.role || '').toLowerCase() === 'superuser' && email === 'superuser@stepfitness.com';
}

function actionBtns(types, dataAttrs) {
    var extra = dataAttrs ? ' ' + dataAttrs : '';
    var html = '<div class="action-btns">';
    var map = { 'delete': ['btn-delete', '🗑', 'حذف'], 'info': ['btn-info', 'ℹ', 'تفاصيل'], 'edit': ['btn-edit', '✎', 'تعديل'], 'password': ['btn-password', '🔑', 'كلمة المرور'], 'freeze': ['btn-freeze', '❄', 'تجميد'], 'print': ['btn-print', '🖨', 'طباعة'], 'excel': ['btn-excel', '📥', 'تصدير'], 'pay': ['btn-info', '💰', 'دفع'], 'renew': ['btn-info', '🔄', 'تجديد'], 'whatsapp': ['btn-whatsapp', '💬', 'واتساب'], 'payments': ['btn-info', '🧾', 'الدفعات'], 'visit': ['btn-visit', '🚶', 'تسجيل زيارة'] };
    types.forEach(function (t) { var m = map[t] || ['btn-info', '?', t]; html += '<button class="action-btn-sm ' + m[0] + '" data-action="' + t + '"' + extra + ' title="' + m[2] + '">' + m[1] + '</button>'; });
    return html + '</div>';
}

function pagination(page, total, perPage) {
    var safeTotal = Math.max(0, Number(total || 0));
    var safePage = Math.max(1, Number(page || 1));
    var fixedPerPage = 15;
    var pages = Math.max(1, Math.ceil(safeTotal / fixedPerPage));
    if (safePage > pages) safePage = pages;
    var html = '<div class="pagination" data-current-page="' + safePage + '" data-per-page="' + fixedPerPage + '"><span class="pagination-info">صفحة ' + safePage + ' من ' + pages + ' عدد العناصر: ' + safeTotal + '</span><div class="pagination-btns">';
    if (pages > 1) html += '<button class="page-btn" data-role="prev" aria-label="الصفحة السابقة">\u2039</button>';
    for (var i = pages; i >= 1; i--) html += '<button class="page-btn' + (i === safePage ? ' active' : '') + '" data-page="' + i + '">' + i + '</button>';
    if (pages > 1) html += '<button class="page-btn" data-role="next" aria-label="الصفحة التالية">\u203A</button>';
    return html + '</div></div>';
}

function renderPaginationForContainer(container) {
    if (!container) return;
    var table = container.querySelector('table');
    var paginationEl = container.querySelector('.pagination');
    if (!table || !paginationEl) return;

    var rows = Array.prototype.slice.call(table.querySelectorAll('tbody tr'));
    var perPage = parseInt(paginationEl.dataset.perPage || '15', 10);
    if (!perPage || perPage < 1) perPage = 15;

    var pages = Math.max(1, Math.ceil(rows.length / perPage));
    var currentPage = parseInt(paginationEl.dataset.currentPage || '1', 10);
    if (!currentPage || currentPage < 1) currentPage = 1;
    if (currentPage > pages) currentPage = pages;
    paginationEl.dataset.currentPage = String(currentPage);

    rows.forEach(function (row) { row.style.display = 'none'; });
    var from = (currentPage - 1) * perPage;
    var to = from + perPage;
    rows.slice(from, to).forEach(function (row) { row.style.display = ''; });

    var info = paginationEl.querySelector('.pagination-info');
    if (info) info.textContent = 'صفحة ' + currentPage + ' من ' + pages + ' عدد العناصر: ' + rows.length;

    var btns = paginationEl.querySelector('.pagination-btns');
    if (!btns) return;
    var controls = '';
    if (pages > 1) controls += '<button class="page-btn" data-role="prev" aria-label="الصفحة السابقة">\u2039</button>';
    for (var i = pages; i >= 1; i--) {
        controls += '<button class="page-btn' + (i === currentPage ? ' active' : '') + '" data-page="' + i + '">' + i + '</button>';
    }
    if (pages > 1) controls += '<button class="page-btn" data-role="next" aria-label="الصفحة التالية">\u203A</button>';
    btns.innerHTML = controls;
}

function renderPaginationState() {
    document.querySelectorAll('#pageContent .table-container').forEach(function (container) {
        renderPaginationForContainer(container);
    });
}

function initializeTablePagination() {
    renderPaginationState();
}

function handlePaginationClick(btn) {
    var paginationEl = btn.closest('.pagination');
    if (!paginationEl) return;

    var container = paginationEl.closest('.table-container');
    var currentPage = parseInt(paginationEl.dataset.currentPage || '1', 10);
    if (!currentPage || currentPage < 1) currentPage = 1;

    var maxPage = 1;
    var table = container ? container.querySelector('table') : null;
    var perPage = parseInt(paginationEl.dataset.perPage || '15', 10);
    if (!perPage || perPage < 1) perPage = 15;
    if (table) {
        var rowsCount = table.querySelectorAll('tbody tr').length;
        maxPage = Math.max(1, Math.ceil(rowsCount / perPage));
    }

    var role = btn.dataset.role;
    if (role === 'prev') currentPage = Math.max(1, currentPage - 1);
    else if (role === 'next') currentPage = Math.min(maxPage, currentPage + 1);
    else if (btn.dataset.page) currentPage = parseInt(btn.dataset.page, 10) || 1;
    else {
        var arrow = String(btn.textContent || '').trim();
        if (arrow === '\u2039') currentPage = Math.max(1, currentPage - 1);
        else if (arrow === '\u203A') currentPage = Math.min(maxPage, currentPage + 1);
    }

    paginationEl.dataset.currentPage = String(currentPage);
    renderPaginationForContainer(container);
}

// Filter options from live data
function getFilterOptions(key) {
    var opts = { 'gender': ['الكل', 'ذكر', 'أنثى'], 'status': ['الكل', 'فعال', 'غير فعال', 'مجمد'], 'hasDebt': ['الكل', 'نعم', 'لا'], 'todayAttend': ['الكل', 'نعم', 'لا'], 'priceSame': ['الكل', 'نعم', 'لا'], 'duplication': ['الكل', 'فحص شامل', 'فحص عن طريق الإسم', 'فحص عن طريق رقم الهاتف', 'فحص عن طريق رقم الهوية', 'فحص عن طريق رقم المشترك', 'فحص عن طريق رقم الإشتراك', 'بدون تكرار', 'مكرر'], 'hasPhone': ['الكل', 'نعم', 'لا'], 'howKnow': ['الكل', 'إنستغرام', 'صديق', 'إعلان', 'فيسبوك', 'أخرى'], 'payType': ['الكل', 'نقدي', 'فيزا', 'شيك', 'كليك', 'المحفظة'], 'paymentType': ['الكل', 'أول مرة', 'تجديد', 'دين'], 'moveType': ['الكل', 'دائن', 'مدين'], 'bank': ['الكل', 'بدون بنك', 'بنك القاهرة عمان', 'البنك العربي', 'بنك الإسكان'], 'source': ['الكل', 'إشتراك', 'دين', 'إشتراك حرية', 'محفظة', 'مبيعات'], 'shiftType': ['الكل', 'دوام كامل', 'دوام جزئي'], 'subStatus': ['الكل', 'فعال', 'منتهي', 'مجمد'] };
    if (key === 'subscriber') { var names = ['الكل']; DATA.subscribers.forEach(function (s) { names.push(s.name) }); return names; }
    if (key === 'employee') {
        var names = ['الكل'];
        DATA.employees.forEach(function (e) {
            var name = String(e.name || '').trim();
            if (!name) return;
            if (!names.some(function (x) { return normalizeText(x) === normalizeText(name); })) names.push(name);
        });
        DATA.payments.forEach(function (p) {
            var byName = String(p.by || '').trim();
            if (!byName) return;
            if (!names.some(function (x) { return normalizeText(x) === normalizeText(byName); })) names.push(byName);
        });
        return names;
    }
    if (key === 'occupation') {
        var names = ['الكل'];
        DATA.subscribers.forEach(function (s) {
            var val = String(s.occupation || s.job || s.job_title || '').trim();
            if (!val) return;
            if (!names.some(function (x) { return normalizeText(x) === normalizeText(val); })) names.push(val);
        });
        return names;
    }
    if (key === 'membership') { var names = ['الكل']; DATA.membershipTypes.forEach(function (m) { names.push(m.name) }); return names; }
    if (key === 'role') { var roleNames = ['الكل']; getRoleEntries().forEach(function (r) { roleNames.push(r.name); }); return roleNames; }
    if (key === 'expenseCategory') { return ['الكل', 'صيانة', 'تنظيف', 'قانوني', 'فواتير ثابتة', 'إعلانات أونلاين', 'إعلانات ميدانية', 'رسوم', 'إيجار', 'رواتب', 'مستلزمات', 'ضيافة', 'توصيل', 'مصاريف بنكية', 'أخرى']; }
    if (key === 'source') {
        var sources = opts.source.slice();
        DATA.payments.forEach(function (p) {
            var src = String(p.source || '').trim();
            if (!src) return;
            if (!sources.some(function (x) { return normalizeText(x) === normalizeText(src); })) sources.push(src);
        });
        return sources;
    }
    if (key === 'salesType') return ['الكل', 'يومي', 'شهري', 'سنوي'];
    if (key === 'job') { var jobs = ['الكل', 'مدرب', 'موظف استقبال', 'مدير', 'فني صيانة']; return jobs; }
    return opts[key] || ['الكل'];
}

function getRoleEntries() {
    var defaults = [
        normalizeRoleEntry({ name: 'موظف', description: 'دور افتراضي', addDate: '' }),
        normalizeRoleEntry({ name: 'مدير', description: 'دور افتراضي', addDate: '' })
    ];

    var arr = Array.isArray(DATA.roles) ? DATA.roles : [];
    var merged = defaults.slice();
    arr.forEach(function (r) {
        if (!r || !r.name) return;
        var exists = merged.some(function (x) { return normalizeText(x.name) === normalizeText(r.name); });
        if (!exists) {
            var normalized = normalizeRoleEntry(r);
            if (normalized) merged.push(normalized);
        }
    });
    DATA.roles = merged;

    if (!arr.length && API && typeof API.getRolesConfig === 'function') {
        API.getRolesConfig().then(function () {
            var fetched = Array.isArray(DATA.roles) ? DATA.roles : [];
            var mergedFetched = defaults.slice();
            fetched.forEach(function (r) {
                if (!r || !r.name) return;
                var exists = mergedFetched.some(function (x) { return normalizeText(x.name) === normalizeText(r.name); });
                if (!exists) {
                    var normalized = normalizeRoleEntry(r);
                    if (normalized) mergedFetched.push(normalized);
                }
            });
            DATA.roles = mergedFetched;
            if (API && typeof API.saveRolesConfig === 'function') {
                API.saveRolesConfig(DATA.roles).catch(function () { });
            }
        }).catch(function () { });
    }

    return DATA.roles;
}

function saveRoleEntries(entries) {
    DATA.roles = (Array.isArray(entries) ? entries : []).map(normalizeRoleEntry).filter(function (r) { return !!r; });
    if (API && typeof API.saveRolesConfig === 'function') {
        API.saveRolesConfig(DATA.roles).catch(function (err) {
            if (typeof handleApiError === 'function') handleApiError(err);
        });
    }
}

function getRoleByName(roleName) {
    var target = normalizeText(roleName || '');
    return getRoleEntries().find(function (r) { return normalizeText(r.name || '') === target; }) || null;
}

function getPermissionLabel(permissionKey) {
    var wanted = String(permissionKey || '').trim();
    var label = wanted;
    getRolePermissionCatalog().forEach(function (group) {
        (group.options || []).forEach(function (opt) {
            if (opt && opt.key === wanted) label = group.section + ' - ' + opt.label;
        });
    });
    return label;
}

function userCan(permissionKey) {
    if (!permissionKey) return true;
    if (!state.currentUser) return false;
    var userRole = normalizeText(state.currentUser.role || '');
    if (userRole === 'superuser') return true;
    var roles = String(state.currentUser.role || '').split(',').map(function (x) { return String(x || '').trim(); }).filter(function (x) { return !!x; });
    if (!roles.length) return false;
    var wanted = String(permissionKey || '').trim();
    return roles.some(function (roleName) {
        var role = getRoleByName(roleName);
        return role && Array.isArray(role.permissions) && role.permissions.indexOf(wanted) !== -1;
    });
}

function requirePermission(permissionKey, deniedMessage) {
    if (userCan(permissionKey)) return true;
    showToast(deniedMessage || 'ليس لديك صلاحية لهذا الإجراء', 'error');
    return false;
}

function buildRoleOptionsHtml(selectedRole) {
    var html = '';
    getRoleEntries().forEach(function (r) {
        var isSelected = normalizeText(r.name) === normalizeText(selectedRole || '');
        html += '<option' + (isSelected ? ' selected' : '') + '>' + esc(r.name) + '</option>';
    });
    return html;
}

function isSubscriptionCloseToRenew(subscriber) {
    if (!subscriber) return false;
    var latest = getSubscriberLastSubscription(subscriber.id || subscriber.name);
    if (!latest) return false;
    var toDate = parseDateSafe(latest.to_date || latest.to || latest.subscription_to);
    if (!toDate) return false;
    var today = new Date();
    today.setHours(0, 0, 0, 0);
    var diffDays = Math.round((toDate.getTime() - today.getTime()) / (24 * 60 * 60 * 1000));
    return diffDays <= 7;
}

function filterBar(fields) {
    var pageFilters = getPageFilters();
    var cls = fields.length <= 3 ? 'filter-grid filter-grid-3' : 'filter-grid';
    var html = '<div class="' + cls + '">';
    fields.forEach(function (f) {
        if (f.type === 'select') {
            var options = getFilterOptions(f.optKey || '');
            html += '<select class="filter-select" data-filter="' + (f.optKey || '') + '">';
            options.forEach(function (o, i) { html += '<option value="' + esc(o) + '"' + (i === 0 ? ' selected' : '') + '>' + esc(i === 0 && f.placeholder ? f.placeholder : o) + '</option>'; });
            html += '</select>';
        } else if (f.type === 'date') {
            var dateKey = String(f.optKey || 'dateRange');
            var dateValue = pageFilters[dateKey] || '';
            var presetKey = String(f.presetKey || (dateKey + 'Preset'));
            var presetValue = pageFilters[presetKey] || 'custom';
            html += renderDateRangeFilterControls(dateKey, presetKey, dateValue, presetValue);
        } else {
            html += '<input type="text" class="filter-input" data-filter="' + esc(f.optKey || 'search') + '" placeholder="' + esc(f.placeholder) + '" />';
        }
    });
    return html + '</div>';
}

function formatMdy(d) {
    if (!d) return '';
    var mm = String(d.getMonth() + 1).padStart(2, '0');
    var dd = String(d.getDate()).padStart(2, '0');
    return mm + '/' + dd + '/' + d.getFullYear();
}

function buildDateRangeFromPreset(preset, now) {
    var key = String(preset || 'custom').trim().toLowerCase();
    if (!key || key === 'custom') return '';
    if (key === 'all') return '';
    var ref = now ? new Date(now.getTime()) : new Date();
    ref.setHours(0, 0, 0, 0);
    var from = new Date(ref.getTime());
    var to = new Date(ref.getTime());
    if (key === 'today') {
        return formatMdy(from) + ' - ' + formatMdy(to);
    }
    if (key === 'week') {
        from.setDate(ref.getDate() - 6);
        return formatMdy(from) + ' - ' + formatMdy(to);
    }
    if (key === 'month') {
        from = new Date(ref.getFullYear(), ref.getMonth(), 1);
        return formatMdy(from) + ' - ' + formatMdy(to);
    }
    if (key === 'lastmonth') {
        from = new Date(ref.getFullYear(), ref.getMonth() - 1, 1);
        to = new Date(ref.getFullYear(), ref.getMonth(), 0);
        return formatMdy(from) + ' - ' + formatMdy(to);
    }
    if (key === 'year') {
        from = new Date(ref.getFullYear(), 0, 1);
        return formatMdy(from) + ' - ' + formatMdy(to);
    }
    return '';
}

function getArabicMonths() {
    return [
        { value: 1, label: 'يناير' },
        { value: 2, label: 'فبراير' },
        { value: 3, label: 'مارس' },
        { value: 4, label: 'أبريل' },
        { value: 5, label: 'مايو' },
        { value: 6, label: 'يونيو' },
        { value: 7, label: 'يوليو' },
        { value: 8, label: 'أغسطس' },
        { value: 9, label: 'سبتمبر' },
        { value: 10, label: 'أكتوبر' },
        { value: 11, label: 'نوفمبر' },
        { value: 12, label: 'ديسمبر' }
    ];
}

function getAvailableYears() {
    var currentYear = new Date().getFullYear();
    var years = [];
    for (var y = currentYear - 3; y <= currentYear + 1; y++) {
        years.push(y);
    }
    return years;
}

function buildMonthRangeString(month, year) {
    var m = parseInt(month, 10) || (new Date().getMonth() + 1);
    var y = parseInt(year, 10) || new Date().getFullYear();
    var lastDay = new Date(y, m, 0).getDate();
    var from = m + '/1/' + y;
    var to = m + '/' + lastDay + '/' + y;
    return from + ' - ' + to;
}

function renderDateRangeFilterControls(dateKey, presetKey, dateValue, presetValue) {
    var rangeKey = String(dateKey || 'dateRange');
    var pKey = String(presetKey || (rangeKey + 'Preset'));
    var pVal = String(presetValue || 'custom');
    var html = '<div class="date-filter-wrap">';
    html += '<select class="filter-select" data-filter="' + esc(pKey) + '">';
    html += '<option value="all"' + (pVal === 'all' || !pVal || pVal === 'custom' ? ' selected' : '') + '>كل الفترات</option>';
    html += '<option value="today"' + (pVal === 'today' ? ' selected' : '') + '>اليوم</option>';
    html += '<option value="week"' + (pVal === 'week' ? ' selected' : '') + '>آخر 7 أيام</option>';
    html += '<option value="month"' + (pVal === 'month' ? ' selected' : '') + '>هذا الشهر</option>';
    html += '<option value="lastmonth"' + (pVal === 'lastmonth' ? ' selected' : '') + '>الشهر الماضي</option>';
    html += '<option value="year"' + (pVal === 'year' ? ' selected' : '') + '>هذه السنة</option>';
    html += '</select>';
    html += '</div>';
    return html;
}

function getPageFilters(page) {
    var p = page || state.currentPage;
    return state.currentFilters[p] || {};
}

function normalizeText(v) {
    return String(v == null ? '' : v).trim().toLowerCase();
}

function parseDateSafe(v) {
    if (v == null || v === '') return null;
    if (v instanceof Date) return isNaN(v.getTime()) ? null : new Date(v.getTime());
    if (typeof v === 'number' && isFinite(v)) {
        var nd = new Date(v);
        return isNaN(nd.getTime()) ? null : nd;
    }
    var s = String(v).trim().replace(/\u200f|\u200e/g, '');
    if (!s) return null;
    if (/^\d+$/.test(s)) {
        var ts = Number(s);
        var dts = new Date(ts);
        if (!isNaN(dts.getTime())) return dts;
    }
    var isoLike = s.match(/^(\d{4})[\/-](\d{1,2})[\/-](\d{1,2})(?:[ T].*)?$/);
    if (isoLike) {
        var y = Number(isoLike[1]);
        var mIso = Number(isoLike[2]);
        var dIso = Number(isoLike[3]);
        if (mIso >= 1 && mIso <= 12 && dIso >= 1 && dIso <= 31) {
            var isoDate = new Date(y, mIso - 1, dIso);
            if (!isNaN(isoDate.getTime())) return isoDate;
        }
    }
    var dmyOrMdy = s.match(/^(\d{1,2})[\/-](\d{1,2})[\/-](\d{4})(?:[ T].*)?$/);
    if (dmyOrMdy) {
        var p1 = Number(dmyOrMdy[1]);
        var p2 = Number(dmyOrMdy[2]);
        var y2 = Number(dmyOrMdy[3]);
        var month = p2;
        var day = p1;
        if (p2 > 12 && p1 <= 12) {
            month = p1;
            day = p2;
        }
        if (month >= 1 && month <= 12 && day >= 1 && day <= 31) {
            var mdyDate = new Date(y2, month - 1, day);
            if (!isNaN(mdyDate.getTime())) return mdyDate;
        }
    }
    var d = new Date(s);
    if (!isNaN(d.getTime())) return d;
    var m = s.match(/(\d{4}-\d{2}-\d{2})/);
    if (m) {
        var d2 = new Date(m[1]);
        return isNaN(d2.getTime()) ? null : d2;
    }
    return null;
}

function parseDateRangeFilter(value) {
    if (!value) return null;
    var text = String(value).trim();
    if (!text) return null;
    var m = text.match(/(\d{1,4}[\/-]\d{1,2}[\/-]\d{1,4})\s*-\s*(\d{1,4}[\/-]\d{1,2}[\/-]\d{1,4})/);
    if (!m) return null;
    var a = parseDateSafe(m[1]);
    var b = parseDateSafe(m[2]);
    if (!a || !b) return null;
    var from = a.getTime() <= b.getTime() ? a : b;
    var to = a.getTime() <= b.getTime() ? b : a;
    from.setHours(0, 0, 0, 0);
    to.setHours(23, 59, 59, 999);
    return { from: from, to: to };
}

function getDateRangeBounds(filters, keys) {
    var source = filters || {};
    var list = keys && keys.length ? keys : ['dateRange', 'date'];
    for (var i = 0; i < list.length; i++) {
        var key = list[i];
        var val = source[key];
        if (!val) continue;
        var parsedRange = parseDateRangeFilter(val);
        if (parsedRange) return parsedRange;
        var single = parseDateSafe(val);
        if (!single) continue;
        single.setHours(0, 0, 0, 0);
        var end = new Date(single.getTime());
        end.setHours(23, 59, 59, 999);
        return { from: single, to: end };
    }
    return null;
}

function isDateInRange(value, range) {
    if (!range) return true;
    var dt = parseDateSafe(value);
    if (!dt) return false;
    var t = dt.getTime();
    return t >= range.from.getTime() && t <= range.to.getTime();
}

function toYmd(d) {
    if (!d) return '';
    var mm = String(d.getMonth() + 1).padStart(2, '0');
    var dd = String(d.getDate()).padStart(2, '0');
    return d.getFullYear() + '-' + mm + '-' + dd;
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

function addExpenseCycleToDate(date, expenseType) {
    if (!date) return null;
    var d = new Date(date.getTime());
    var kind = getExpenseCycleKind(expenseType);
    if (kind === 'day') d.setDate(d.getDate() + 1);
    else if (kind === 'week') d.setDate(d.getDate() + 7);
    else if (kind === 'month') d.setMonth(d.getMonth() + 1);
    else if (kind === 'year') d.setFullYear(d.getFullYear() + 1);
    else return null;
    return d;
}

function getExpenseRenewalDate(expense, fallbackDate) {
    var base = parseDateSafe((expense && (expense.paid_at || expense.next_due_date || expense.date || expense.addDate)) || fallbackDate || '');
    if (!base) base = new Date();
    var next = addExpenseCycleToDate(base, expense && (expense.expense_type || expense.type || ''));
    return next ? toYmd(next) : '';
}

function getExpensePaymentState(expense) {
    var raw = normalizeText(expense && (expense.payment_status || expense.status || ''));
    var cycleKind = getExpenseCycleKind(expense && (expense.expense_type || expense.type || ''));
    var paid = raw === 'مدفوع' || raw === 'مدفوعة' || raw === 'paid' || raw === 'تم الدفع';
    var nextDue = parseDateSafe(expense && (expense.next_due_date || ''));
    if (paid && cycleKind && nextDue) {
        var today = new Date();
        today.setHours(0, 0, 0, 0);
        nextDue.setHours(0, 0, 0, 0);
        if (today.getTime() >= nextDue.getTime()) {
            paid = false;
        }
    }
    return {
        isPaid: paid,
        label: paid ? 'مدفوع' : 'غير مدفوع',
        cycleKind: cycleKind,
        nextDueDate: expense && expense.next_due_date ? String(expense.next_due_date).slice(0, 10) : ''
    };
}

function isValidJordanPhone(phone) {
    return /^07\d{8}$/.test(String(phone || '').trim());
}

function hasTodayCheckinByName(name) {
    var today = toYmd(new Date());
    return DATA.checkins.some(function (c) {
        return normalizeText(c.name) === normalizeText(name) && String(c.date || '').indexOf(today) === 0;
    });
}

function getCurrentDebtsRows() {
    var today = toYmd(new Date());
    var subscribersById = {};
    if (Array.isArray(DATA.subscribers)) {
        DATA.subscribers.forEach(function(s) { subscribersById[String(s.id)] = s; });
    }
    
    var rows = [];
    
    if (Array.isArray(DATA.subscriptions)) {
        DATA.subscriptions.forEach(function(sub) {
            var fee = Number(sub.fee || 0);
            var paid = Number(sub.paid || 0);
            var amount = Math.max(fee - paid, 0);
            if (amount <= 0) return;
            
            var fromDate = String(sub.from_date || sub.from || '').slice(0, 10);
            if (fromDate && fromDate > today) return;
            
            var sid = String(sub.subscriber_id || sub.subId || '');
            var person = subscribersById[sid] || {};
            
            rows.push({
                source: 'subscription',
                id: sub.id,
                subscriberId: sid,
                name: sub.subscriber_name || person.name || '',
                addr: person.addr || '',
                gender: person.gender || '',
                status: person.status || '',
                type: sub.membership_name || 'اشتراك',
                amount: amount,
                fee: fee,
                paid: paid,
                from: fromDate,
                to: String(sub.to_date || sub.to || '').slice(0, 10),
                date: String(sub.to_date || sub.to || '').slice(0, 10),
                subscription_from: fromDate,
                subscription_to: String(sub.to_date || sub.to || '').slice(0, 10),
                originalRecord: sub
            });
        });
    }
    
    if (Array.isArray(DATA.debts)) {
        DATA.debts.forEach(function(d) {
            var amount = Number(d.amount || 0);
            if (amount <= 0) return;
            var personName = normalizeText(d.name || '');
            var person = null;
            if (personName) {
                person = DATA.subscribers.find(function(s) { return normalizeText(s.name) === personName; });
            }
            rows.push({
                source: 'debt',
                id: d.id,
                subscriberId: person ? person.id : '',
                name: d.name || '',
                addr: person ? person.addr : '',
                gender: person ? person.gender : '',
                status: person ? person.status : '',
                type: 'دين عام',
                amount: amount,
                fee: amount,
                paid: 0,
                from: String(d.date || '').slice(0, 10),
                to: String(d.date || '').slice(0, 10),
                date: String(d.date || '').slice(0, 10),
                subscription_from: '',
                subscription_to: '',
                originalRecord: d
            });
        });
    }
    
    return rows;
}

function getSubscriberDebt(name) {
    var total = 0;
    var nName = normalizeText(name);
    getCurrentDebtsRows().forEach(function(r) {
        if (normalizeText(r.name) === nName) {
            total += r.amount;
        }
    });
    return total;
}

function getSubscriberLastSubscription(nameOrId) {
    var rows = DATA.subscriptions.filter(function (s) {
        return String(s.subscriber_id || s.subId || '') === String(nameOrId || '') || normalizeText(s.subscriber_name || s.name) === normalizeText(nameOrId);
    });
    rows.sort(function (a, b) {
        var da = parseDateSafe(a.to_date || a.to || a.subscription_to || a.date_to);
        var db = parseDateSafe(b.to_date || b.to || b.subscription_to || b.date_to);
        return (db ? db.getTime() : 0) - (da ? da.getTime() : 0);
    });
    return rows[0] || null;
}

function getSubscriberSubscriptionCount(subscriberId) {
    return DATA.subscriptions.filter(function (s) {
        return String(s.subscriber_id || s.subId || '') === String(subscriberId || '');
    }).length;
}

function openSubscriberSubscriptionsPage(subscriberId) {
    var sid = String(subscriberId || '').trim();
    if (!sid) return;
    state.currentFilters['subscriber-subscriptions'] = {
        subscriberId: sid,
        search: ''
    };
    navigate('subscriber-subscriptions');
}

function normalizeDigits(v) {
    return String(v == null ? '' : v).replace(/\D/g, '');
}

function getDuplicateKeysForSubscriber(row, duplicationMode) {
    var mode = normalizeText(duplicationMode || '');
    var allMode = mode === normalizeText('فحص شامل') || mode === normalizeText('مكرر') || mode === normalizeText('بدون تكرار');
    var keys = [];

    function pushKey(prefix, value) {
        var val = String(value == null ? '' : value).trim();
        if (!val) return;
        keys.push(prefix + normalizeText(val));
    }

    if (allMode || mode === normalizeText('فحص عن طريق الإسم')) {
        pushKey('name:', row.name || '');
    }

    if (allMode || mode === normalizeText('فحص عن طريق رقم الهاتف')) {
        var phone = normalizeDigits(row.phone || '');
        if (phone) keys.push('phone:' + phone);
    }

    if (allMode || mode === normalizeText('فحص عن طريق رقم المشترك')) {
        pushKey('sid:', row.id || '');
    }

    if (allMode || mode === normalizeText('فحص عن طريق رقم الإشتراك')) {
        var subscriberId = String(row.id || '').trim();
        DATA.subscriptions.forEach(function (sub) {
            if (String(sub.subscriber_id || sub.subId || '').trim() !== subscriberId) return;
            var subNo = String(sub.id || '').trim();
            if (subNo) keys.push('subno:' + subNo);
        });
    }

    return keys;
}

function applySubscribersFilters(rows, filters) {
    var f = filters || {};
    var search = normalizeText(f.search || '');
    var dateRange = getDateRangeBounds(f, ['dateRange', 'date']);
    var duplicationModeRaw = String(f.duplication || '').trim();
    var duplicationModeNorm = normalizeText(duplicationModeRaw);
    var useDuplicationFilter = !!duplicationModeNorm && duplicationModeNorm !== normalizeText('الكل');
    var duplicateCounts = {};

    if (useDuplicationFilter) {
        rows.forEach(function (row) {
            getDuplicateKeysForSubscriber(row, duplicationModeRaw).forEach(function (k) {
                duplicateCounts[k] = (duplicateCounts[k] || 0) + 1;
            });
        });
    }

    return rows.filter(function (r) {
        if (f.gender && f.gender !== 'الكل' && normalizeText(r.gender) !== normalizeText(f.gender)) return false;
        if (f.status && f.status !== 'الكل' && normalizeText(r.status) !== normalizeText(f.status)) return false;
        if (f.subStatus && f.subStatus !== 'الكل') {
            var wanted = f.subStatus === 'منتهي' ? 'غير فعال' : f.subStatus;
            if (normalizeText(r.status) !== normalizeText(wanted)) return false;
        }
        if (f.subscriber && f.subscriber !== 'الكل' && normalizeText(r.name) !== normalizeText(f.subscriber)) return false;
        if (f.hasPhone && f.hasPhone !== 'الكل') {
            var hasPhone = isValidJordanPhone(r.phone);
            if ((f.hasPhone === 'نعم' && !hasPhone) || (f.hasPhone === 'لا' && hasPhone)) return false;
        }
        if (f.hasDebt && f.hasDebt !== 'الكل') {
            var hasDebt = Number(r.debt != null ? r.debt : getSubscriberDebt(r.name)) > 0;
            if ((f.hasDebt === 'نعم' && !hasDebt) || (f.hasDebt === 'لا' && hasDebt)) return false;
        }
        if (f.todayAttend && f.todayAttend !== 'الكل') {
            var attended = hasTodayCheckinByName(r.name);
            if ((f.todayAttend === 'نعم' && !attended) || (f.todayAttend === 'لا' && attended)) return false;
        }
        if (f.membership && f.membership !== 'الكل') {
            var membershipName = String(r.membership || '');
            if (!membershipName) {
                var ls = getSubscriberLastSubscription(r.id || r.name);
                membershipName = ls ? String(ls.membership_name || ls.membership || '') : '';
            }
            if (normalizeText(membershipName) !== normalizeText(f.membership)) return false;
        }

        if (f.priceSame && f.priceSame !== 'الكل') {
            var membershipPrice = Number(r.membership_price || 0);
            var subscriptionPrice = Number(r.subscription_fee != null ? r.subscription_fee : r.membership_price || 0);
            var same = Math.abs(membershipPrice - subscriptionPrice) < 0.0001;
            if ((f.priceSame === 'نعم' && !same) || (f.priceSame === 'لا' && same)) return false;
        }
        if (useDuplicationFilter) {
            var rowDupKeys = getDuplicateKeysForSubscriber(r, duplicationModeRaw);
            var isDuplicate = rowDupKeys.some(function (k) { return (duplicateCounts[k] || 0) > 1; });
            if (duplicationModeNorm === normalizeText('بدون تكرار')) {
                if (isDuplicate) return false;
            } else if (!isDuplicate) {
                return false;
            }
        }
        if (dateRange) {
            var rowDate = parseDateSafe(r.birthDate || r.birthdate || r.date || r.subscription_to || r.subscription_from);
            if (!rowDate) return false;
            var rowTime = rowDate.getTime();
            if (rowTime < dateRange.from.getTime() || rowTime > dateRange.to.getTime()) return false;
        }
        if (search) {
            var hay = [r.id, r.name, r.phone, r.addr, r.city, r.membership].map(normalizeText).join(' ');
            if (hay.indexOf(search) === -1) return false;
        }
        return true;
    });
}

function membershipDisplayLabel(m) {
    var basePrice = Number(m.price || 0);
    return String(m.name || '') + ' (' + basePrice.toFixed(2) + ' د.أ)';
}

function buildMembershipOptionsHtml() {
    var html = '';
    DATA.membershipTypes.forEach(function (m) {
        html += '<option value="' + esc(m.id) + '" data-name="' + esc(m.name) + '">' + esc(membershipDisplayLabel(m)) + '</option>';
    });
    return html;
}

function getMembershipPromoPresets() {
    return [
        { id: 'summer', label: 'عرض صيفي', icon: '☀️', discount: 20 },
        { id: 'ramadan', label: 'عرض رمضان', icon: '🌙', discount: 30 },
        { id: 'opening', label: 'افتتاح خاص', icon: '🎉', discount: 50 },
        { id: 'family', label: 'عرض عائلي', icon: '👨‍👩‍👧‍👦', discount: 25 },
        { id: 'student', label: 'عرض طلاب', icon: '🎓', discount: 15 }
    ];
}

function getMembershipPromoPresetById(id) {
    return getMembershipPromoPresets().find(function (p) { return String(p.id) === String(id); }) || null;
}

function buildMembershipPromoPresetHtml(selectedId) {
    var html = '<option value="">قالب جاهز</option>';
    getMembershipPromoPresets().forEach(function (p) {
        html += '<option value="' + esc(p.id) + '"' + (String(selectedId || '') === String(p.id) ? ' selected' : '') + '>' + esc(p.label + ' - ' + p.discount + '% - ' + p.icon) + '</option>';
    });
    return html;
}

// ============= MODAL SYSTEM =============
function openModal(title, bodyHtml, footerHtml) {
    var c = document.getElementById('modalContainer');
    c.innerHTML = '<div class="modal-overlay" id="modalOverlay" role="dialog" aria-modal="true" aria-labelledby="modalTitle"><div class="modal-box"><div class="modal-header"><h3 id="modalTitle">' + title + '</h3><button class="modal-close" id="modalCloseBtn" aria-label="إغلاق">&times;</button></div><div class="modal-body">' + bodyHtml + '</div>' + (footerHtml ? '<div class="modal-footer">' + footerHtml + '</div>' : '') + '</div></div>';
    document.getElementById('modalCloseBtn').onclick = closeModal;
    var overlay = document.getElementById('modalOverlay');
    var isMouseDownOnOverlay = false;
    overlay.addEventListener('mousedown', function (e) {
        isMouseDownOnOverlay = (e.target === this);
    });
    overlay.addEventListener('mouseup', function (e) {
        if (e.target === this && isMouseDownOnOverlay) {
            closeModal();
        }
    });
}
function closeModal() { document.getElementById('modalContainer').innerHTML = ''; }

function showToast(msg, type) {
    var t = document.getElementById('toast'); t.textContent = msg; t.className = 'toast ' + (type || '') + ' show';
    setTimeout(function () { t.classList.remove('show') }, 2500);
}

function formatApiError(err) {
    var msg = (err && err.message) ? String(err.message) : 'تعذر حفظ البيانات';
    if (msg.indexOf('PGRST205') !== -1 || msg.indexOf('Could not find the table') !== -1) {
        return 'جداول التطبيق غير موجودة في Supabase. تحقق من أسماء الجداول في ملف .env أو أنشئ الجداول المطلوبة.';
    }
    if (msg.indexOf('row-level security') !== -1 || msg.indexOf('permission denied') !== -1 || msg.indexOf('JWT') !== -1) {
        return 'ليس لديك صلاحية حفظ البيانات (RLS). تحقق من سياسات Supabase.';
    }
    if (msg.indexOf('Supabase') !== -1) {
        return msg;
    }
    return 'فشل الحفظ: ' + msg;
}

function handleApiError(err) {
    showToast(formatApiError(err), 'error');
    document.querySelectorAll('.btn-save, .add-new-btn, .btn-danger, #mf_save, #ef_save, #ap_save, #ep_save, #rf_save').forEach(function (btn) {
        if (btn.disabled) {
            btn.disabled = false;
            if (btn.textContent === 'جاري الحفظ...') btn.textContent = 'حفظ';
            if (btn.textContent === 'جاري التعديل...') btn.textContent = 'حفظ التعديلات';
            if (btn.textContent === 'جاري التجديد...') btn.textContent = 'تجديد';
        }
    });
}

var _debounceTimers = {};
function debounceSettingSave(key, value) {
    if (_debounceTimers[key]) clearTimeout(_debounceTimers[key]);
    _debounceTimers[key] = setTimeout(function () {
        API.updateSetting(key, value).then(function () {
            showToast('تم الحفظ', 'success');
        }).catch(handleApiError);
    }, 800);
}

function runApiAction(action, onSuccess, onError) {
    Promise.resolve()
        .then(action)
        .then(onSuccess)
        .catch(function (err) {
            handleApiError(err);
            if (onError) onError(err);
        });
}

function getSalaryMonthKey(dateObj) {
    return dateObj.getFullYear() + '-' + String(dateObj.getMonth() + 1).padStart(2, '0');
}

function getMissingSalaryExpensesForMonth(dateObj) {
    var monthKey = getSalaryMonthKey(dateObj);
    var employeesWithSalary = DATA.employees.filter(function (e) { return Number(e.salary || 0) > 0; });
    return employeesWithSalary.filter(function (emp) {
        return !DATA.expenses.some(function (exp) {
            var expDate = parseDateSafe(exp.date || exp.addDate || exp.created_at || '');
            if (!expDate) return false;
            var sameMonth = getSalaryMonthKey(expDate) === monthKey;
            var sameName = normalizeText(exp.name || '') === normalizeText('راتب - ' + (emp.name || ''));
            return sameMonth && sameName;
        });
    });
}

function processEmployeeSalaries(autoMode) {
    if (!requirePermission('salaries.add', 'ليس لديك صلاحية معالجة الرواتب')) return Promise.resolve({ added: 0 });
    var isAuto = !!autoMode;
    var todayObj = new Date();
    var today = toYmd(todayObj);
    var monthKey = getSalaryMonthKey(todayObj);
    var storageKey = 'salary_expenses_last_month';
    var missingEmployees = getMissingSalaryExpensesForMonth(todayObj);

    if (missingEmployees.length === 0) {
        if (!isAuto) showToast('تمت معالجة رواتب هذا الشهر مسبقاً', 'warning');
        return Promise.resolve({ added: 0 });
    }

    var doProcess = function () {
        return Promise.all(missingEmployees.map(function (emp) {
            return API.addExpense({
                name: 'راتب - ' + emp.name,
                amount: emp.salary,
                date: today,
                category: 'رواتب موظفين'
            });
        })).then(function () {
            localStorage.setItem(storageKey, monthKey);
            if (isAuto) {
                showToast('تمت إضافة مصاريف الرواتب الشهرية تلقائياً', 'success');
            } else {
                showToast('تم معالجة الرواتب الشهرية بنجاح - تمت إضافة ' + missingEmployees.length + ' مصروف', 'success');
                navigate('report-salaries');
            }
            return { added: missingEmployees.length };
        });
    };

    if (isAuto) {
        var lastMonth = localStorage.getItem(storageKey);
        if (lastMonth === monthKey) return Promise.resolve({ added: 0 });
        return doProcess();
    }

    var confirmMsg = 'سيتم إضافة ' + missingEmployees.length + ' مصاريف راتب شهرية لتاريخ ' + today + '؟';
    var body = '<p style="font-size:0.9rem;text-align:center;padding:0.5rem 0">' + confirmMsg + '</p>';
    var footer = '<button class="btn-danger" id="ps_yes">نعم، معالجة الرواتب</button><button class="btn-cancel" onclick="closeModal()">إلغاء</button>';
    openModal('تأكيد معالجة الرواتب', body, footer);
    return new Promise(function (resolve, reject) {
        document.getElementById('ps_yes').onclick = function () {
            closeModal();
            doProcess().then(resolve).catch(reject);
        };
    });
}

// ============= MODAL FORMS =============
function openAddSubscriberModal() {
    if (!requirePermission('subscribers.add_with_subscription', 'ليس لديك صلاحية إضافة مشترك واشتراك')) return;
    var membOpts = buildMembershipOptionsHtml();
    var cityOptions = ['عمّان', 'الزرقاء', 'إربد', 'العقبة', 'السلط', 'الكرك', 'المفرق', 'مادبا', 'جرش', 'عجلون', 'الطفيلة', 'معان'];
    var cityHtml = '';
    cityOptions.forEach(function (city, i) {
        cityHtml += '<option value="' + esc(city) + '"' + (i === 0 ? ' selected' : '') + '>' + esc(city) + '</option>';
    });
    var body = '<div class="form-row"><div class="form-group"><label>الاسم <span style="color:#ef4444">*</span></label><input class="form-control" id="mf_name" required /></div><div class="form-group"><label>رقم الهاتف</label><input class="form-control" id="mf_phone" /></div></div>';
    body += '<div class="form-row"><div class="form-group"><label>العنوان</label><select class="form-control" id="mf_city">' + cityHtml + '</select></div><div class="form-group"><label>تاريخ الميلاد</label><input type="date" class="form-control" id="mf_birthDate" /></div></div>';
    body += '<div class="form-row"><div class="form-group"><label>الجنس <span style="color:#ef4444">*</span></label><select class="form-control" id="mf_gender"><option>أنثى</option><option>ذكر</option></select></div></div>';
    body += '<div style="display:flex;align-items:center;justify-content:space-between;margin:.6rem 0"><strong>الاشتراكات</strong><div style="display:flex;gap:8px"><button type="button" class="add-new-btn" id="mf_add_membership" style="white-space:nowrap">+ نوع عضوية</button><button type="button" class="add-new-btn" id="mf_add_sub_row" style="white-space:nowrap">+ إضافة اشتراك</button></div></div>';
    body += '<div id="mf_subscriptions_wrap"></div>';
    var footer = '<button class="btn-save" id="mf_save">حفظ</button><button class="btn-cancel" onclick="closeModal()">إلغاء</button>';
    openModal('إضافة مشترك واشتراك', body, footer);
    var rowsWrap = document.getElementById('mf_subscriptions_wrap');
    var rowSeq = 0;

    function syncSubscriptionRow(rowEl, forceFee) {
        var membSelect = rowEl.querySelector('.mf_membership');
        var feeInput = rowEl.querySelector('.mf_fee');
        var daysInput = rowEl.querySelector('.mf_days');
        var paidInput = rowEl.querySelector('.mf_paid');
        var visitsInput = rowEl.querySelector('.mf_visits');
        var selectedId = String(membSelect.value || '');
        var selected = DATA.membershipTypes.find(function (m) { return String(m.id) === selectedId; }) || null;
        if (!selected) return;

        if (forceFee || !feeInput.value) {
            feeInput.value = Number(selected.price || 0).toFixed(2);
        }
        if (paidInput && (forceFee || !paidInput.value || Number(paidInput.value) === 0)) {
            paidInput.value = Number(selected.price || 0).toFixed(2);
        }
        var totalDays = Number(selected.months || 0) * 30 + Number(selected.extra || 0);
        daysInput.value = totalDays || 30;
        
        if (visitsInput && (forceFee || !visitsInput.value)) {
            visitsInput.value = Number(selected.visits_count != null ? selected.visits_count : 12);
        }
    }

    function calculateToDate(rowEl) {
        var fromInput = rowEl.querySelector('.mf_from');
        var daysInput = rowEl.querySelector('.mf_days');
        var toInput = rowEl.querySelector('.mf_to');
        if (!fromInput || !daysInput || !toInput) return;
        var fromVal = fromInput.value;
        var daysVal = Number(daysInput.value || 0);
        var fromDateObj = parseDateSafe(fromVal) || new Date();
        var toDateObj = new Date(fromDateObj.getTime());
        toDateObj.setDate(toDateObj.getDate() + daysVal);
        toInput.value = toYmd(toDateObj);
    }

    function calculateDaysFromDates(rowEl) {
        var fromInput = rowEl.querySelector('.mf_from');
        var toInput = rowEl.querySelector('.mf_to');
        var daysInput = rowEl.querySelector('.mf_days');
        if (!fromInput || !toInput || !daysInput) return;
        var fromDateObj = parseDateSafe(fromInput.value);
        var toDateObj = parseDateSafe(toInput.value);
        if (fromDateObj && toDateObj) {
            var diffTime = toDateObj.getTime() - fromDateObj.getTime();
            var diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));
            daysInput.value = Math.max(0, diffDays);
        }
    }

    function createSubscriptionRow() {
        rowSeq += 1;
        var todayValue = new Date().toISOString().split('T')[0];
        var row = document.createElement('div');
        row.className = 'form-group mf-subscription-row';
        row.setAttribute('data-row-id', String(rowSeq));
        row.style.border = '1px solid #e5e7eb';
        row.style.borderRadius = '8px';
        row.style.padding = '.65rem';
        row.style.marginBottom = '.6rem';
        row.innerHTML = '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:.4rem"><strong>اشتراك #' + rowSeq + '</strong>' +
            '<div style="display:flex;gap:8px"><button type="button" class="btn-cancel mf_remove_sub" style="padding:.25rem .5rem;font-size:.72rem">حذف</button></div></div>' +
            '<div class="form-group"><label>العضوية</label><select class="form-control mf_membership">' + membOpts + '</select></div>' +
            '<div class="form-row"><div class="form-group"><label>من تاريخ</label><input type="date" class="form-control mf_from" value="' + todayValue + '" /></div><div class="form-group"><label>المبلغ المدفوع</label><input type="number" class="form-control mf_paid" min="0" step="0.01" value="0" /></div></div>' +
            '<div class="mf_details_wrap" style="display:block;margin-top:.4rem;padding-top:.4rem;border-top:1px dashed #d1d5db">' +
                '<div class="form-row"><div class="form-group"><label>إلى تاريخ</label><input type="date" class="form-control mf_to" /></div><div class="form-group"><label>عدد الأيام</label><input type="number" class="form-control mf_days" min="1" value="30" /></div></div>' +
                '<div class="form-row"><div class="form-group"><label>عدد الزيارات</label><input type="number" class="form-control mf_visits" min="0" value="12" /></div><div class="form-group"><label>سعر الاشتراك</label><input type="number" class="form-control mf_fee" min="0" step="0.01" /></div></div>' +
                '<div class="form-row"><div class="form-group"><label>طريقة الدفع</label><select class="form-control mf_pay_method"><option>نقدي</option><option>كليك</option><option>فيزا</option></select></div><div class="form-group"><label>البنك</label><select class="form-control mf_bank"><option>بدون بنك</option><option>بنك القاهرة عمان</option><option>البنك العربي</option><option>بنك الإسكان</option></select></div></div>' +
                '<div class="form-group"><label>نوع الدفع</label><select class="form-control mf_payment_type"><option>أول مرة</option><option>تجديد</option><option>دين</option></select></div>' +
            '</div>';
        rowsWrap.appendChild(row);
        syncSubscriptionRow(row, true);
        calculateToDate(row);
    }

    createSubscriptionRow();

    rowsWrap.addEventListener('change', function (e) {
        var row = e.target.closest('.mf-subscription-row');
        if (!row) return;
        if (e.target.classList.contains('mf_membership')) {
            syncSubscriptionRow(row, true);
            calculateToDate(row);
        }
        if (e.target.classList.contains('mf_from') || e.target.classList.contains('mf_days')) {
            calculateToDate(row);
        }
        if (e.target.classList.contains('mf_to')) {
            calculateDaysFromDates(row);
        }
    });

    rowsWrap.addEventListener('input', function (e) {
        var row = e.target.closest('.mf-subscription-row');
        if (!row) return;
        if (e.target.classList.contains('mf_days')) {
            calculateToDate(row);
        }
    });

    rowsWrap.addEventListener('click', function (e) {
        var removeBtn = e.target.closest('.mf_remove_sub');
        if (!removeBtn) return;
        var rows = rowsWrap.querySelectorAll('.mf-subscription-row');
        if (rows.length <= 1) {
            showToast('يجب وجود اشتراك واحد على الأقل', 'warning');
            return;
        }
        var row = removeBtn.closest('.mf-subscription-row');
        if (row) row.remove();
    });

    document.getElementById('mf_add_membership').onclick = function () {
        closeModal();
        openAddMembershipModal();
    };
    document.getElementById('mf_add_sub_row').onclick = createSubscriptionRow;

    document.getElementById('mf_save').onclick = function () {
        var saveBtn = this;
        if (saveBtn.disabled) return;
        var name = document.getElementById('mf_name').value.trim();
        var phone = document.getElementById('mf_phone').value.trim();
        var city = document.getElementById('mf_city').value;
        var birthDate = document.getElementById('mf_birthDate').value;
        if (!birthDate) birthDate = null;
        var finalAddress = city;
        if (!name) { showToast('يرجى إدخال الاسم', 'error'); return; }

        var rowElements = Array.prototype.slice.call(rowsWrap.querySelectorAll('.mf-subscription-row'));
        if (!rowElements.length) {
            showToast('أضف اشتراكاً واحداً على الأقل', 'error');
            return;
        }

        var subscriptionsPayload = [];
        for (var i = 0; i < rowElements.length; i++) {
            var row = rowElements[i];
            var membershipId = row.querySelector('.mf_membership').value;
            if (!membershipId) {
                showToast('يرجى اختيار نوع العضوية لكل اشتراك', 'error');
                return;
            }

            var feeBeforeDiscount = Number(row.querySelector('.mf_fee').value || 0);
            var paid = Number(row.querySelector('.mf_paid').value || 0);
            if (feeBeforeDiscount <= 0) { showToast('سعر الاشتراك يجب أن يكون أكبر من صفر', 'error'); return; }
            if (paid < 0) { showToast('المبلغ المدفوع لا يمكن أن يكون سالباً', 'error'); return; }

            var finalFee = feeBeforeDiscount;
            if (paid > finalFee) {
                showToast('المبلغ المدفوع لا يمكن أن يتجاوز سعر الاشتراك', 'error');
                return;
            }

            var fromVal = row.querySelector('.mf_from').value;
            var toVal = row.querySelector('.mf_to').value;
            if (!toVal) {
                showToast('يرجى تحديد تاريخ انتهاء صحيح لكل اشتراك', 'error');
                return;
            }

            subscriptionsPayload.push({
                membershipId: membershipId,
                from: fromVal,
                to: toVal,
                fee: finalFee,
                paid: paid,
                payMethod: row.querySelector('.mf_pay_method').value,
                bank: row.querySelector('.mf_bank').value,
                paymentType: row.querySelector('.mf_payment_type').value,
                discountPercent: 0,
                total_visits: Number(row.querySelector('.mf_visits').value || 0)
            });
        }

        saveBtn = document.getElementById('mf_save');
        saveBtn.disabled = true;
        saveBtn.textContent = 'جاري الحفظ...';

        runApiAction(function () {
            var first = subscriptionsPayload[0];
            var firstSelect = rowElements[0].querySelector('.mf_membership');
            var firstOpt = firstSelect.options[firstSelect.selectedIndex];
            return API.addSubscriber({
                name: name,
                phone: phone,
                gender: document.getElementById('mf_gender').value,
                city: city,
                birthDate: birthDate,
                addr: finalAddress,
                membershipId: first.membershipId,
                membershipName: firstOpt ? (firstOpt.dataset.name || firstOpt.textContent || '') : '',
                from: first.from,
                to: first.to,
                fee: first.fee,
                paid: first.paid,
                payMethod: first.payMethod,
                bank: first.bank,
                paymentType: first.paymentType,
                discountPercent: 0,
                total_visits: first.total_visits
            });
        }, function (savedSubscriber) {
            if (!savedSubscriber || subscriptionsPayload.length <= 1) {
                showToast('تم إضافة المشترك بنجاح', 'success');
                closeModal();
                navigate(state.currentPage);
                return;
            }

            var restRows = subscriptionsPayload.slice(1);
            return Promise.all(restRows.map(function (rowData, idx) {
                var rowSelect = rowElements[idx + 1].querySelector('.mf_membership');
                var rowOpt = rowSelect.options[rowSelect.selectedIndex];
                return API.addSubscription({
                    subId: savedSubscriber.id,
                    membId: rowData.membershipId,
                    membershipName: rowOpt ? (rowOpt.dataset.name || rowOpt.textContent || '') : '',
                    from: rowData.from,
                    to: rowData.to,
                    fee: rowData.fee,
                    paid: rowData.paid,
                    payMethod: rowData.payMethod,
                    bank: rowData.bank,
                    paymentType: rowData.paymentType,
                    discountPercent: 0,
                    total_visits: rowData.total_visits
                });
            })).then(function () {
                showToast('تم إضافة المشترك وجميع الاشتراكات بنجاح', 'success');
                closeModal();
                navigate(state.currentPage);
            });
        });
    };
}

function openRenewModal(prefill) {
    if (!requirePermission('subscriptions.add', 'ليس لديك صلاحية تجديد/إضافة الاشتراكات')) return;
    var subId = prefill && prefill.subId;
    var subscriber = DATA.subscribers.find(function (s) { return String(s.id) === String(subId); });
    if (!subscriber) {
        showToast('تعذر العثور على المشترك', 'error');
        return;
    }

    var subscriberSubs = DATA.subscriptions.filter(function (s) {
        return String(s.subscriber_id || s.subId || '') === String(subId);
    });

    subscriberSubs.sort(function (a, b) {
        var da = parseDateSafe(a.to_date || a.to || a.subscription_to || a.date_to);
        var db = parseDateSafe(b.to_date || b.to || b.subscription_to || b.date_to);
        return (db ? db.getTime() : 0) - (da ? da.getTime() : 0);
    });

    var body = '<div style="margin-bottom:1rem"><strong>المشترك: </strong>' + esc(subscriber.name) + ' (' + esc(subscriber.id) + ')</div>';
    
    if (subscriberSubs.length === 0) {
        body += '<div style="padding:1.5rem;text-align:center;color:#6b7280;border:1px dashed #d1d5db;border-radius:8px;margin-bottom:1rem">لا يوجد اشتراكات سابقة لهذا المشترك لتجديدها تلقائياً.</div>';
    } else {
        body += '<div style="margin-bottom:1rem"><strong>اختر الاشتراك لتجديده تلقائياً (سيبدأ من اليوم التالي لتاريخ الانتهاء الحالي):</strong></div>';
        body += '<div style="max-height:280px;overflow-y:auto;display:flex;flex-direction:column;gap:8px;margin-bottom:1rem">';
        
        subscriberSubs.forEach(function (s) {
            var fromDateStr = String(s.from_date || s.from || '').slice(0, 10);
            var toDateStr = String(s.to_date || s.to || '').slice(0, 10);
            var membName = s.membership_name || s.name || 'عضوية عامة';
            
            body += '<button type="button" class="btn-renew-select" data-sub-rec-id="' + s.id + '" style="text-align:right;padding:0.75rem;border:1px solid #e5e7eb;border-radius:8px;background:#f9fafb;cursor:pointer;width:100%;transition:all 0.2s">';
            body += '<div style="font-weight:bold;color:#1f2937">' + esc(membName) + '</div>';
            body += '<div style="font-size:0.8rem;color:#4b5563;margin-top:2px">تاريخ البدء: ' + esc(fromDateStr) + ' | تاريخ الانتهاء: ' + esc(toDateStr) + '</div>';
            body += '</button>';
        });
        
        body += '</div>';
    }
    
    if (!document.getElementById('renew-select-style')) {
        var style = document.createElement('style');
        style.id = 'renew-select-style';
        style.innerHTML = '.btn-renew-select:hover { background:#f3f4f6 !important; border-color:#d1d5db !important; transform: translateY(-1px); } .btn-renew-select:active { background:#e5e7eb !important; }';
        document.head.appendChild(style);
    }

    var footer = '<button class="btn-save" id="btn_manual_renew" style="background:#4b5563">تجديد يدوي / اشتراك جديد</button><button class="btn-cancel" onclick="closeModal()">إلغاء</button>';
    openModal('تجديد الاشتراك', body, footer);

    var buttons = document.querySelectorAll('.btn-renew-select');
    buttons.forEach(function (btn) {
        btn.onclick = function () {
            var subRecId = btn.getAttribute('data-sub-rec-id');
            var selectedSub = subscriberSubs.find(function (x) { return String(x.id) === String(subRecId); });
            if (!selectedSub) return;
            
            renewSubscriptionAutomatically(subscriber, selectedSub);
        };
    });

    document.getElementById('btn_manual_renew').onclick = function () {
        closeModal();
        openManualRenewModal(prefill);
    };
}

function renewSubscriptionAutomatically(subscriber, selectedSub) {
    if (!requirePermission('subscriptions.add', 'ليس لديك صلاحية تجديد/إضافة الاشتراكات')) return;
    
    var membership = DATA.membershipTypes.find(function (m) {
        return String(m.id) === String(selectedSub.membership_id);
    }) || null;
    
    var durationDays = 30;
    var prevFrom = parseDateSafe(selectedSub.from_date || selectedSub.from || '');
    var prevTo = parseDateSafe(selectedSub.to_date || selectedSub.to || '');
    if (prevFrom && prevTo) {
        var diffTime = prevTo.getTime() - prevFrom.getTime();
        durationDays = Math.max(1, Math.round(diffTime / (1000 * 60 * 60 * 24)));
    }
    
    if (membership) {
        var totalMembDays = Number(membership.months || 0) * 30 + Number(membership.extra || 0);
        if (totalMembDays > 0) {
            durationDays = totalMembDays;
        }
    }
    
    var nextStartDate = prevTo ? new Date(prevTo.getTime()) : new Date();
    if (prevTo) {
        nextStartDate.setDate(nextStartDate.getDate() + 1);
    }
    var newStartVal = toYmd(nextStartDate);
    
    var nextEndDate = new Date(nextStartDate.getTime());
    nextEndDate.setDate(nextEndDate.getDate() + durationDays);
    var newEndVal = toYmd(nextEndDate);
    
    var fee = membership ? Number(membership.price || 0) : Number(selectedSub.fee || 0);
    var paid = fee;
    
    var saveBtn = document.activeElement;
    var originalHtml = saveBtn ? saveBtn.innerHTML : '';
    if (saveBtn && saveBtn.disabled) return;
    if (saveBtn) {
        saveBtn.disabled = true;
        saveBtn.textContent = 'جاري التجديد تلقائياً...';
    }
    
    runApiAction(function () {
        var totalVisits = (membership && membership.visits_count != null)
            ? membership.visits_count
            : (selectedSub.total_visits != null ? Number(selectedSub.total_visits) : 12);
        return API.renewSubscription({
            subId: subscriber.id,
            membId: selectedSub.membership_id,
            membershipName: selectedSub.membership_name || '',
            from: newStartVal,
            to: newEndVal,
            fee: fee,
            paid: paid,
            payMethod: 'نقدي',
            bank: 'بدون بنك',
            paymentType: 'تجديد',
            total_visits: totalVisits
        }).catch(function (err) {
            if (saveBtn) {
                saveBtn.disabled = false;
                saveBtn.innerHTML = originalHtml;
            }
            throw err;
        });
    }, function () {
        showToast('تم تجديد الاشتراك بنجاح', 'success');
        closeModal();
        navigate(state.currentPage);
    });
}

function openManualRenewModal(prefill) {
    if (!requirePermission('subscriptions.add', 'ليس لديك صلاحية تجديد/إضافة الاشتراكات')) return;
    var subOpts = ''; DATA.subscribers.forEach(function (s) { subOpts += '<option value="' + s.id + '">' + esc(s.name) + ' (' + s.id + ')</option>'; });
    var membOpts = buildMembershipOptionsHtml();
    var body = '<div class="form-group"><label>إختر المشترك</label><select class="form-control" id="rf_sub">' + subOpts + '</select></div>';
    body += '<div class="form-group"><label>العضوية</label><div style="display:flex;gap:8px"><select class="form-control" id="rf_memb" style="flex:1">' + membOpts + '</select><button type="button" class="add-new-btn" id="rf_add_membership" style="white-space:nowrap">+ نوع عضوية</button></div></div>';
    body += '<div class="form-row"><div class="form-group"><label>من تاريخ</label><input type="date" class="form-control" id="rf_from" value="' + new Date().toISOString().split('T')[0] + '" /></div><div class="form-group"><label>المبلغ المدفوع</label><input type="number" class="form-control" id="rf_paid" value="0" /></div></div>';
    body += '<div id="rf_details_wrap" style="display:block;margin-top:.4rem;padding-top:.4rem;border-top:1px dashed #d1d5db">';
    body += '<div class="form-row"><div class="form-group"><label>إلى تاريخ</label><input type="date" class="form-control" id="rf_to" /></div><div class="form-group"><label>عدد الأيام</label><input type="number" class="form-control" id="rf_days" min="1" value="30" /></div></div>';
    body += '<div class="form-row"><div class="form-group"><label>عدد الزيارات</label><input type="number" class="form-control" id="rf_visits" min="0" value="12" /></div><div class="form-group"><label>المبلغ</label><input type="number" class="form-control" id="rf_fee" /></div></div>';
    body += '</div>';
    var footer = '<button class="btn-save" id="rf_save">تجديد</button><button class="btn-cancel" onclick="closeModal()">إلغاء</button>';
    openModal('تجديد الاشتراك', body, footer);
    var renewMembSelect = document.getElementById('rf_memb');
    var renewFeeInput = document.getElementById('rf_fee');
    var renewFromInput = document.getElementById('rf_from');
    var renewSubSelect = document.getElementById('rf_sub');
    var renewToInput = document.getElementById('rf_to');
    var renewDaysInput = document.getElementById('rf_days');
    var renewPaidInput = document.getElementById('rf_paid');
    var renewVisitsInput = document.getElementById('rf_visits');
    
    function calculateRenewToDate() {
        var fromVal = renewFromInput.value;
        var daysVal = Number(renewDaysInput.value || 0);
        var fromDateObj = parseDateSafe(fromVal) || new Date();
        var toDateObj = new Date(fromDateObj.getTime());
        toDateObj.setDate(toDateObj.getDate() + daysVal);
        renewToInput.value = toYmd(toDateObj);
    }

    function calculateRenewDays() {
        var fromDateObj = parseDateSafe(renewFromInput.value);
        var toDateObj = parseDateSafe(renewToInput.value);
        if (fromDateObj && toDateObj) {
            var diffTime = toDateObj.getTime() - fromDateObj.getTime();
            var diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));
            renewDaysInput.value = Math.max(0, diffDays);
        }
    }

    function syncRenewFormFromMembership() {
        var selectedId = String(renewMembSelect.value || '');
        var selected = DATA.membershipTypes.find(function (m) { return String(m.id) === selectedId; }) || null;
        if (!selected) return;
        renewFeeInput.value = Number(selected.price || 0);
        if (renewPaidInput) {
            renewPaidInput.value = Number(selected.price || 0);
        }
        var totalDays = Number(selected.months || 0) * 30 + Number(selected.extra || 0);
        renewDaysInput.value = totalDays || 30;
        if (renewVisitsInput) {
            renewVisitsInput.value = Number(selected.visits_count != null ? selected.visits_count : 12);
        }
        calculateRenewToDate();
    }

    renewMembSelect.onchange = syncRenewFormFromMembership;
    renewFromInput.onchange = function () {
        calculateRenewToDate();
    };
    renewDaysInput.onchange = function () {
        calculateRenewToDate();
    };
    renewDaysInput.oninput = function () {
        calculateRenewToDate();
    };
    renewToInput.onchange = function () {
        calculateRenewDays();
    };

    if (prefill && prefill.subId) {
        renewSubSelect.value = String(prefill.subId);
        var latest = getSubscriberLastSubscription(prefill.subId);
        if (latest) {
            if (latest.membership_id != null) {
                renewMembSelect.value = String(latest.membership_id);
            }
            var latestTo = parseDateSafe(latest.to_date || latest.to || latest.subscription_to);
            var today = new Date();
            today.setHours(0, 0, 0, 0);
            if (latestTo) {
                latestTo.setHours(0, 0, 0, 0);
                latestTo.setDate(latestTo.getDate() + 1);
                renewFromInput.value = toYmd(latestTo > today ? latestTo : today);
            }
        }
    }

    syncRenewFormFromMembership();
    document.getElementById('rf_add_membership').onclick = function () {
        closeModal();
        openAddMembershipModal();
    };

    document.getElementById('rf_save').onclick = function () {
        var saveBtn = this;
        if (saveBtn.disabled) return;
        var fee = Number(document.getElementById('rf_fee').value || 0);
        var paid = Number(document.getElementById('rf_paid').value || 0);
        if (fee <= 0) { showToast('سعر الاشتراك يجب أن يكون أكبر من صفر', 'error'); return; }
        if (paid < 0) { showToast('المبلغ المدفوع لا يمكن أن يكون سالباً', 'error'); return; }

        saveBtn.disabled = true;
        saveBtn.textContent = 'جاري التجديد...';

        var fromVal = document.getElementById('rf_from').value;
        var toVal = document.getElementById('rf_to').value;
        if (!toVal) {
            showToast('يرجى تحديد تاريخ انتهاء صحيح', 'error');
            saveBtn.disabled = false;
            saveBtn.textContent = 'تجديد';
            return;
        }

        runApiAction(function () {
            var selectedOption = renewMembSelect.options[renewMembSelect.selectedIndex];
            return API.renewSubscription({
                subId: document.getElementById('rf_sub').value,
                membId: document.getElementById('rf_memb').value,
                membershipName: selectedOption ? (selectedOption.dataset.name || selectedOption.textContent || '') : '',
                from: fromVal,
                to: toVal,
                fee: fee,
                paid: paid,
                payMethod: 'نقدي',
                bank: 'بدون بنك',
                paymentType: 'تجديد',
                total_visits: Number(document.getElementById('rf_visits').value || 0)
            });
        }, function () {
            showToast('تم تجديد الاشتراك بنجاح', 'success');
            closeModal();
            navigate(state.currentPage);
        });
    };
}

function openEditDebtModal(subscriptionId) {
    var sub = DATA.subscriptions.find(function (x) { return String(x.id) === String(subscriptionId); });
    if (!sub) {
        showToast('تعذر العثور على سجل الدين', 'error');
        return;
    }

    var fee = Number(sub.fee || 0);
    var paid = Number(sub.paid || 0);
    var body = '<div class="form-group"><label>المشترك</label><input class="form-control" value="' + esc(sub.subscriber_name || '') + '" disabled /></div>';
    body += '<div class="form-group"><label>العضوية</label><input class="form-control" value="' + esc(sub.membership_name || '') + '" disabled /></div>';
    body += '<div class="form-row"><div class="form-group"><label>سعر الاشتراك</label><input type="number" class="form-control" id="debt_fee" value="' + fee + '" /></div><div class="form-group"><label>المبلغ المدفوع</label><input type="number" class="form-control" id="debt_paid" value="' + paid + '" /></div></div>';
    body += '<div class="form-group"><label>المتبقي الحالي</label><input class="form-control" value="' + Math.max(fee - paid, 0).toFixed(2) + '" disabled /></div>';

    openModal('تعديل الدين', body, '<button class="btn-save" id="debt_save">حفظ</button><button class="btn-cancel" onclick="closeModal()">إلغاء</button>');
    document.getElementById('debt_save').onclick = function () {
        var newFee = Number(document.getElementById('debt_fee').value || 0);
        var newPaid = Number(document.getElementById('debt_paid').value || 0);
        if (newFee < 0 || newPaid < 0) {
            showToast('القيم لا يمكن أن تكون سالبة', 'error');
            return;
        }
        runApiAction(function () {
            return API.updateSubscriptionDebt(subscriptionId, { fee: newFee, paid: newPaid });
        }, function () {
            showToast('تم تعديل الدين بنجاح', 'success');
            closeModal();
            navigate(state.currentPage);
        });
    };
}

function openPayDebtModal(subscriptionId) {
    var sub = DATA.subscriptions.find(function (x) { return String(x.id) === String(subscriptionId); });
    if (!sub) {
        showToast('تعذر العثور على سجل الدين', 'error');
        return;
    }

    var fee = Number(sub.fee || 0);
    var paid = Number(sub.paid || 0);
    var remaining = Math.max(fee - paid, 0);
    if (remaining <= 0) {
        showToast('لا يوجد مبلغ متبقي على هذا الاشتراك', 'warning');
        return;
    }

    var body = '<div class="form-group"><label>المشترك</label><input class="form-control" value="' + esc(sub.subscriber_name || '') + '" disabled /></div>';
    body += '<div class="form-group"><label>العضوية</label><input class="form-control" value="' + esc(sub.membership_name || '') + '" disabled /></div>';
    body += '<div class="form-group"><label>المبلغ المتبقي</label><input class="form-control" id="debt_remaining" value="' + remaining.toFixed(2) + '" disabled /></div>';
    body += '<div class="form-row"><div class="form-group"><label>طريقة الدفع</label><select class="form-control" id="debt_pay_method"><option>نقدي</option><option>كليك</option><option>فيزا</option></select></div><div class="form-group"><label>البنك</label><select class="form-control" id="debt_pay_bank"><option>بدون بنك</option><option>بنك القاهرة عمان</option><option>البنك العربي</option><option>بنك الإسكان</option></select></div></div>';
    body += '<div class="form-group"><label>المبلغ المدفوع الآن</label><input type="number" class="form-control" id="debt_pay_now" min="0.01" step="0.01" value="' + remaining.toFixed(2) + '" /></div>';

    openModal('دفع الدين', body, '<button class="btn-save" id="debt_pay_save">حفظ</button><button class="btn-cancel" onclick="closeModal()">إلغاء</button>');
    document.getElementById('debt_pay_save').onclick = function () {
        var payNow = Number(document.getElementById('debt_pay_now').value || 0);
        if (payNow <= 0) {
            showToast('يرجى إدخال مبلغ صحيح', 'error');
            return;
        }
        if (payNow > remaining) {
            showToast('المبلغ المدفوع لا يمكن أن يتجاوز المتبقي', 'error');
            return;
        }

        runApiAction(function () {
            var method = document.getElementById('debt_pay_method').value;
            var bank = document.getElementById('debt_pay_bank').value;
            return API.addPayment({
                subId: sub.subscriber_id || sub.subId || '',
                subscription_id: subscriptionId,
                name: sub.subscriber_name || '',
                source: 'تسديد دين',
                desc: 'سداد دين اشتراك: ' + (sub.membership_name || ''),
                amount: payNow,
                type: method,
                bank: bank,
                payment_type: 'سداد دين',
                moveType: 'دائن',
                by: state.currentUser ? String(state.currentUser.email || state.currentUser.name || 'system') : 'system'
            });
        }, function () {
            showToast('تم تسديد جزء من الدين بنجاح', 'success');
            closeModal();
            navigate(state.currentPage);
        });
    };
}

function openEditSubscriptionModal(subscriptionId) {
    var sub = DATA.subscriptions.find(function (x) { return String(x.id) === String(subscriptionId); });
    if (!sub) {
        showToast('تعذر العثور على الاشتراك', 'error');
        return;
    }

    var membOpts = buildMembershipOptionsHtml();
    var fromVal = String(sub.from_date || sub.from || '').slice(0, 10);
    var toVal = String(sub.to_date || sub.to || '').slice(0, 10);
    
    var fromDateObj = parseDateSafe(fromVal);
    var toDateObj = parseDateSafe(toVal);
    var diffDays = 30;
    if (fromDateObj && toDateObj) {
        var diffTime = toDateObj.getTime() - fromDateObj.getTime();
        diffDays = Math.max(1, Math.round(diffTime / (1000 * 60 * 60 * 24)));
    }

    var body = '<div class="form-group"><label>العضوية</label><select class="form-control" id="es_memb">' + membOpts + '</select></div>';
    body += '<div class="form-row"><div class="form-group"><label>من تاريخ</label><input type="date" class="form-control" id="es_from" value="' + esc(fromVal) + '" /></div><div class="form-group"><label>عدد الأيام</label><input type="number" class="form-control" id="es_days" value="' + diffDays + '" min="1" /></div></div>';
    body += '<div class="form-row"><div class="form-group"><label>سعر الاشتراك</label><input type="number" class="form-control" id="es_fee" value="' + Number(sub.fee || 0).toFixed(2) + '" /></div><div class="form-group"><label>المبلغ المدفوع</label><input type="number" class="form-control" id="es_paid" value="' + Number(sub.paid || 0).toFixed(2) + '" /></div></div>';
    body += '<div class="form-row"><div class="form-group"><label>إجمالي الزيارات</label><input type="number" class="form-control" id="es_total_visits" value="' + Number(sub.total_visits || 0) + '" min="0" /></div><div class="form-group"><label>الزيارات المتبقية</label><input type="number" class="form-control" id="es_remaining_visits" value="' + Number(sub.remaining_visits || 0) + '" min="0" /></div></div>';
    body += '<div class="form-group"><label>الحالة</label><select class="form-control" id="es_status"><option' + (String(sub.status || '') === 'فعال' ? ' selected' : '') + '>فعال</option><option' + (String(sub.status || '') === 'منتهي' ? ' selected' : '') + '>منتهي</option><option' + (String(sub.status || '') === 'مجمد' ? ' selected' : '') + '>مجمد</option></select></div>';
    openModal('تعديل الاشتراك', body, '<button class="btn-save" id="es_save">حفظ</button><button class="btn-cancel" onclick="closeModal()">إلغاء</button>');

    var membSelect = document.getElementById('es_memb');
    var feeInput = document.getElementById('es_fee');
    var fromInput = document.getElementById('es_from');
    var daysInput = document.getElementById('es_days');
    if (sub.membership_id != null) {
        membSelect.value = String(sub.membership_id);
    }

    function syncFromMembership() {
        var selectedId = String(membSelect.value || '');
        var selected = DATA.membershipTypes.find(function (m) { return String(m.id) === selectedId; }) || null;
        if (!selected) return;
        if (!feeInput.value || Number(feeInput.value) <= 0) {
            feeInput.value = Number(selected.price || 0).toFixed(2);
        }
        var totalDays = Number(selected.months || 0) * 30 + Number(selected.extra || 0);
        daysInput.value = totalDays || 30;
    }

    membSelect.onchange = syncFromMembership;

    document.getElementById('es_save').onclick = function () {
        var saveBtn = this;
        if (saveBtn.disabled) return;
        var fee = Number(feeInput.value || 0);
        var paid = Number(document.getElementById('es_paid').value || 0);
        if (fee <= 0) {
            showToast('سعر الاشتراك يجب أن يكون أكبر من صفر', 'error');
            return;
        }
        if (paid < 0 || paid > fee) {
            showToast('المبلغ المدفوع غير صالح', 'error');
            return;
        }

        saveBtn.disabled = true;
        saveBtn.textContent = 'جاري الحفظ...';

        var fromVal = fromInput.value;
        var daysVal = Number(daysInput.value || 30);
        var fromDateObj = parseDateSafe(fromVal) || new Date();
        var toDateObj = new Date(fromDateObj.getTime());
        toDateObj.setDate(toDateObj.getDate() + daysVal);
        var calculatedToYmd = toYmd(toDateObj);

        runApiAction(function () {
            var selectedOption = membSelect.options[membSelect.selectedIndex];
            return API.updateSubscriptionRecord(subscriptionId, {
                membId: membSelect.value,
                membershipName: selectedOption ? (selectedOption.dataset.name || selectedOption.textContent || '') : '',
                from: fromVal,
                to: calculatedToYmd,
                fee: fee,
                paid: paid,
                status: document.getElementById('es_status').value,
                total_visits: Number(document.getElementById('es_total_visits').value || 0),
                remaining_visits: Number(document.getElementById('es_remaining_visits').value || 0)
            });
        }, function () {
            showToast('تم تعديل الاشتراك بنجاح', 'success');
            closeModal();
            navigate(state.currentPage);
        });
    };
}

function openPayEmployeeSalaryModal(employeeId) {
    var emp = DATA.employees.find(function (x) { return String(x.id) === String(employeeId); });
    if (!emp) {
        showToast('تعذر العثور على الموظف', 'error');
        return;
    }

    var salary = Number(
        emp.salary != null ? emp.salary
            : (emp.monthly_salary != null ? emp.monthly_salary
                : (emp.salary_amount != null ? emp.salary_amount : 0))
    );
    if (isNaN(salary)) {
        var rawSalary = String(emp.salary != null ? emp.salary : (emp.monthly_salary != null ? emp.monthly_salary : (emp.salary_amount != null ? emp.salary_amount : ''))).trim();
        var normalizedSalary = rawSalary
            .replace(/\u0660/g, '0').replace(/\u0661/g, '1').replace(/\u0662/g, '2').replace(/\u0663/g, '3').replace(/\u0664/g, '4')
            .replace(/\u0665/g, '5').replace(/\u0666/g, '6').replace(/\u0667/g, '7').replace(/\u0668/g, '8').replace(/\u0669/g, '9')
            .replace(/\u06F0/g, '0').replace(/\u06F1/g, '1').replace(/\u06F2/g, '2').replace(/\u06F3/g, '3').replace(/\u06F4/g, '4')
            .replace(/\u06F5/g, '5').replace(/\u06F6/g, '6').replace(/\u06F7/g, '7').replace(/\u06F8/g, '8').replace(/\u06F9/g, '9')
            .replace(/،/g, '.')
            .replace(/,/g, '.')
            .replace(/[^0-9.\-]/g, '');
        salary = Number(normalizedSalary || 0);
    }
    if (salary <= 0) {
        showToast('لا يوجد راتب محدد لهذا الموظف', 'warning');
        return;
    }

    var today = toYmd(new Date());
    var body = '<div class="form-group"><label>الموظف</label><input class="form-control" value="' + esc(emp.name || '') + '" disabled /></div>';
    body += '<div class="form-group"><label>الراتب المحدد</label><input class="form-control" value="' + salary.toFixed(2) + '" disabled /></div>';
    body += '<div class="form-row"><div class="form-group"><label>طريقة الدفع</label><select class="form-control" id="salary_pay_method"><option>نقدي</option><option>كليك</option><option>فيزا</option></select></div><div class="form-group"><label>البنك</label><select class="form-control" id="salary_pay_bank"><option>بدون بنك</option><option>بنك القاهرة عمان</option><option>البنك العربي</option><option>بنك الإسكان</option></select></div></div>';
    body += '<div class="form-group"><label>المبلغ المدفوع الآن</label><input type="number" class="form-control" id="salary_pay_now" min="0.01" step="0.01" value="' + salary.toFixed(2) + '" /></div>';

    openModal('دفع راتب الموظف', body, '<button class="btn-save" id="salary_pay_save">حفظ</button><button class="btn-cancel" onclick="closeModal()">إلغاء</button>');
    document.getElementById('salary_pay_save').onclick = function () {
        var payNow = Number(document.getElementById('salary_pay_now').value || 0);
        if (payNow <= 0) {
            showToast('يرجى إدخال مبلغ صحيح', 'error');
            return;
        }

        runApiAction(function () {
            var method = document.getElementById('salary_pay_method').value;
            var bank = document.getElementById('salary_pay_bank').value;
            return Promise.all([
                API.addExpense({
                    name: 'راتب - ' + emp.name,
                    amount: payNow,
                    date: today,
                    category: 'رواتب موظفين'
                }),
                API.addPayment({
                    subId: emp.id,
                    name: emp.name || '',
                    source: 'راتب موظف',
                    desc: 'دفع راتب موظف: ' + (emp.name || ''),
                    amount: payNow,
                    type: method,
                    bank: bank,
                    payment_type: 'راتب',
                    moveType: 'مدين',
                    by: state.currentUser ? String(state.currentUser.email || state.currentUser.name || 'system') : 'system'
                })
            ]);
        }, function () {
            showToast('تم دفع الراتب وتسجيله ضمن المصاريف', 'success');
            closeModal();
            navigate(state.currentPage);
        });
    };
}

function openDeleteConfirm(msg, onConfirm) {
    var body = '<p style="font-size:0.9rem;text-align:center;padding:0.5rem 0">' + msg + '</p>';
    var footer = '<button class="btn-danger" id="dc_yes">نعم، حذف</button><button class="btn-cancel" onclick="closeModal()">إلغاء</button>';
    openModal('تأكيد الحذف', body, footer);
    document.getElementById('dc_yes').onclick = function () { onConfirm(); closeModal(); };
}

function openPaymentDeleteConfirm(onRestore, onDeleteOnly) {
    var body = '<p style="font-size:0.9rem;text-align:center;padding:0.5rem 0">هل تريد إعادة هذا المبلغ كدين على المشترك، أم مجرد حذف الدفعة نهائياً؟</p>';
    var footer = '<button class="btn-info" id="pdc_restore">إعادة المبلغ كدين</button><button class="btn-danger" id="pdc_delete">حذف فقط</button><button class="btn-cancel" onclick="closeModal()">إلغاء</button>';
    openModal('خيارات حذف الدفعة', body, footer);
    document.getElementById('pdc_restore').onclick = function () { onRestore(); closeModal(); };
    document.getElementById('pdc_delete').onclick = function () { onDeleteOnly(); closeModal(); };
}

function openInfoModal(title, data) {
    var body = '<div class="info-grid">';
    for (var key in data) { body += '<div class="info-item"><div class="info-label">' + esc(key) + '</div><div class="info-value">' + esc(data[key]) + '</div></div>'; }
    body += '</div>';
    openModal(title, body, '<button class="btn-cancel" onclick="closeModal()">إغلاق</button>');
}

function openEditSubscriberModal(sub) {
    var membOpts = buildMembershipOptionsHtml();
    var today = new Date().toISOString().split('T')[0];
    var cityOptions = ['عمّان', 'الزرقاء', 'إربد', 'العقبة', 'السلط', 'الكرك', 'المفرق', 'مادبا', 'جرش', 'عجلون', 'الطفيلة', 'معان'];
    var cityValue = String(sub.city || '').trim();
    var addrText = String(sub.addr || '').trim();
    if (!cityValue && addrText) {
        var addrParts = addrText.split(' - ');
        cityValue = String(addrParts.shift() || '').trim();
    }
    if (!cityValue) cityValue = 'عمّان';
    var cityHtml = '';
    cityOptions.forEach(function (city) {
        cityHtml += '<option value="' + esc(city) + '"' + (normalizeText(cityValue) === normalizeText(city) ? ' selected' : '') + '>' + esc(city) + '</option>';
    });

    var body = '<div class="form-row"><div class="form-group"><label>الاسم</label><input class="form-control" id="ef_name" value="' + esc(sub.name || '') + '" /></div><div class="form-group"><label>الهاتف</label><input class="form-control" id="ef_phone" value="' + esc(sub.phone || '') + '" /></div></div>';
    body += '<div class="form-row"><div class="form-group"><label>العنوان</label><select class="form-control" id="ef_city">' + cityHtml + '</select></div><div class="form-group"><label>تاريخ الميلاد</label><input type="date" class="form-control" id="ef_birthDate" value="' + esc(String(sub.birthDate || sub.birthdate || sub.birth_date || sub.date_of_birth || '').slice(0, 10)) + '" /></div></div>';
    body += '<div class="form-row"><div class="form-group"><label>الجنس</label><select class="form-control" id="ef_gender"><option' + (normalizeText(sub.gender || '') === normalizeText('أنثى') ? ' selected' : '') + '>أنثى</option><option' + (normalizeText(sub.gender || '') === normalizeText('ذكر') ? ' selected' : '') + '>ذكر</option></select></div></div>';
    body += '<div class="form-group"><label>الحالة</label><select class="form-control" id="ef_status"><option' + (sub.status === 'فعال' ? ' selected' : '') + '>فعال</option><option' + (sub.status === 'غير فعال' ? ' selected' : '') + '>غير فعال</option><option' + (sub.status === 'مجمد' ? ' selected' : '') + '>مجمد</option></select></div>';
    body += '<div class="form-group" style="margin-top:.4rem"><label><input type="checkbox" id="ef_add_sub_toggle" /> إضافة اشتراك جديد لهذا المشترك</label></div>';
    body += '<div id="ef_sub_wrap" style="display:none;border-top:1px solid #e5e7eb;padding-top:.7rem">';
    body += '<div class="form-group"><label>العضوية</label><select class="form-control" id="ef_memb">' + membOpts + '</select></div>';
    body += '<div class="form-row"><div class="form-group"><label>من تاريخ</label><input type="date" class="form-control" id="ef_from" value="' + today + '" /></div><div class="form-group"><label>المبلغ المدفوع</label><input type="number" class="form-control" id="ef_paid" min="0" step="0.01" value="0" /></div></div>';
    body += '<div style="margin-bottom:0.8rem;text-align:right"><button type="button" class="add-new-btn" id="ef_toggle_details" style="font-size:0.75rem;padding:0.25rem 0.5rem;background:#4b5563">تفاصيل العضوية 👁️</button></div>';
    body += '<div id="ef_details_wrap" style="display:none;margin-top:.4rem;padding-top:.4rem;border-top:1px dashed #d1d5db">';
    body += '<div class="form-group"><label>عدد الأيام</label><input type="number" class="form-control" id="ef_days" min="1" value="30" /></div>';
    body += '<div class="form-group"><label>سعر الاشتراك</label><input type="number" class="form-control" id="ef_fee" min="0" step="0.01" /></div>';
    body += '</div>';
    body += '</div>';
    var footer = '<button class="btn-save" id="ef_save">حفظ التعديلات</button><button class="btn-cancel" onclick="closeModal()">إلغاء</button>';
    openModal('تعديل المشترك - ' + sub.name, body, footer);

    var addSubToggle = document.getElementById('ef_add_sub_toggle');
    var subWrap = document.getElementById('ef_sub_wrap');
    var membSelect = document.getElementById('ef_memb');
    var fromInput = document.getElementById('ef_from');
    var daysInput = document.getElementById('ef_days');
    var feeInput = document.getElementById('ef_fee');

    var toggleDetailsEl = document.getElementById('ef_toggle_details');
    var detailsWrapEl = document.getElementById('ef_details_wrap');
    toggleDetailsEl.onclick = function () {
        if (detailsWrapEl.style.display === 'none') {
            detailsWrapEl.style.display = 'block';
            toggleDetailsEl.textContent = 'إخفاء التفاصيل 🙈';
        } else {
            detailsWrapEl.style.display = 'none';
            toggleDetailsEl.textContent = 'تفاصيل العضوية 👁️';
        }
    };

    function syncEditSubscriptionFromMembership(forceFee) {
        if (!membSelect) return;
        var selectedId = String(membSelect.value || '');
        var selected = DATA.membershipTypes.find(function (m) { return String(m.id) === selectedId; }) || null;
        if (!selected) return;
        if (forceFee || !feeInput.value) {
            feeInput.value = Number(selected.price || 0).toFixed(2);
        }
        if (daysInput) {
            daysInput.value = Number(selected.months || 0) * 30 + Number(selected.extra || 0);
        }
    }

    addSubToggle.onchange = function () {
        subWrap.style.display = addSubToggle.checked ? 'block' : 'none';
        if (addSubToggle.checked) syncEditSubscriptionFromMembership(false);
    };
    if (membSelect) membSelect.onchange = function () { syncEditSubscriptionFromMembership(true); };
    syncEditSubscriptionFromMembership(false);

    document.getElementById('ef_save').onclick = function () {
        var saveBtn = this;
        if (saveBtn.disabled) return;
        var phone = String(document.getElementById('ef_phone').value || '').trim();

        var fee = Number(document.getElementById('ef_fee').value || 0);
        var paid = Number(document.getElementById('ef_paid').value || 0);
        if (addSubToggle.checked) {
            if (!membSelect.value) { showToast('يرجى اختيار نوع العضوية', 'error'); return; }
            if (fee <= 0) { showToast('سعر الاشتراك يجب أن يكون أكبر من صفر', 'error'); return; }
            if (paid < 0 || paid > fee) { showToast('المبلغ المدفوع غير صالح', 'error'); return; }
        }

        saveBtn.disabled = true;
        saveBtn.textContent = 'جاري الحفظ...';

        runApiAction(function () {
            var city = document.getElementById('ef_city').value;
            var finalAddress = city;
            return API.updateSubscriber(sub.id, {
                name: document.getElementById('ef_name').value,
                phone: phone,
                gender: document.getElementById('ef_gender').value,
                city: city,
                birthDate: document.getElementById('ef_birthDate').value || null,
                addr: finalAddress,
                status: document.getElementById('ef_status').value
            }).then(function () {
                if (!addSubToggle.checked) return { updatedOnly: true };
                var selectedOption = membSelect.options[membSelect.selectedIndex];
                var fromVal = document.getElementById('ef_from').value;
                var daysVal = Number(document.getElementById('ef_days').value || 30);
                var fromDateObj = parseDateSafe(fromVal) || new Date();
                var toDateObj = new Date(fromDateObj.getTime());
                toDateObj.setDate(toDateObj.getDate() + daysVal);
                var calculatedToYmd = toYmd(toDateObj);

                return API.renewSubscription({
                    subId: sub.id,
                    membId: membSelect.value,
                    membershipName: selectedOption ? (selectedOption.dataset.name || selectedOption.textContent || '') : '',
                    from: fromVal,
                    to: calculatedToYmd,
                    fee: fee,
                    paid: paid,
                    payMethod: 'نقدي',
                    bank: 'بدون بنك',
                    paymentType: 'تجديد'
                });
            });
        }, function () {
            showToast(addSubToggle.checked ? 'تم تعديل المشترك وإضافة اشتراك جديد' : 'تم التعديل بنجاح', 'success');
            closeModal();
            navigate(state.currentPage);
        });
    };
}

function openAddExpenseModal() {
    if (!requirePermission('expenses.add', 'ليس لديك صلاحية إضافة مصروف')) return;
    var catOpts = ''; var cats = getFilterOptions('expenseCategory'); cats.forEach(function (c, i) { if (i > 0) catOpts += '<option>' + esc(c) + '</option>'; }); catOpts += '<option>أخرى</option>';
    var body = '<div class="form-row"><div class="form-group"><label>الاسم <span style="color:#ef4444">*</span></label><input class="form-control" id="xf_name" /></div><div class="form-group"><label>المبلغ <span style="color:#ef4444">*</span></label><input type="number" class="form-control" id="xf_amount" min="0" step="0.01" value="0.00" /></div></div>';
    body += '<div class="form-row"><div class="form-group"><label>النوع <span style="color:#ef4444">*</span></label><select class="form-control" id="xf_type"><option value="يومي">يومي</option><option value="شهري">شهري</option><option value="سنوي">سنوي</option><option value="طارئ">طارئ</option></select></div><div class="form-group"><label>الفئة</label><select class="form-control" id="xf_cat">' + catOpts + '</select></div></div>';
    body += '<div class="form-row"><div class="form-group"><label>حالة الدفع</label><select class="form-control" id="xf_payment_status"><option value="غير مدفوع">غير مدفوع</option><option value="مدفوع">مدفوع</option></select></div><div class="form-group"><label>تاريخ الاستحقاق</label><input type="date" class="form-control" id="xf_due_date" value="' + new Date().toISOString().split('T')[0] + '" /></div></div>';
    body += '<div class="form-group"><label>التاريخ <span style="color:#ef4444">*</span></label><input type="date" class="form-control" id="xf_date" value="' + new Date().toISOString().split('T')[0] + '" /></div>';
    body += '<div class="form-group"><label>الوصف</label><textarea class="form-control" id="xf_desc" rows="3"></textarea></div>';
    var footer = '<button class="btn-save" id="xf_save">حفظ</button><button class="btn-cancel" onclick="closeModal()">رجوع</button>';
    openModal('إضافة مصروف جديد', body, footer);
    document.getElementById('xf_type').onchange = function () {
        var dueInput = document.getElementById('xf_due_date');
        if (dueInput && !dueInput.value) dueInput.value = new Date().toISOString().split('T')[0];
    };
    document.getElementById('xf_save').onclick = function () {
        var n = document.getElementById('xf_name').value.trim(); if (!n) { showToast('يرجى إدخال الاسم', 'error'); return; }
        var amount = Number(document.getElementById('xf_amount').value || 0);
        if (amount <= 0) { showToast('يرجى إدخال مبلغ صحيح', 'error'); return; }
        var paymentStatus = document.getElementById('xf_payment_status').value;
        runApiAction(function () {
            return API.addExpense({
                name: n,
                amount: amount,
                date: document.getElementById('xf_date').value,
                category: document.getElementById('xf_cat').value,
                expense_type: document.getElementById('xf_type').value,
                description: document.getElementById('xf_desc').value,
                payment_status: paymentStatus,
                status: paymentStatus,
                paid_at: paymentStatus === 'مدفوع' ? document.getElementById('xf_date').value : '',
                next_due_date: document.getElementById('xf_due_date').value
            });
        }, function () {
            showToast('تم إضافة المصروف', 'success');
            closeModal();
            navigate(state.currentPage);
        });
    };
}

function openEditExpenseModal(expenseId) {
    if (!requirePermission('expenses.edit', 'ليس لديك صلاحية تعديل المصروفات')) return;
    var expense = DATA.expenses.find(function (x) { return String(x.id) === String(expenseId); });
    if (!expense) {
        showToast('تعذر العثور على المصروف', 'error');
        return;
    }

    var catOpts = '';
    var cats = getFilterOptions('expenseCategory');
    cats.forEach(function (c, i) {
        if (i > 0) {
            var selected = normalizeText(c) === normalizeText(expense.category || '') ? ' selected' : '';
            catOpts += '<option' + selected + '>' + esc(c) + '</option>';
        }
    });
    if (!catOpts) catOpts = '<option>أخرى</option>';

    var typeValue = String(expense.expense_type || expense.type || 'يومي');
    var body = '<div class="form-row"><div class="form-group"><label>الاسم <span style="color:#ef4444">*</span></label><input class="form-control" id="xef_name" value="' + esc(expense.name || '') + '" /></div><div class="form-group"><label>المبلغ <span style="color:#ef4444">*</span></label><input type="number" class="form-control" id="xef_amount" min="0" step="0.01" value="' + Number(expense.amount || 0).toFixed(2) + '" /></div></div>';
    body += '<div class="form-row"><div class="form-group"><label>النوع <span style="color:#ef4444">*</span></label><select class="form-control" id="xef_type"><option value="يومي"' + (normalizeText(typeValue) === normalizeText('يومي') ? ' selected' : '') + '>يومي</option><option value="شهري"' + (normalizeText(typeValue) === normalizeText('شهري') ? ' selected' : '') + '>شهري</option><option value="سنوي"' + (normalizeText(typeValue) === normalizeText('سنوي') ? ' selected' : '') + '>سنوي</option><option value="طارئ"' + (normalizeText(typeValue) === normalizeText('طارئ') ? ' selected' : '') + '>طارئ</option></select></div><div class="form-group"><label>الفئة</label><select class="form-control" id="xef_cat">' + catOpts + '</select></div></div>';
    var expenseState = getExpensePaymentState(expense);
    body += '<div class="form-row"><div class="form-group"><label>حالة الدفع</label><select class="form-control" id="xef_payment_status"><option value="غير مدفوع"' + (!expenseState.isPaid ? ' selected' : '') + '>غير مدفوع</option><option value="مدفوع"' + (expenseState.isPaid ? ' selected' : '') + '>مدفوع</option></select></div><div class="form-group"><label>تاريخ الاستحقاق</label><input type="date" class="form-control" id="xef_due_date" value="' + esc(String(expense.next_due_date || getExpenseRenewalDate(expense, expense.date || expense.addDate || new Date().toISOString().split('T')[0]))).slice(0, 10) + '" /></div></div>';
    body += '<div class="form-group"><label>التاريخ <span style="color:#ef4444">*</span></label><input type="date" class="form-control" id="xef_date" value="' + esc(String(expense.date || '').slice(0, 10) || new Date().toISOString().split('T')[0]) + '" /></div>';
    body += '<div class="form-group"><label>الوصف</label><textarea class="form-control" id="xef_desc" rows="3">' + esc(expense.description || expense.desc || '') + '</textarea></div>';
    var footer = '<button class="btn-save" id="xef_save">حفظ</button><button class="btn-cancel" onclick="closeModal()">رجوع</button>';
    openModal('تعديل المصروف', body, footer);

    document.getElementById('xef_save').onclick = function () {
        var n = document.getElementById('xef_name').value.trim();
        if (!n) { showToast('يرجى إدخال الاسم', 'error'); return; }
        var amount = Number(document.getElementById('xef_amount').value || 0);
        if (amount <= 0) { showToast('يرجى إدخال مبلغ صحيح', 'error'); return; }

        runApiAction(function () {
            var nextStatus = document.getElementById('xef_payment_status').value;
            return API.updateExpense(expenseId, {
                name: n,
                amount: amount,
                date: document.getElementById('xef_date').value,
                category: document.getElementById('xef_cat').value,
                expense_type: document.getElementById('xef_type').value,
                description: document.getElementById('xef_desc').value,
                payment_status: nextStatus,
                status: nextStatus,
                paid_at: nextStatus === 'مدفوع' ? (expense.paid_at || document.getElementById('xef_date').value) : '',
                next_due_date: document.getElementById('xef_due_date').value
            });
        }, function () {
            showToast('تم تعديل المصروف', 'success');
            closeModal();
            navigate(state.currentPage);
        });
    };
}

function openAddEmployeeModal() {
    if (!requirePermission('employees.add', 'ليس لديك صلاحية إضافة موظف')) return;
    var body = '<div class="form-row"><div class="form-group"><label>الاسم الكامل</label><input class="form-control" id="empf_name" /></div><div class="form-group"><label>رقم الهاتف</label><input class="form-control" id="empf_phone" /></div></div>';
    body += '<div class="form-group"><label>البريد الإلكتروني</label><input type="email" class="form-control" id="empf_email" /></div>';
    body += '<div class="form-group"><label>كلمة المرور</label><input type="password" class="form-control" id="empf_password" autocomplete="new-password" /></div>';
    body += '<div class="form-row"><div class="form-group"><label>الدور</label><select class="form-control" id="empf_role">' + buildRoleOptionsHtml('موظف') + '</select></div><div class="form-group"><label>نوع الدوام</label><select class="form-control" id="empf_shift"><option>دوام كامل</option><option>دوام جزئي</option></select></div></div>';
    body += '<div class="form-group"><label>نوع الوظيفة</label><select class="form-control" id="empf_job"><option>مدرب</option><option>موظف استقبال</option><option>مدير</option><option>فني صيانة</option><option>تنظيف</option><option>مبيعات</option></select></div>';
    body += '<div class="form-group"><label>الراتب الشهري (اختياري)</label><input type="number" class="form-control" id="empf_salary" min="0" step="0.01" /></div>';
    var footer = '<button class="btn-save" id="empf_save">حفظ</button><button class="btn-cancel" onclick="closeModal()">إلغاء</button>';
    openModal('إضافة موظف جديد', body, footer);
    document.getElementById('empf_save').onclick = function () {
        var n = document.getElementById('empf_name').value.trim(); if (!n) { showToast('يرجى إدخال الاسم', 'error'); return; }
        var email = String(document.getElementById('empf_email').value || '').trim().toLowerCase();
        var password = String(document.getElementById('empf_password').value || '');
        if (!email || email.indexOf('@') === -1) { showToast('يرجى إدخال بريد إلكتروني صالح', 'error'); return; }
        if (password.length < 6) { showToast('كلمة المرور يجب أن تكون 6 أحرف على الأقل', 'error'); return; }
        runApiAction(function () {
            return API.addEmployee({ name: n, phone: document.getElementById('empf_phone').value, email: document.getElementById('empf_email').value, password: password, role: document.getElementById('empf_role').value, shiftType: document.getElementById('empf_shift').value, job_title: document.getElementById('empf_job').value, salary: document.getElementById('empf_salary').value });
        }, function () {
            showToast('تم إضافة الموظف', 'success');
            closeModal();
            navigate(state.currentPage);
        });
    };
}

function openAddMembershipModal() {
    if (!requirePermission('memberships.add', 'ليس لديك صلاحية إضافة عضوية')) return;
    var body = '<div class="form-group"><label>اسم العضوية</label><input class="form-control" id="mbf_name" /></div>';
    body += '<div class="form-row"><div class="form-group"><label>السعر</label><input type="number" class="form-control" id="mbf_price" /></div><div class="form-group"><label>عدد أيام الاشتراك</label><input type="number" class="form-control" id="mbf_days" value="30" min="1" /></div></div>';
    body += '<div class="form-row"><div class="form-group"><label>عدد الزيارات *</label><input type="number" class="form-control" id="mbf_visits_count" min="1" value="12" /></div></div>';
    body += '<div class="form-group"><label>الوصف</label><textarea class="form-control" id="mbf_desc" rows="2"></textarea></div>';
    body += '<div class="form-group"><label><input type="checkbox" id="mbf_show_users" /> إظهار للمشتركين</label></div>';
    var footer = '<button class="btn-save" id="mbf_save">حفظ</button><button class="btn-cancel" onclick="closeModal()">إلغاء</button>';
    openModal('إضافة عضوية جديدة', body, footer);
    var visitsCountEl = document.getElementById('mbf_visits_count');
    document.getElementById('mbf_save').onclick = function () {
        var saveBtn = this;
        if (saveBtn.disabled) return;
        var n = document.getElementById('mbf_name').value.trim(); if (!n) { showToast('يرجى إدخال الاسم', 'error'); return; }
        var allowVisits = true;
        var visitsCount = Number(visitsCountEl.value || 12);
        if (visitsCount <= 0) { showToast('يرجى إدخال عدد زيارات صحيح', 'error'); return; }
        
        saveBtn.disabled = true;
        saveBtn.textContent = 'جاري الحفظ...';

        var totalDays = Number(document.getElementById('mbf_days').value || 30);
        var calculatedMonths = Math.floor(totalDays / 30);
        var calculatedExtra = totalDays % 30;
        if (calculatedMonths < 1) {
            calculatedMonths = 1;
            calculatedExtra = totalDays - 30;
        }

        runApiAction(function () {
            return API.addMembership({
                name: n,
                price: document.getElementById('mbf_price').value,
                months: calculatedMonths,
                extra: calculatedExtra,
                membership_kind: 'normal',
                discount_percent: 0,
                badge_icon: '',
                membership_preset: '',
                allow_visits: true,
                visits_count: Math.floor(visitsCount),
                converted_price: (document.getElementById('mbf_converted') ? document.getElementById('mbf_converted').value : 0),
                description: document.getElementById('mbf_desc').value,
                show_for_users: !!document.getElementById('mbf_show_users').checked,
                from: '2000-01-01',
                to: '2099-12-31'
            });
        }, function () {
            showToast('تم إضافة العضوية', 'success');
            closeModal();
            navigate(state.currentPage);
        });
    };
}

function openEditMembershipModal(m) {
    var creatorMeta = getRecordCreatorMeta(m);
    var totalDays = Number(m.months || 0) * 30 + Number(m.extra || 0);
    var body = '<div class="form-group"><label>اسم العضوية</label><input class="form-control" id="embf_name" value="' + esc(m.name || '') + '" /></div>';
    body += '<div class="form-row"><div class="form-group"><label>السعر</label><input type="number" class="form-control" id="embf_price" value="' + Number(m.price || 0) + '" /></div><div class="form-group"><label>عدد الأيام</label><input type="number" class="form-control" id="embf_days" value="' + totalDays + '" min="1" /></div></div>';
    body += '<div class="form-row"><div class="form-group"><label>السعر المحول ($)</label><input type="number" class="form-control" id="embf_converted" value="' + Number(m.converted_price || 0) + '" step="0.01" /></div></div>';
    body += '<div class="form-row"><div class="form-group"><label>عدد الزيارات *</label><input type="number" class="form-control" id="embf_visits_count" min="1" value="' + Number(m.visits_count != null ? m.visits_count : 12) + '" /></div></div>';
    body += '<div class="form-row"><div class="form-group"><label>أضيف بواسطة (الاسم)</label><input class="form-control" value="' + esc(creatorMeta.username) + '" disabled /></div><div class="form-group"><label>أضيف بواسطة (البريد)</label><input class="form-control" value="' + esc(creatorMeta.email) + '" disabled /></div></div>';
    body += '<div class="form-group"><label>الوصف</label><textarea class="form-control" id="embf_desc" rows="2">' + esc(m.description || '') + '</textarea></div>';
    body += '<div class="form-group"><label><input type="checkbox" id="embf_show_users"' + ((m.show_for_users === true || m.show_for_users === 'true' || Number(m.show_for_users || 0) === 1) ? ' checked' : '') + ' /> إظهار للمشتركين</label></div>';
    openModal('تعديل نوع العضوية', body, '<button class="btn-save" id="embf_save">حفظ</button><button class="btn-cancel" onclick="closeModal()">إلغاء</button>');
    var visitsCountEl = document.getElementById('embf_visits_count');

    document.getElementById('embf_save').onclick = function () {
        var saveBtn = this;
        if (saveBtn.disabled) return;
        var allowVisits = true;
        var visitsCount = Number(visitsCountEl.value || 12);
        if (visitsCount <= 0) { showToast('يرجى إدخال عدد زيارات صحيح', 'error'); return; }
        
        saveBtn.disabled = true;
        saveBtn.textContent = 'جاري الحفظ...';

        var totalDays = Number(document.getElementById('embf_days').value || 30);
        var calculatedMonths = Math.floor(totalDays / 30);
        var calculatedExtra = totalDays % 30;
        if (calculatedMonths < 1) {
            calculatedMonths = 1;
            calculatedExtra = totalDays - 30;
        }

        runApiAction(function () {
            return API.updateMembership(m.id, {
                name: document.getElementById('embf_name').value,
                price: Number(document.getElementById('embf_price').value || 0),
                months: calculatedMonths,
                extra: calculatedExtra,
                membership_kind: 'normal',
                discount_percent: 0,
                badge_icon: '',
                membership_preset: '',
                allow_visits: true,
                visits_count: Math.floor(visitsCount),
                converted_price: Number(document.getElementById('embf_converted').value || 0),
                description: document.getElementById('embf_desc').value,
                show_for_users: !!document.getElementById('embf_show_users').checked,
                from: '2000-01-01',
                to: '2099-12-31'
            });
        }, function () {
            showToast('تم تعديل نوع العضوية', 'success');
            closeModal();
            navigate('memberships');
        });
    };
}

function openAddCheckinModal() {
    if (!requirePermission('checkins.add', 'ليس لديك صلاحية إضافة دخول مشترك')) return;
    var subOpts = '';
    DATA.subscribers.forEach(function (s) { subOpts += '<option value="' + s.id + '">' + esc(s.name) + '</option>'; });

    var now = new Date();
    var localNow = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
    function toSqlDateTime(v) {
        var s = String(v || '').trim();
        if (!s) return '';
        return s.replace('T', ' ') + ':00';
    }

    var body = '<div class="form-row"><div class="form-group"><label>اسم المشترك <span style="color:#ef4444">*</span></label><select class="form-control" id="cf_sub">' + subOpts + '</select></div><div class="form-group"><label>تاريخ الدخول <span style="color:#ef4444">*</span></label><input type="datetime-local" class="form-control" id="cf_date" value="' + esc(localNow) + '" /></div></div>';
    body += '<div class="form-group"><label>العضوية</label><select class="form-control" id="cf_memb"></select></div>';
    var footer = '<button class="btn-save" id="cf_save">حفظ</button><button class="btn-cancel" onclick="closeModal()">رجوع</button>';
    openModal('إضافة دخول مشترك جديد', body, footer);

    var subEl = document.getElementById('cf_sub');
    var membEl = document.getElementById('cf_memb');
    var saveBtn = document.getElementById('cf_save');

    function rebuildSubscriberMemberships() {
        var selectedSubscriberId = subEl ? String(subEl.value || '') : '';
        var today = new Date();
        today.setHours(0, 0, 0, 0);

        var subs = DATA.subscriptions.filter(function (sub) {
            var sid = String(sub.subscriber_id || sub.subId || '');
            if (sid !== selectedSubscriberId) return false;

            var fromDate = parseDateSafe(sub.from_date || sub.from || '');
            var toDate = parseDateSafe(sub.to_date || sub.to || '');
            if (fromDate && toDate) {
                fromDate.setHours(0, 0, 0, 0);
                toDate.setHours(0, 0, 0, 0);
                if (today.getTime() < fromDate.getTime() || today.getTime() > toDate.getTime()) return false;
            }

            var statusText = normalizeText(sub.status || '');
            if (statusText && statusText !== normalizeText('فعال')) return false;
            return true;
        });

        subs.sort(function (a, b) {
            return String(b.to_date || b.to || '').localeCompare(String(a.to_date || a.to || ''));
        });

        var seenMembership = {};
        var opts = '';
        subs.forEach(function (sub) {
            var membId = String(sub.membership_id != null ? sub.membership_id : '');
            var membName = String(sub.membership_name || '').trim();
            var key = membId || normalizeText(membName);
            if (!key || seenMembership[key]) return;
            seenMembership[key] = true;
            opts += '<option value="' + esc(membId) + '" data-name="' + esc(membName) + '">' + esc(membName || '—') + '</option>';
        });

        if (!opts) {
            opts = '<option value="" data-name="">لا يوجد اشتراك فعال لهذا المشترك</option>';
            membEl.innerHTML = opts;
            membEl.disabled = true;
            saveBtn.disabled = true;
            return;
        }

        membEl.innerHTML = opts;
        membEl.disabled = false;
        saveBtn.disabled = false;
    }

    if (subEl) {
        subEl.onchange = rebuildSubscriberMemberships;
    }
    rebuildSubscriberMemberships();

    document.getElementById('cf_save').onclick = function () {
        if (saveBtn.disabled) {
            showToast('لا يوجد اشتراك فعال لهذا المشترك', 'warning');
            return;
        }
        var checkinDateRaw = String(document.getElementById('cf_date').value || '').trim();
        if (!checkinDateRaw) {
            showToast('يرجى إدخال تاريخ ووقت الدخول', 'error');
            return;
        }
        runApiAction(function () {
            var selectedSub = subEl.options[subEl.selectedIndex];
            var selectedMemb = membEl.options[membEl.selectedIndex];
            return API.addCheckin({
                subId: selectedSub ? selectedSub.value : '',
                membId: selectedMemb ? selectedMemb.value : '',
                name: selectedSub ? selectedSub.text : '',
                membership: selectedMemb ? (selectedMemb.dataset.name || selectedMemb.text) : '',
                date: toSqlDateTime(checkinDateRaw),
                exit_date: ''
            });
        }, function () {
            showToast('تم تسجيل الدخول', 'success');
            closeModal();
            navigate(state.currentPage);
        });
    };
}

function openAddCheckinForSubscriptionModal(subscriptionId) {
    if (!requirePermission('checkins.add', 'ليس لديك صلاحية إضافة دخول مشترك')) return;
    var sub = DATA.subscriptions.find(function (x) { return String(x.id) === String(subscriptionId); });
    if (!sub) {
        showToast('تعذر العثور على الاشتراك', 'error');
        return;
    }
    var subscriber = DATA.subscribers.find(function (s) { return String(s.id) === String(sub.subscriber_id || sub.subId || ''); });
    if (!subscriber) {
        showToast('تعذر العثور على المشترك', 'error');
        return;
    }

    var now = new Date();
    var localNow = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 16);

    function toSqlDateTime(v) {
        var s = String(v || '').trim();
        if (!s) return '';
        return s.replace('T', ' ') + ':00';
    }

    var body = '<div style="margin-bottom:1rem"><strong>المشترك:</strong> ' + esc(subscriber.name) + '</div>';
    body += '<div style="margin-bottom:1rem"><strong>العضوية:</strong> ' + esc(sub.membership_name || '') + '</div>';
    body += '<div class="form-group"><label>تاريخ ووقت الدخول <span style="color:#ef4444">*</span></label><input type="datetime-local" class="form-control" id="vcf_date" value="' + esc(localNow) + '" /></div>';
    
    var footer = '<button class="btn-save" id="vcf_save">حفظ</button><button class="btn-cancel" onclick="closeModal()">إلغاء</button>';
    openModal('تسجيل زيارة جديد', body, footer);

    document.getElementById('vcf_save').onclick = function () {
        var checkinDateRaw = String(document.getElementById('vcf_date').value || '').trim();
        if (!checkinDateRaw) {
            showToast('يرجى إدخال تاريخ ووقت الدخول', 'error');
            return;
        }
        runApiAction(function () {
            return API.addCheckin({
                subId: subscriber.id,
                membId: sub.membership_id,
                name: subscriber.name,
                membership: sub.membership_name || '',
                date: toSqlDateTime(checkinDateRaw),
                subscriptionId: sub.id
            });
        }, function () {
            showToast('تم تسجيل الزيارة بنجاح', 'success');
            closeModal();
            navigate(state.currentPage);
        });
    };
}

function openEditCheckinModal(checkinId) {
    var checkin = DATA.checkins.find(function (c) { return String(c.id) === String(checkinId); });
    if (!checkin) {
        showToast('تعذر العثور على سجل الدخول', 'error');
        return;
    }

    var subOpts = '';
    DATA.subscribers.forEach(function (s) {
        subOpts += '<option value="' + s.id + '"' + (normalizeText(s.name || '') === normalizeText(checkin.name || '') ? ' selected' : '') + '>' + esc(s.name) + '</option>';
    });

    var checkinDate = parseDateSafe(checkin.date);
    var dateValue = checkinDate ? new Date(checkinDate.getTime() - checkinDate.getTimezoneOffset() * 60000).toISOString().slice(0, 16) : new Date().toISOString().slice(0, 16);

    function toSqlDateTime(v) {
        var s = String(v || '').trim();
        if (!s) return '';
        return s.replace('T', ' ') + ':00';
    }
    var body = '<div class="form-group"><label>إختر المشترك</label><select class="form-control" id="ecf_sub">' + subOpts + '</select></div>';
    body += '<div class="form-group"><label>العضوية</label><select class="form-control" id="ecf_memb"></select></div>';
    body += '<div class="form-group"><label>تاريخ الدخول</label><input type="datetime-local" class="form-control" id="ecf_date" value="' + esc(dateValue) + '" /></div>';
    body += '<div class="form-group"><label>الحالة</label><select class="form-control" id="ecf_status"><option' + (String(checkin.status || '') === 'فعال' ? ' selected' : '') + '>فعال</option><option' + (String(checkin.status || '') === 'غير فعال' ? ' selected' : '') + '>غير فعال</option></select></div>';

    openModal('تعديل دخول مشترك', body, '<button class="btn-save" id="ecf_save">حفظ</button><button class="btn-cancel" onclick="closeModal()">إلغاء</button>');

    var subEl = document.getElementById('ecf_sub');
    var membEl = document.getElementById('ecf_memb');
    var saveBtn = document.getElementById('ecf_save');

    function rebuildMemberships() {
        var selectedSubscriberId = String(subEl.value || '');
        var today = new Date();
        today.setHours(0, 0, 0, 0);
        var opts = '';
        var seen = {};

        DATA.subscriptions.filter(function (sub) {
            var sid = String(sub.subscriber_id || sub.subId || '');
            if (sid !== selectedSubscriberId) return false;
            var fromDate = parseDateSafe(sub.from_date || sub.from || '');
            var toDate = parseDateSafe(sub.to_date || sub.to || '');
            if (fromDate && toDate) {
                fromDate.setHours(0, 0, 0, 0);
                toDate.setHours(0, 0, 0, 0);
                if (today.getTime() < fromDate.getTime() || today.getTime() > toDate.getTime()) return false;
            }
            var statusText = normalizeText(sub.status || '');
            if (statusText && statusText !== normalizeText('فعال')) return false;
            return true;
        }).sort(function (a, b) {
            return String(b.to_date || b.to || '').localeCompare(String(a.to_date || a.to || ''));
        }).forEach(function (sub) {
            var membId = String(sub.membership_id != null ? sub.membership_id : '');
            var membName = String(sub.membership_name || '').trim();
            var key = membId || normalizeText(membName);
            if (!key || seen[key]) return;
            seen[key] = true;
            var selected = normalizeText(membName) === normalizeText(checkin.membership || '') ? ' selected' : '';
            opts += '<option value="' + esc(membId) + '" data-name="' + esc(membName) + '"' + selected + '>' + esc(membName || '—') + '</option>';
        });

        if (!opts) {
            opts = '<option value="" data-name="">لا يوجد اشتراك فعال لهذا المشترك</option>';
            membEl.innerHTML = opts;
            membEl.disabled = true;
            saveBtn.disabled = true;
            return;
        }

        membEl.innerHTML = opts;
        membEl.disabled = false;
        saveBtn.disabled = false;
    }

    subEl.onchange = rebuildMemberships;
    rebuildMemberships();

    saveBtn.onclick = function () {
        if (saveBtn.disabled) {
            showToast('لا يوجد اشتراك فعال لهذا المشترك', 'warning');
            return;
        }

        runApiAction(function () {
            var selectedSub = subEl.options[subEl.selectedIndex];
            var selectedMemb = membEl.options[membEl.selectedIndex];
            var selectedName = selectedSub ? String(selectedSub.text || '') : '';
            var membershipName = selectedMemb ? String(selectedMemb.dataset.name || selectedMemb.text || '') : '';
            var selectedSubscriberId = selectedSub ? String(selectedSub.value || '') : '';
            var matched = DATA.subscriptions.filter(function (sub) {
                return String(sub.subscriber_id || sub.subId || '') === selectedSubscriberId
                    && normalizeText(sub.membership_name || '') === normalizeText(membershipName);
            }).sort(function (a, b) {
                return String(b.to_date || b.to || '').localeCompare(String(a.to_date || a.to || ''));
            })[0] || null;
            var subDateText = matched
                ? ('(' + String(matched.from_date || matched.from || '').slice(0, 10) + ' - ' + String(matched.to_date || matched.to || '').slice(0, 10) + ')')
                : String(checkin.subDate || '');

            return API.updateCheckin(checkinId, {
                name: selectedName,
                membership: membershipName,
                date: toSqlDateTime(document.getElementById('ecf_date').value),
                exit_date: checkin.exit_date || checkin.exitDate || '',
                status: document.getElementById('ecf_status').value,
                subDate: subDateText
            });
        }, function () {
            showToast('تم تعديل سجل الدخول', 'success');
            closeModal();
            navigate(state.currentPage);
        });
    };
}

function openAddRoleModal() {
    if (!requirePermission('roles.add', 'ليس لديك صلاحية إضافة دور')) return;
    var body = '<div class="form-group"><label>اسم الدور</label><input class="form-control" id="rlf_name" /></div>';
    body += '<div class="form-group"><label>الوصف</label><input class="form-control" id="rlf_desc" /></div>';
    body += '<div style="border:1px solid #e5e7eb;border-radius:8px;max-height:420px;overflow:auto;padding:.5rem" id="rlf_permissions_wrap">';
    getRolePermissionCatalog().forEach(function (group) {
        body += '<div style="background:#1f3b56;color:#fff;border-radius:6px;padding:.35rem .6rem;margin:.5rem 0;font-weight:700">' + esc(group.section) + '</div>';
        body += '<div class="form-row" style="align-items:center">';
        (group.options || []).forEach(function (opt) {
            body += '<label style="display:inline-flex;align-items:center;gap:.35rem;padding:.25rem .5rem;min-width:220px"><input type="checkbox" class="rlf_perm" value="' + esc(opt.key) + '" />' + esc(opt.label) + '</label>';
        });
        body += '</div>';
    });
    body += '</div>';
    var footer = '<button class="btn-save" id="rlf_save">حفظ</button><button class="btn-cancel" onclick="closeModal()">إلغاء</button>';
    openModal('إضافة دور جديد', body, footer);
    var addRoleModalBox = document.querySelector('#modalRoot .modal-box');
    if (addRoleModalBox) {
        addRoleModalBox.classList.add('modal-wide', 'modal-tall');
    }
    document.getElementById('rlf_save').onclick = function () {
        var roleName = document.getElementById('rlf_name').value.trim();
        var roleDesc = document.getElementById('rlf_desc').value.trim();
        var selectedPermissions = Array.prototype.slice.call(document.querySelectorAll('.rlf_perm:checked')).map(function (el) { return String(el.value || '').trim(); }).filter(function (x) { return !!x; });
        if (!roleName) {
            showToast('يرجى إدخال اسم الدور', 'error');
            return;
        }
        if (!selectedPermissions.length) {
            showToast('يجب اختيار صلاحية واحدة على الأقل للدور', 'error');
            return;
        }
        var roles = getRoleEntries();
        var exists = roles.some(function (r) { return normalizeText(r.name) === normalizeText(roleName); });
        if (exists) {
            showToast('هذا الدور موجود بالفعل', 'warning');
            return;
        }
        roles.push({
            name: roleName,
            description: roleDesc,
            addDate: new Date().toLocaleTimeString('en-GB') + ' ' + toYmd(new Date()),
            permissions: selectedPermissions
        });
        saveRoleEntries(roles);
        showToast('تم إضافة الدور', 'success');
        closeModal();
        if (state.currentPage === 'roles' || state.currentPage === 'employees') {
            navigate(state.currentPage);
        }
    };
}

function openEditRoleModal(roleName) {
    if (!requirePermission('roles.edit', 'ليس لديك صلاحية تعديل الأدوار')) return;
    var roles = getRoleEntries();
    var role = roles.find(function (r) { return normalizeText(r.name || '') === normalizeText(roleName || ''); });
    if (!role) {
        showToast('تعذر العثور على الدور', 'error');
        return;
    }

    var body = '<div class="form-group"><label>اسم الدور</label><input class="form-control" id="erf_name" value="' + esc(role.name || '') + '" disabled /></div>';
    body += '<div class="form-group"><label>الوصف</label><input class="form-control" id="erf_desc" value="' + esc(role.description || '') + '" /></div>';
    body += '<div style="border:1px solid #e5e7eb;border-radius:8px;max-height:420px;overflow:auto;padding:.5rem" id="erf_permissions_wrap">';
    var currentPermissions = Array.isArray(role.permissions) ? role.permissions : [];
    getRolePermissionCatalog().forEach(function (group) {
        body += '<div style="background:#1f3b56;color:#fff;border-radius:6px;padding:.35rem .6rem;margin:.5rem 0;font-weight:700">' + esc(group.section) + '</div>';
        body += '<div class="form-row" style="align-items:center">';
        (group.options || []).forEach(function (opt) {
            var checked = currentPermissions.indexOf(opt.key) !== -1 ? ' checked' : '';
            body += '<label style="display:inline-flex;align-items:center;gap:.35rem;padding:.25rem .5rem;min-width:220px"><input type="checkbox" class="erf_perm" value="' + esc(opt.key) + '"' + checked + ' />' + esc(opt.label) + '</label>';
        });
        body += '</div>';
    });
    body += '</div>';

    openModal('تعديل الدور', body, '<button class="btn-save" id="erf_save">حفظ</button><button class="btn-cancel" onclick="closeModal()">إلغاء</button>');
    var editRoleModalBox = document.querySelector('#modalRoot .modal-box');
    if (editRoleModalBox) {
        editRoleModalBox.classList.add('modal-wide', 'modal-tall');
    }
    document.getElementById('erf_save').onclick = function () {
        var selectedPermissions = Array.prototype.slice.call(document.querySelectorAll('.erf_perm:checked')).map(function (el) { return String(el.value || '').trim(); }).filter(function (x) { return !!x; });
        if (!selectedPermissions.length) {
            showToast('يجب اختيار صلاحية واحدة على الأقل للدور', 'error');
            return;
        }
        role.description = document.getElementById('erf_desc').value.trim();
        role.permissions = selectedPermissions;
        saveRoleEntries(roles);
        showToast('تم تعديل الدور', 'success');
        closeModal();
        navigate('roles');
    };
}

function openAddUserModal() {
    if (!isCurrentUserSuperuser()) {
        showToast('هذه الصفحة متاحة لحساب المشرف العام فقط', 'error');
        return;
    }

    var body = '<div class="form-row"><div class="form-group"><label>الاسم</label><input class="form-control" id="uf_name" /></div><div class="form-group"><label>البريد الإلكتروني</label><input type="email" class="form-control" id="uf_email" /></div></div>';
    body += '<div class="form-row"><div class="form-group"><label>كلمة المرور</label><input type="password" class="form-control" id="uf_password" /></div><div class="form-group"><label>الدور</label><select class="form-control" id="uf_role"><option value="staff">موظف</option><option value="manager">مدير</option><option value="isolated_manager">مدير معزول</option></select></div></div>';
    body += '<div class="form-group"><label>الحالة</label><select class="form-control" id="uf_status"><option value="active">فعال</option><option value="frozen">مجمد</option></select></div>';
    var footer = '<button class="btn-save" id="uf_save">إنشاء المستخدم</button><button class="btn-cancel" onclick="closeModal()">إلغاء</button>';

    openModal('إضافة مستخدم جديد', body, footer);
    document.getElementById('uf_save').onclick = function () {
        var name = document.getElementById('uf_name').value.trim();
        var email = document.getElementById('uf_email').value.trim();
        var password = document.getElementById('uf_password').value;

        if (!email || email.indexOf('@') === -1) {
            showToast('يرجى إدخال بريد إلكتروني صالح', 'error');
            return;
        }

        if (!password || password.length < 6) {
            showToast('كلمة المرور يجب أن تكون 6 أحرف على الأقل', 'error');
            return;
        }

        runApiAction(function () {
            return API.createUser({
                name: name || email,
                email: email,
                password: password,
                role: document.getElementById('uf_role').value,
                status: document.getElementById('uf_status').value
            });
        }, function () {
            showToast('تم إنشاء المستخدم بنجاح', 'success');
            closeModal();
            navigate('user-management');
        });
    };
}

// Android native bridge helpers & global overrides
(function initAndroidNativeWebOverrides() {
    try {
        if (typeof window === 'undefined' || !window.AndroidNative) return;

        if (typeof window.AndroidNative.printPage === 'function') {
            window.print = function () {
                var titleEl = document.querySelector('#pageContent .page-title');
                var jobName = (titleEl && titleEl.textContent ? titleEl.textContent.trim() : '') || document.title || 'StepFitness';
                window.AndroidNative.printPage(jobName);
            };
        }

        window.__handleAndroidBack = function () {
            var modalContainer = document.getElementById('modalContainer');
            if (modalContainer && modalContainer.querySelector('.modal-overlay')) {
                if (typeof closeModal === 'function') closeModal();
                return 'handled';
            }
            var sidebar = document.getElementById('sidebar');
            if (sidebar && sidebar.classList.contains('open')) {
                sidebar.classList.remove('open');
                var overlay = document.getElementById('sidebarOverlay');
                if (overlay) overlay.classList.remove('show');
                var tb = document.getElementById('toggleSidebar');
                if (tb) { tb.innerHTML = '\u2630'; tb.setAttribute('aria-expanded', 'false'); tb.setAttribute('aria-label', 'فتح القائمة'); }
                return 'handled';
            }
            if (typeof state !== 'undefined' && state && state.currentPage && state.currentPage !== 'home') {
                if (window.history && window.history.length > 1) {
                    window.history.back();
                } else if (typeof navigate === 'function') {
                    navigate('home');
                }
                return 'handled';
            }
            return 'exit';
        };
    } catch (err) {
        console.error('Android native override init error:', err);
    }
})();

// CSV export
function exportTableCSV() {
    var tables = document.querySelectorAll('#pageContent table');
    if (!tables || !tables.length) {
        showToast('لا توجد بيانات للتصدير', 'warning');
        return;
    }

    var csvParts = [];
    tables.forEach(function (table) {
        var container = table.closest('.table-container');
        var titleEl = container ? container.querySelector('.table-title') : null;
        if (tables.length > 1 && titleEl && titleEl.textContent.trim()) {
            csvParts.push('"' + titleEl.textContent.trim().replace(/"/g, '""') + '"');
        }
        var rows = table.querySelectorAll('tr');
        rows.forEach(function (r) {
            var cols = r.querySelectorAll('th,td');
            var row = [];
            cols.forEach(function (c) {
                row.push('"' + c.textContent.replace(/"/g, '""') + '"');
            });
            csvParts.push(row.join(','));
        });
        if (tables.length > 1) csvParts.push('');
    });

    var csv = csvParts.join('\n');
    var pageSlug = (typeof state !== 'undefined' && state && state.currentPage) ? String(state.currentPage) : 'export';
    var dateSlug = new Date().toISOString().slice(0, 10);
    var fileName = pageSlug + '_' + dateSlug + '.csv';

    if (typeof window !== 'undefined' && window.AndroidNative && typeof window.AndroidNative.exportCsv === 'function') {
        var exportResult = window.AndroidNative.exportCsv('\uFEFF' + csv, fileName);
        if (exportResult && String(exportResult).indexOf('error:') === 0) {
            showToast('تعذر تصدير الملف', 'error');
        } else if (exportResult === 'saved_and_shared') {
            showToast('تم حفظ الملف في التنزيلات وجاري فتح خيارات المشاركة', 'success');
        } else {
            showToast('تم تجهيز الملف للمشاركة', 'success');
        }
        return;
    }

    var blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    var objectUrl = URL.createObjectURL(blob);
    var link = document.createElement('a');
    link.href = objectUrl;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(function () { URL.revokeObjectURL(objectUrl); }, 1000);
}

function openAddPaymentModalForSubscription(subscriptionId) {
    var sub = DATA.subscriptions.find(function (x) { return String(x.id) === String(subscriptionId); });
    if (!sub) return;
    var remaining = Math.max(Number(sub.fee || 0) - Number(sub.paid || 0), 0);
    var today = new Date().toISOString().split('T')[0];

    var body = '<div class="form-group"><label>الغرض من الدفعة (نوع الدفعة)</label><select class="form-control" id="ap_purpose"><option value="renewal">تجديد الاشتراك (Renewal)</option><option value="debt">تسديد دين (Debt Repayment)</option></select></div>';
    body += '<div class="form-group"><label>المبلغ المتبقي للدفعة</label><input type="text" class="form-control" value="' + remaining.toFixed(2) + '" disabled style="background:#eee" /></div>';
    body += '<div class="form-group"><label>مبلغ الدفعة الجديدة <span style="color:#ef4444">*</span></label><input type="number" class="form-control" id="ap_amount" min="0.01" step="0.01" value="' + remaining.toFixed(2) + '" /></div>';
    body += '<div class="form-row"><div class="form-group"><label>طريقة الدفع</label><select class="form-control" id="ap_method"><option>نقدي</option><option>كليك</option><option>فيزا</option></select></div><div class="form-group"><label>البنك</label><select class="form-control" id="ap_bank"><option>بدون بنك</option><option>بنك القاهرة عمان</option><option>البنك العربي</option><option>بنك الإسكان</option></select></div></div>';
    body += '<div class="form-group"><label>تاريخ الدفعة</label><input type="date" class="form-control" id="ap_date" value="' + today + '" /></div>';

    var footer = '<button class="btn-save" id="ap_save">حفظ الدفعة</button><button class="btn-cancel" onclick="closeModal()">إلغاء</button>';
    openModal('تسجيل دفعة جديدة للاشتراك #' + sub.id, body, footer);

    document.getElementById('ap_save').onclick = function () {
        var purpose = document.getElementById('ap_purpose').value;
        var amount = Number(document.getElementById('ap_amount').value || 0);
        var method = document.getElementById('ap_method').value;
        var bank = document.getElementById('ap_bank').value;
        var dateVal = document.getElementById('ap_date').value;

        if (amount <= 0) { showToast('يرجى إدخال مبلغ صحيح للدفعة', 'error'); return; }

        if (purpose === 'debt') {
            if (remaining <= 0) {
                showToast('خطأ: لا يوجد دين متبقي لتسديده!', 'error');
                return;
            }
            if (amount > remaining) {
                showToast('خطأ: المبلغ المدفوع يتجاوز الدين المتبقي!', 'error');
                return;
            }
        } else {
            if (amount > remaining) {
                showToast('المبلغ المدفوع يتجاوز المبلغ المتبقي على الاشتراك', 'error');
                return;
            }
        }

        var sourceVal = 'إشتراك';
        var paymentTypeVal = 'تجديد';
        var descVal = '(' + sub.from_date + ' - ' + sub.to_date + ')';
        
        if (purpose === 'debt') {
            sourceVal = 'تسديد دين';
            paymentTypeVal = 'سداد دين';
            descVal = 'سداد دين اشتراك: ' + (sub.membership_name || '');
        }

        this.disabled = true;
        this.textContent = 'جاري الحفظ...';

        runApiAction(function () {
            return API.addPayment({
                subId: sub.subscriber_id,
                subscription_id: sub.id,
                name: sub.subscriber_name,
                source: sourceVal,
                desc: descVal,
                amount: amount,
                type: method,
                bank: bank,
                payment_type: paymentTypeVal,
                moveType: 'دائن',
                date: dateVal
            });
        }, function (savedPayment) {
            showToast('تم تسجيل الدفعة بنجاح', 'success');
            closeModal();
            navigate(state.currentPage);
            showInvoiceConfirmationModal(savedPayment);
        });
    };
}

function openViewPaymentsModalForSubscription(subscriptionId) {
    var sub = DATA.subscriptions.find(function (x) { return String(x.id) === String(subscriptionId); });
    if (!sub) return;

    var pRows = DATA.payments.filter(function (p) {
        return String(p.subscription_id || '') === String(subscriptionId);
    });

    var body = '<div class="table-container" style="max-height:350px;overflow-y:auto"><div class="table-wrap"><table><thead><tr><th>التاريخ</th><th>المبلغ</th><th>طريقة الدفع</th><th>البنك</th><th>العمليات</th></tr></thead><tbody>';
    if (!pRows.length) {
        body += '<tr><td colspan="5" style="padding:1.5rem;text-align:center;color:#999">لا توجد دفعات مسجلة بعد لهذا الاشتراك</td></tr>';
    } else {
        pRows.forEach(function (p) {
            body += '<tr><td>' + esc(String(p.date || '').slice(0, 10)) + '</td><td>' + Number(p.amount || 0).toFixed(2) + '</td><td>' + esc(p.type || '') + '</td><td>' + esc(p.bank || 'بدون بنك') + '</td><td>' +
                '<div class="action-btns"><button class="action-btn-sm btn-edit" onclick="event.preventDefault();editSubscriptionPayment(\'' + p.id + '\',\'' + subscriptionId + '\')" title="تعديل">✎</button>' +
                '<button class="action-btn-sm btn-delete" onclick="event.preventDefault();deleteSubscriptionPayment(\'' + p.id + '\',\'' + subscriptionId + '\')" title="حذف">🗑</button></div>' +
                '</td></tr>';
        });
    }
    body += '</tbody></table></div></div>';
    openModal('قائمة دفعات الاشتراك #' + sub.id, body, '<button class="btn-cancel" onclick="closeModal()">إغلاق</button>');
}

function deleteSubscriptionPayment(paymentId, subscriptionId) {
    openPaymentDeleteConfirm(function () {
        runApiAction(function () {
            return API.deletePayment(paymentId, true);
        }, function () {
            showToast('تم حذف الدفعة وإعادة المبلغ كدين بنجاح', 'success');
            openViewPaymentsModalForSubscription(subscriptionId);
        });
    }, function () {
        runApiAction(function () {
            return API.deletePayment(paymentId, false);
        }, function () {
            showToast('تم حذف الدفعة نهائياً بنجاح', 'success');
            openViewPaymentsModalForSubscription(subscriptionId);
        });
    });
}

function editSubscriptionPayment(paymentId, subscriptionId) {
    var p = DATA.payments.find(function (x) { return String(x.id) === String(paymentId); });
    if (!p) return;

    var body = '<div class="form-group"><label>مبلغ الدفعة <span style="color:#ef4444">*</span></label><input type="number" class="form-control" id="ep_amount" min="0.01" step="0.01" value="' + Number(p.amount || 0) + '" /></div>';
    body += '<div class="form-row"><div class="form-group"><label>طريقة الدفع</label><select class="form-control" id="ep_method"><option' + (p.type === 'نقدي' ? ' selected' : '') + '>نقدي</option><option' + (p.type === 'كليك' ? ' selected' : '') + '>كليك</option><option' + (p.type === 'فيزا' ? ' selected' : '') + '>فيزا</option></select></div><div class="form-group"><label>البنك</label><select class="form-control" id="ep_bank"><option' + (p.bank === 'بدون بنك' ? ' selected' : '') + '>بدون بنك</option><option' + (p.bank === 'بنك القاهرة عمان' ? ' selected' : '') + '>بنك القاهرة عمان</option><option' + (p.bank === 'البنك العربي' ? ' selected' : '') + '>البنك العربي</option><option' + (p.bank === 'بنك الإسكان' ? ' selected' : '') + '>بنك الإسكان</option></select></div></div>';
    body += '<div class="form-group"><label>تاريخ الدفعة</label><input type="date" class="form-control" id="ep_date" value="' + String(p.date || '').slice(0,10) + '" /></div>';

    var footer = '<button class="btn-save" id="ep_save">حفظ التغييرات</button><button class="btn-cancel" onclick="openViewPaymentsModalForSubscription(\'' + subscriptionId + '\')">إلغاء</button>';
    openModal('تعديل الدفعة #' + p.id, body, footer);

    document.getElementById('ep_save').onclick = function () {
        var amount = Number(document.getElementById('ep_amount').value || 0);
        var method = document.getElementById('ep_method').value;
        var bank = document.getElementById('ep_bank').value;
        var dateVal = document.getElementById('ep_date').value;

        if (amount <= 0) { showToast('يرجى إدخال مبلغ صحيح للدفعة', 'error'); return; }

        this.disabled = true;
        this.textContent = 'جاري الحفظ...';

        runApiAction(function () {
            return API.updatePayment(paymentId, { amount: amount, type: method, bank: bank, date: dateVal });
        }, function () {
            showToast('تم تعديل الدفعة بنجاح', 'success');
            openViewPaymentsModalForSubscription(subscriptionId);
        });
    };
}

function downloadInvoicePdf(paymentId) {
    var payment = DATA.payments.find(function (p) { return String(p.id) === String(paymentId); });
    if (!payment) {
        showToast('تعذر العثور على الدفعة', 'error');
        return;
    }

    var sub = null;
    var subscription = null;
    if (payment.moveType === 'دائن') {
        sub = DATA.subscribers.find(function (s) { return String(s.id) === String(payment.subId || payment.subid || ''); });
        
        // 1. Try to find by subscription_id directly
        if (payment.subscription_id) {
            subscription = DATA.subscriptions.find(function (x) { return String(x.id) === String(payment.subscription_id); });
        }
        
        // 2. Fallback: Try to find by matching subscriber and dates in description
        if (!subscription && (payment.subId || payment.subid)) {
            var targetSubId = String(payment.subId || payment.subid);
            var desc = payment.desc || '';
            subscription = DATA.subscriptions.find(function (x) {
                if (String(x.subscriber_id || x.subId || x.subid || '') !== targetSubId) return false;
                var fromDateStr = x.from_date ? String(x.from_date).slice(0, 10) : '';
                var toDateStr = x.to_date ? String(x.to_date).slice(0, 10) : '';
                if (fromDateStr && toDateStr && desc.indexOf(fromDateStr) !== -1 && desc.indexOf(toDateStr) !== -1) {
                    return true;
                }
                return false;
            });
        }
        
        // 3. Second Fallback: If still not found, check if there's any subscription for this subscriber that is active around the payment date, or just take the latest subscription for this subscriber!
        if (!subscription && (payment.subId || payment.subid)) {
            var targetSubId = String(payment.subId || payment.subid);
            var subscriberSubs = DATA.subscriptions.filter(function (x) {
                return String(x.subscriber_id || x.subId || x.subid || '') === targetSubId;
            });
            subscriberSubs.sort(function(a, b) {
                return String(b.from_date || '').localeCompare(String(a.from_date || ''));
            });
            if (subscriberSubs.length > 0) {
                subscription = subscriberSubs[0];
            }
        }
    }

    var title = payment.moveType === 'دائن' ? 'سند قبض / فاتورة دفع' : 'سند صرف / دفع مصروف';
    var nameLabel = payment.moveType === 'دائن' ? 'إسم المشترك' : 'الجهة المستفيدة (المستلم)';
    var payeeName = payment.name || 'غير معروف';
    var bankInfo = payment.bank && payment.bank !== 'بدون بنك' ? ' - ' + payment.bank : '';
    var payMethod = payment.type + bankInfo;

    var html = '<div style="padding: 20px; background: #fff; box-sizing: border-box; width: 100%; max-width: 800px; margin: 0 auto; direction: rtl; font-family: \'Tajawal\', sans-serif;">';
    html += '  <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #e0a3b2; padding-bottom: 15px; margin-bottom: 25px;">';
    html += '    <div>';
    html += '      <h2 style="margin: 0; color: #a86c75; font-size: 1.8rem; font-weight: 700;">ستيب فتنس جيم</h2>';
    html += '    </div>';
    html += '  </div>';

    html += '  <div style="text-align: center; margin-bottom: 30px;">';
    html += '    <h3 style="display: inline-block; padding: 8px 35px; background: #f3d9df; border: 1px solid #e0a3b2; border-radius: 4px; color: #a86c75; margin: 0; font-size: 1.3rem; font-weight: 600;">' + title + '</h3>';
    html += '  </div>';

    html += '  <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; background: #fafafa; border: 1px solid #eee; border-radius: 6px; padding: 20px; margin-bottom: 30px; font-size: 0.95rem; line-height: 1.6;">';
    html += '    <div><strong>رقم الحركة / السند:</strong> ' + esc(payment.id || '') + '</div>';
    html += '    <div><strong>التاريخ والوقت:</strong> ' + esc(payment.date || '') + '</div>';
    html += '    <div><strong>' + nameLabel + ':</strong> ' + esc(payeeName) + '</div>';
    html += '    <div><strong>طريقة الدفع:</strong> ' + esc(payMethod) + '</div>';
    if (payment.moveType === 'دائن' && sub) {
        html += '    <div><strong>رقم المشترك:</strong> ' + esc(sub.id || '') + '</div>';
    }
    html += '  </div>';

    html += '  <table style="width: 100%; border-collapse: collapse; margin-bottom: 40px; font-size: 0.95rem; text-align: right;">';
    html += '    <thead>';
    html += '      <tr style="background: #f3d9df; color: #a86c75; border-bottom: 2px solid #e0a3b2;">';
    html += '        <th style="padding: 12px; border: 1px solid #e0a3b2; font-weight: 600;">البند / الوصف</th>';
    html += '        <th style="padding: 12px; border: 1px solid #e0a3b2; font-weight: 600;">التفاصيل</th>';
    html += '        <th style="padding: 12px; border: 1px solid #e0a3b2; font-weight: 600; text-align: left;">المبلغ (د.أ)</th>';
    html += '      </tr>';
    html += '    </thead>';
    html += '    <tbody>';

    if (payment.moveType === 'دائن') {
        var membName = subscription ? (subscription.membership_name || '') : 'اشتراك عام';
        var detailsHtml = '';
        if (subscription) {
            var fromDate = String(subscription.from_date || '').slice(0, 10);
            var toDate = String(subscription.to_date || '').slice(0, 10);
            
            var totalVisits = subscription.total_visits != null ? Number(subscription.total_visits) : 0;
            var membershipRow = DATA.membershipTypes.find(function (m) {
                return String(m.id || '') === String(subscription.membership_id || '') || 
                       (subscription.membership_name && normalizeText(m.name || '') === normalizeText(subscription.membership_name || ''));
            }) || null;
            var membershipAllowsVisits = membershipRow && (membershipRow.allow_visits === true || membershipRow.allow_visits === 'true' || Number(membershipRow.allow_visits || 0) === 1);
            
            var visitsTxt = 'غير محدود';
            if (membershipAllowsVisits || totalVisits > 0) {
                visitsTxt = String(totalVisits);
            }
            
            detailsHtml += '<div style="font-size: 0.85rem; line-height: 1.4;">';
            detailsHtml += '  <div><strong>البدء:</strong> ' + esc(fromDate) + '</div>';
            detailsHtml += '  <div><strong>الانتهاء:</strong> ' + esc(toDate) + '</div>';
            detailsHtml += '  <div><strong>الزيارات:</strong> ' + esc(visitsTxt) + '</div>';
            detailsHtml += '</div>';
        } else {
            detailsHtml = '—';
        }

        html += '      <tr>';
        html += '        <td style="padding: 12px; border: 1px solid #eee; vertical-align: middle;">' + esc(membName) + '</td>';
        html += '        <td style="padding: 12px; border: 1px solid #eee; vertical-align: middle;">' + detailsHtml + '</td>';
        html += '        <td style="padding: 12px; border: 1px solid #eee; text-align: left; vertical-align: middle;">' + Number(payment.amount || 0).toFixed(2) + '</td>';
        html += '      </tr>';
        
        if (subscription) {
            var totalFee = Number(subscription.fee || 0);
            var paidTotal = Number(subscription.paid || 0);
            var debt = Math.max(totalFee - paidTotal, 0);

            html += '      <tr style="background: #fafafa; font-weight: bold;">';
            html += '        <td colspan="2" style="padding: 12px; border: 1px solid #eee; text-align: right; color: #666;">إجمالي قيمة الاشتراك:</td>';
            html += '        <td style="padding: 12px; border: 1px solid #eee; text-align: left;">' + totalFee.toFixed(2) + '</td>';
            html += '      </tr>';
            html += '      <tr style="background: #fafafa; font-weight: bold;">';
            html += '        <td colspan="2" style="padding: 12px; border: 1px solid #eee; text-align: right; color: #666;">إجمالي المدفوع:</td>';
            html += '        <td style="padding: 12px; border: 1px solid #eee; text-align: left;">' + paidTotal.toFixed(2) + '</td>';
            html += '      </tr>';
            html += '      <tr style="background: #fdf2f2; font-weight: bold; color: #dc2626;">';
            html += '        <td colspan="2" style="padding: 12px; border: 1px solid #eee; text-align: right;">المبلغ المتبقي (دين):</td>';
            html += '        <td style="padding: 12px; border: 1px solid #eee; text-align: left;">' + debt.toFixed(2) + '</td>';
            html += '      </tr>';
        }
    } else {
        var desc = payment.desc || 'مصروف عام';
        var cat = payment.payment_type || payment.source || 'مصاريف عامة';
        html += '      <tr>';
        html += '        <td style="padding: 12px; border: 1px solid #eee;">' + esc(desc) + '</td>';
        html += '        <td style="padding: 12px; border: 1px solid #eee;">' + esc(cat) + '</td>';
        html += '        <td style="padding: 12px; border: 1px solid #eee; text-align: left;">' + Number(payment.amount || 0).toFixed(2) + '</td>';
        html += '      </tr>';
    }

    html += '    </tbody>';
    html += '  </table>';

    html += '  <div style="display: flex; justify-content: space-between; align-items: flex-end; border-top: 1px dashed #ccc; padding-top: 20px; font-size: 0.9rem; color: #666;">';
    html += '    <div>شكراً لتعاملكم معنا. تم إنشاء هذا السند إلكترونياً.</div>';
    html += '    <div style="font-weight: bold; color: #a86c75; font-size: 1rem;">ستيب فتنس جيم - Step Fitness Gym</div>';
    html += '  </div>';
    html += '</div>';

    var fullHtml = '<!doctype html><html lang="ar" dir="rtl"><head><meta charset="UTF-8" /><title>invoice_' + esc(payment.id) + '</title>' +
        '<link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700;800&display=swap" rel="stylesheet">' +
        '<style>' +
        '@media print { body { margin: 0; padding: 0; background: #fff; } @page { size: A4; margin: 15mm 10mm 15mm 10mm; } }' +
        'body { font-family: "Tajawal", sans-serif; direction: rtl; background: #fff; color: #000; -webkit-print-color-adjust: exact; print-color-adjust: exact; }' +
        '</style></head><body>' + html + '</body></html>';

    if (typeof window !== 'undefined' && window.AndroidNative && typeof window.AndroidNative.printHtml === 'function') {
        window.AndroidNative.printHtml(fullHtml, 'invoice_' + String(payment.id || ''));
        return;
    }

    var iframe = document.createElement('iframe');
    iframe.style.position = 'fixed';
    iframe.style.right = '0';
    iframe.style.bottom = '0';
    iframe.style.width = '0';
    iframe.style.height = '0';
    iframe.style.border = '0';
    document.body.appendChild(iframe);

    var doc = iframe.contentDocument || iframe.contentWindow.document;
    doc.open();
    doc.write(fullHtml);
    doc.close();

    setTimeout(function() {
        iframe.contentWindow.focus();
        iframe.contentWindow.print();
        setTimeout(function() {
            if (iframe.parentNode) {
                document.body.removeChild(iframe);
            }
        }, 1000);
    }, 500);
}

function showInvoiceConfirmationModal(payment) {
    var title = payment.moveType === 'دائن' ? 'سند قبض / فاتورة دفع' : 'سند صرف';
    var nameLabel = payment.moveType === 'دائن' ? 'المشترك' : 'الجهة المستفيدة';
    var payeeName = payment.name || 'غير معروف';
    var bankInfo = payment.bank && payment.bank !== 'بدون بنك' ? ' (' + payment.bank + ')' : '';
    
    var body = '<div style="direction:rtl; text-align:right; font-family:\'Tajawal\', sans-serif; font-size:0.95rem; line-height:1.6; color:#333;">';
    body += '  <div style="background:#fafafa; border:1px solid #eee; border-radius:6px; padding:15px; margin-bottom:15px;">';
    body += '    <div style="margin-bottom:8px;"><strong>رقم السند:</strong> #' + esc(payment.id || '') + '</div>';
    body += '    <div style="margin-bottom:8px;"><strong>التاريخ:</strong> ' + esc(payment.date || '') + '</div>';
    body += '    <div style="margin-bottom:8px;"><strong>' + nameLabel + ':</strong> ' + esc(payeeName) + '</div>';
    body += '    <div style="margin-bottom:8px;"><strong>المبلغ:</strong> ' + Number(payment.amount || 0).toFixed(2) + ' د.أ</div>';
    body += '    <div style="margin-bottom:8px;"><strong>طريقة الدفع:</strong> ' + esc(payment.type || '') + esc(bankInfo) + '</div>';
    body += '  </div>';
    body += '  <p style="font-weight:500; color:#059669; text-align:center; margin-top:10px;">تم حفظ الدفعة بنجاح! يمكنك تحميل الفاتورة بصيغة PDF لمشاركتها.</p>';
    body += '</div>';

    var footer = '<button class="btn-save" id="cf_download">تحميل الفاتورة 📥</button>';
    footer += '<button class="btn-cancel" id="cf_close">إغلاق</button>';

    openModal(title, body, footer);

    document.getElementById('cf_download').onclick = function() {
        downloadInvoicePdf(payment.id);
    };

    document.getElementById('cf_close').onclick = function() {
        closeModal();
    };
}


// ============= PAGE RENDERERS =============
function renderPaymentsHistorySection(title, rows) {
    var html = '<div class="table-container" style="margin-top:1.2rem"><div class="table-title">' + esc(title || 'سجل الدفعات السابقة') + '</div><div class="table-wrap"><table><thead><tr><th>الاسم</th><th>المصدر</th><th>الوصف</th><th>المبلغ</th><th>طريقة الدفع</th><th>البنك</th><th>نوع الحركة</th><th>التاريخ</th><th>بواسطة</th><th>العمليات</th></tr></thead><tbody>';
    if (!rows.length) {
        html += '<tr><td colspan="10" style="padding:1.2rem;color:#999;text-align:center">لا توجد دفعات سابقة</td></tr>';
    } else {
        rows.forEach(function (r, i) {
            var cls = i % 2 === 1 ? ' class="row-tinted"' : '';
            html += '<tr' + cls + ' data-type="payment" data-id="' + esc(r.id || '') + '"><td>' + esc(r.name || '') + '</td><td>' + esc(r.source || '') + '</td><td>' + esc(r.desc || '') + '</td><td>' + Number(r.amount || 0).toFixed(2) + '</td><td>' + esc(r.type || '') + '</td><td>' + esc(r.bank || 'بدون بنك') + '</td><td>' + esc(r.moveType || '') + '</td><td>' + esc(r.date || '') + '</td><td>' + esc(r.by || '') + '</td><td>' + actionBtns(['delete'], 'data-type="payment" data-id="' + esc(r.id || '') + '"') + '</td></tr>';
        });
    }
    html += '</tbody></table></div></div>';
    return html;
}

function toBudgetDateKey(value) {
    var dt = parseDateSafe(value);
    if (dt) return toYmd(dt);
    return String(value || '').slice(0, 10);
}

function toBudgetMonthKey(value) {
    var ymd = toBudgetDateKey(value);
    return ymd ? String(ymd).slice(0, 7) : '';
}

function getBudgetPaymentDate(payment) {
    if (!payment || typeof payment !== 'object') return '';
    return payment.date || payment.addDate || payment.created_at || payment.updated_at || '';
}

function getBudgetExpenseDate(expense) {
    if (!expense || typeof expense !== 'object') return '';
    return expense.date || expense.addDate || expense.created_at || expense.updated_at || '';
}

function isSalaryPaymentRecord(payment) {
    var txt = normalizeText((payment && payment.source || '') + ' ' + (payment && payment.payment_type || '') + ' ' + (payment && payment.desc || ''));
    return txt.indexOf(normalizeText('راتب')) !== -1;
}

function isSalaryExpenseRecord(expense) {
    var txt = normalizeText((expense && expense.name || '') + ' ' + (expense && expense.category || '') + ' ' + (expense && expense.expense_type || expense && expense.type || ''));
    return txt.indexOf(normalizeText('راتب')) !== -1 || txt.indexOf(normalizeText('رواتب')) !== -1;
}

function extractSalaryPersonFromExpense(expense) {
    if (!expense) return '';
    var rawName = String(expense.name || '').trim();
    var normalized = rawName.replace(/^\s*راتب\s*-\s*/i, '').trim();
    return normalizeText(normalized || rawName);
}

function extractSalaryPersonFromPayment(payment) {
    if (!payment) return '';
    var byName = normalizeText(payment.name || '');
    if (byName) return byName;
    var desc = String(payment.desc || '');
    var m = desc.match(/(?:دفع\s+)?راتب\s*موظف\s*:\s*(.+)$/);
    if (m && m[1]) return normalizeText(String(m[1]).trim());
    return '';
}

function splitOutgoingPaymentsByCoverage(outgoingPaymentRows, expenseRows) {
    var coveredRows = [];
    var standaloneRows = [];
    var partialRows = [];

    var expensePoolByGroup = {};
    (expenseRows || []).forEach(function (e) {
        if (!isSalaryExpenseRecord(e)) return;
        var person = extractSalaryPersonFromExpense(e);
        var month = toBudgetMonthKey(getBudgetExpenseDate(e));
        var amount = Math.max(0, Number(e && e.amount || 0));
        if (!person || !month || amount <= 0) return;
        var key = person + '|' + month;
        expensePoolByGroup[key] = Number(expensePoolByGroup[key] || 0) + amount;
    });

    var coveredAmount = 0;
    var standaloneAmount = 0;

    (outgoingPaymentRows || []).slice().sort(function (a, b) {
        return newestFirstComparator(a, b, ['date', 'addDate', 'created_at', 'updated_at']);
    }).forEach(function (p) {
        var amount = Math.max(0, Number(p && p.amount || 0));
        if (amount <= 0) return;

        if (!isSalaryPaymentRecord(p)) {
            standaloneRows.push(p);
            standaloneAmount += amount;
            return;
        }

        var person = extractSalaryPersonFromPayment(p);
        var month = toBudgetMonthKey(getBudgetPaymentDate(p));
        if (!person || !month) {
            standaloneRows.push(p);
            standaloneAmount += amount;
            return;
        }

        var key = person + '|' + month;
        var pool = Number(expensePoolByGroup[key] || 0);
        if (pool <= 0) {
            standaloneRows.push(p);
            standaloneAmount += amount;
            return;
        }

        var coveredPart = Math.min(pool, amount);
        expensePoolByGroup[key] = pool - coveredPart;
        coveredAmount += coveredPart;

        if (coveredPart >= amount - 0.009) {
            coveredRows.push(p);
        } else {
            partialRows.push(p);
            standaloneRows.push(p);
            standaloneAmount += (amount - coveredPart);
        }
    });

    return {
        coveredRows: coveredRows,
        standaloneRows: standaloneRows,
        partialRows: partialRows,
        coveredAmount: coveredAmount,
        standaloneAmount: standaloneAmount
    };
}

function computeBudgetMetrics(dateRange) {
    var inDateRange = function (value) {
        if (!dateRange) return true;
        var dt = parseDateSafe(value);
        if (!dt) return false;
        var t = dt.getTime();
        return t >= dateRange.from.getTime() && t <= dateRange.to.getTime();
    };

    var incomePaymentRows = DATA.payments.filter(function (p) {
        if (!inDateRange(getBudgetPaymentDate(p))) return false;
        return normalizeText(p.moveType || '') === normalizeText('دائن');
    }).slice().sort(function (a, b) {
        return newestFirstComparator(a, b, ['date', 'addDate', 'created_at', 'updated_at']);
    });

    var outgoingPaymentRows = DATA.payments.filter(function (p) {
        if (!inDateRange(getBudgetPaymentDate(p))) return false;
        return normalizeText(p.moveType || '') === normalizeText('مدين');
    }).slice().sort(function (a, b) {
        return newestFirstComparator(a, b, ['date', 'addDate', 'created_at', 'updated_at']);
    });

    var uncategorizedPaymentRows = DATA.payments.filter(function (p) {
        if (!inDateRange(getBudgetPaymentDate(p))) return false;
        var moveType = normalizeText(p.moveType || '');
        return moveType !== normalizeText('دائن') && moveType !== normalizeText('مدين');
    }).slice().sort(function (a, b) {
        return newestFirstComparator(a, b, ['date', 'addDate', 'created_at', 'updated_at']);
    });

    var expenseRows = DATA.expenses.filter(function (e) {
        return inDateRange(getBudgetExpenseDate(e));
    }).slice().sort(function (a, b) {
        return newestFirstComparator(a, b, ['date', 'addDate', 'created_at', 'updated_at']);
    });

    var split = splitOutgoingPaymentsByCoverage(outgoingPaymentRows, expenseRows);
    var outgoingCoveredRows = split.coveredRows;
    var outgoingStandaloneRows = split.standaloneRows;
    var outgoingPartialRows = split.partialRows;

    var totalIncomePayments = incomePaymentRows.reduce(function (sum, p) {
        return sum + Math.max(0, Number(p.amount || 0));
    }, 0);
    var totalOutgoingPayments = outgoingPaymentRows.reduce(function (sum, p) {
        return sum + Math.max(0, Number(p.amount || 0));
    }, 0);
    var totalOutgoingCovered = split.coveredAmount;
    var totalOutgoingStandalone = split.standaloneAmount;
    var totalUncategorizedPayments = uncategorizedPaymentRows.reduce(function (sum, p) {
        return sum + Math.max(0, Number(p.amount || 0));
    }, 0);
    var totalExpenses = expenseRows.reduce(function (sum, e) {
        return sum + Math.max(0, Number(e.amount || 0));
    }, 0);
    var totalSalaries = expenseRows.reduce(function (sum, e) {
        if (!isSalaryExpenseRecord(e)) return sum;
        return sum + Math.max(0, Number(e.amount || 0));
    }, 0);

    var totalOutOfPocket = totalExpenses + totalOutgoingStandalone;
    var netCash = totalIncomePayments - totalOutOfPocket;

    return {
        incomePaymentRows: incomePaymentRows,
        outgoingPaymentRows: outgoingPaymentRows,
        uncategorizedPaymentRows: uncategorizedPaymentRows,
        expenseRows: expenseRows,
        outgoingCoveredRows: outgoingCoveredRows,
        outgoingStandaloneRows: outgoingStandaloneRows,
        outgoingPartialRows: outgoingPartialRows,
        totalIncomePayments: totalIncomePayments,
        totalOutgoingPayments: totalOutgoingPayments,
        totalOutgoingCovered: totalOutgoingCovered,
        totalOutgoingStandalone: totalOutgoingStandalone,
        totalUncategorizedPayments: totalUncategorizedPayments,
        totalExpenses: totalExpenses,
        totalSalaries: totalSalaries,
        totalOutOfPocket: totalOutOfPocket,
        netCash: netCash
    };
}

function isOutgoingPaymentCoveredByExpense(payment, expenseRows) {
    if (!payment || !Array.isArray(expenseRows) || !expenseRows.length) return false;
    if (!isSalaryPaymentRecord(payment)) return false;

    var amount = Math.max(0, Number(payment.amount || 0));
    if (amount <= 0) return false;
    var payDate = toBudgetDateKey(payment.date);

    for (var i = 0; i < expenseRows.length; i++) {
        var exp = expenseRows[i];
        if (!isSalaryExpenseRecord(exp)) continue;
        var expAmount = Math.max(0, Number(exp.amount || 0));
        if (Math.abs(expAmount - amount) > 0.009) continue;
        var expDate = toBudgetDateKey(exp.date || exp.addDate);
        if (payDate && expDate && payDate !== expDate) continue;
        return true;
    }
    return false;
}

function renderHome() {
    var activeSubscribers = DATA.subscribers.filter(function (s) { return s.status === 'فعال'; }).length;
    var totalSubscriptions = DATA.subscriptions.length;
    var totalSubscribers = DATA.subscribers.length;
    var totalEmployees = DATA.employees.length;
    var allTimeBudgetMetrics = computeBudgetMetrics(null);
    var expensesTotal = allTimeBudgetMetrics.totalExpenses;
    var currentMonthRange = parseDateRangeFilter(buildDateRangeFromPreset('month'));
    var budgetMetrics = computeBudgetMetrics(currentMonthRange);
    var budget = budgetMetrics.netCash;
    var today = new Date().toISOString().split('T')[0];
    var todayVisits = DATA.checkins.filter(function (c) { return String(c.date || '').indexOf(today) === 0; }).length;
    var debtsTotal = typeof getCurrentDebtsRows === 'function' ? getCurrentDebtsRows().reduce(function (sum, r) { return sum + r.amount; }, 0) : 0;

    var html = '<h2 class="page-title">الصفحة الرئيسية</h2>';
    html += '<div style="margin-bottom:1.1rem;display:flex;gap:0.75rem;flex-wrap:wrap;">';
    html += '<button onclick="openTopbarCheckinSelectorModal()" style="flex:1 1 240px;display:inline-flex;align-items:center;justify-content:center;gap:0.5rem;background:linear-gradient(135deg,#22c55e,#16a34a);color:#ffffff;font-weight:800;font-size:1.05rem;padding:1rem 1.4rem;border:none;border-radius:12px;cursor:pointer;box-shadow:0 4px 14px rgba(34,197,94,0.35);transition:transform 0.1s ease;">';
    html += '<span style="font-size:1.4rem;line-height:1;">\u23f1</span> إضافة دخول مشترك جديد';
    html += '</button></div>';
    html += '<div class="stats-grid">';
    html += '<div class="stat-card stat-active-subscribers" style="cursor:pointer" onclick="navigate(\'subscribers-list\')"><div class="stat-info"><div class="stat-value">' + activeSubscribers + '</div><div class="stat-label">المشتركين الفعالين</div></div><div class="stat-icon">✔</div></div>';
    html += '<div class="stat-card stat-subscriptions" style="cursor:pointer" onclick="navigate(\'report-subscribers-subscriptions\')"><div class="stat-info"><div class="stat-value">' + totalSubscriptions + '</div><div class="stat-label">الإشتراكات</div></div><div class="stat-icon">🔔</div></div>';
    html += '<div class="stat-card stat-total-subscribers" style="cursor:pointer" onclick="navigate(\'subscribers-list\')"><div class="stat-info"><div class="stat-value">' + totalSubscribers + '</div><div class="stat-label">المشتركين</div></div><div class="stat-icon">👤</div></div>';
    html += '<div class="stat-card stat-employees" style="cursor:pointer" onclick="navigate(\'employees\')"><div class="stat-info"><div class="stat-value">' + totalEmployees + '</div><div class="stat-label">الموظفين</div></div><div class="stat-icon">👤</div></div>';
    html += '</div><div class="stats-grid">';
    html += '<div class="stat-card stat-budget" style="cursor:pointer" onclick="navigate(\'report-budget\')"><div class="stat-info"><div class="stat-value">' + budget.toFixed(2) + '</div><div class="stat-label">الميزانية</div></div><div class="stat-icon">⚖</div></div>';
    html += '<div class="stat-card stat-expenses" style="cursor:pointer" onclick="navigate(\'expenses\')"><div class="stat-info"><div class="stat-value">' + expensesTotal.toFixed(2) + '</div><div class="stat-label">المصاريف</div></div><div class="stat-icon">ⓘ</div></div>';
    html += '<div class="stat-card stat-visits" style="cursor:pointer" onclick="navigate(\'subscribers-checkin\')"><div class="stat-info"><div class="stat-value">' + todayVisits + '</div><div class="stat-label">زيارات المشتركين اليوم</div></div><div class="stat-icon">⏱</div></div>';
    html += '<div class="stat-card stat-debts" style="cursor:pointer" onclick="navigate(\'report-debts\')"><div class="stat-info"><div class="stat-value">' + debtsTotal.toFixed(2) + '</div><div class="stat-label">ديون المشتركين</div></div><div class="stat-icon">ⓘ</div></div>';
    html += '</div>';

    var todayObj = new Date();
    todayObj.setHours(0, 0, 0, 0);
    var nearRows = DATA.subscriptions.map(function (sub) {
        var toDate = parseDateSafe(sub.to_date || sub.to || sub.subscription_to);
        if (!toDate) return null;
        toDate.setHours(0, 0, 0, 0);
        var diffDays = Math.round((toDate.getTime() - todayObj.getTime()) / (24 * 60 * 60 * 1000));
        if (diffDays < 0 || diffDays > 7) return null;
        var person = DATA.subscribers.find(function (s) { return String(s.id) === String(sub.subscriber_id || sub.subId || ''); }) || {};
        return {
            id: sub.id,
            name: sub.subscriber_name || person.name || '',
            phone: person.phone || '',
            from: String(sub.from_date || sub.from || '').slice(0, 10),
            to: String(sub.to_date || sub.to || '').slice(0, 10),
            fee: Number(sub.fee || 0),
            paid: Number(sub.paid || 0)
        };
    }).filter(function (x) { return !!x; }).sort(function (a, b) {
        return String(a.to || '').localeCompare(String(b.to || ''));
    });

    var nearSubRows = nearRows.slice(0, 12);
    html += '<div class="table-container"><div class="table-title">الاشتراكات التي قاربت على الإنتهاء</div><div class="table-wrap"><table><thead><tr><th>#</th><th>الإسم</th><th>الهاتف</th><th>من تاريخ</th><th>إلى تاريخ</th><th>سعر الإشتراك</th><th>المبلغ المدفوع</th></tr></thead><tbody>';
    if (!nearSubRows.length) {
        html += '<tr><td colspan="7" style="padding:1rem;text-align:center;color:#999">لا توجد اشتراكات قاربت على الإنتهاء</td></tr>';
    } else {
        nearSubRows.forEach(function (r, i) {
            var cls = i % 2 === 1 ? ' class="row-tinted"' : '';
            html += '<tr' + cls + '><td>' + (i + 1) + '</td><td>' + esc(r.name) + '</td><td>' + esc(r.phone) + '</td><td>' + esc(r.from) + '</td><td>' + esc(r.to) + '</td><td>' + r.fee.toFixed(2) + '</td><td>' + r.paid.toFixed(2) + '</td></tr>';
        });
    }
    html += '</tbody></table></div></div>';

    var lowVisitsRows = DATA.subscriptions.map(function (sub) {
        var membership = DATA.membershipTypes.find(function (m) {
            return String(m.id || '') === String(sub.membership_id || '')
                || normalizeText(m.name || '') === normalizeText(sub.membership_name || '');
        }) || null;
        var allowsVisits = (sub.total_visits != null && Number(sub.total_visits) > 0)
            || (sub.remaining_visits != null && Number(sub.remaining_visits) > 0)
            || (membership && (membership.allow_visits === true || membership.allow_visits === 'true' || Number(membership.allow_visits || 0) === 1));
        if (!allowsVisits) return null;
        var remaining = Number(sub.remaining_visits != null ? sub.remaining_visits : sub.remaining_uses);
        if (isNaN(remaining) || remaining >= 5) return null;
        var person = DATA.subscribers.find(function (s) { return String(s.id) === String(sub.subscriber_id || sub.subId || ''); }) || {};
        return {
            id: sub.id,
            name: sub.subscriber_name || person.name || '',
            phone: person.phone || '',
            membership: sub.membership_name || '',
            remaining: remaining
        };
    }).filter(function (x) { return !!x; }).sort(function (a, b) {
        return a.remaining - b.remaining;
    }).slice(0, 12);

    html += '<div class="table-container"><div class="table-title">اشتراكات الزيارات التي شارفت على الانتهاء</div><div class="table-wrap"><table><thead><tr><th>#</th><th>الاسم</th><th>الهاتف</th><th>العضوية</th><th>الزيارات المتبقية</th></tr></thead><tbody>';
    if (!lowVisitsRows.length) {
        html += '<tr><td colspan="5" style="padding:1rem;text-align:center;color:#999">لا توجد اشتراكات زيارات منخفضة حالياً</td></tr>';
    } else {
        lowVisitsRows.forEach(function (r, i) {
            var cls3 = i % 2 === 1 ? ' class="row-tinted"' : '';
            html += '<tr' + cls3 + '><td>' + (i + 1) + '</td><td>' + esc(r.name) + '</td><td>' + esc(r.phone) + '</td><td>' + esc(r.membership) + '</td><td>' + esc(r.remaining) + '</td></tr>';
        });
    }
    html += '</tbody></table></div></div>';
    return html;
}

function renderSubscribersOverview() {
    var totalSubscribers = DATA.subscribers.length;
    var totalSubscriptions = DATA.subscriptions.length;
    var activeSubscribers = DATA.subscribers.filter(function (s) { return s.status === 'فعال'; }).length;
    var inactiveSubscribers = totalSubscribers - activeSubscribers;
    var today = new Date().toISOString().split('T')[0];
    var todayVisits = DATA.checkins.filter(function (c) { return String(c.date || '').indexOf(today) === 0; }).length;
    var debtTotal = typeof getCurrentDebtsRows === 'function' ? getCurrentDebtsRows().reduce(function (sum, r) { return sum + r.amount; }, 0) : 0;
    var subscriptionsTotal = DATA.subscriptions.reduce(function (sum, sub) {
        return sum + Number(sub.fee || 0);
    }, 0);

    var html = '<h2 class="page-title">نظرة عامة</h2><div class="stats-grid">';
    html += '<div class="stat-card stat-total-subscribers" style="cursor:pointer" onclick="navigate(\'subscribers-list\')"><div class="stat-info"><div class="stat-value">' + totalSubscribers + '</div><div class="stat-label">المشتركين</div></div><div class="stat-icon">👤</div></div>';
    html += '<div class="stat-card stat-subscriptions" style="cursor:pointer" onclick="navigate(\'report-subscribers-subscriptions\')"><div class="stat-info"><div class="stat-value">' + totalSubscriptions + '</div><div class="stat-label">الإشتراكات</div></div><div class="stat-icon">🔔</div></div>';
    html += '<div class="stat-card stat-active-subscribers" style="cursor:pointer" onclick="navigate(\'subscribers-list\')"><div class="stat-info"><div class="stat-value">' + activeSubscribers + '</div><div class="stat-label">المشتركين الفعالين</div></div><div class="stat-icon">✔</div></div>';
    html += '<div class="stat-card stat-inactive-subscribers" style="cursor:pointer" onclick="navigate(\'report-subscribers-inactive\')"><div class="stat-info"><div class="stat-value">' + inactiveSubscribers + '</div><div class="stat-label">المشتركين الغير فعالين</div></div><div class="stat-icon">\u2298</div></div>';
    html += '</div><div class="stats-grid" style="grid-template-columns:repeat(3,1fr)">';
    html += '<div class="stat-card stat-visits" style="cursor:pointer" onclick="navigate(\'subscribers-checkin\')"><div class="stat-info"><div class="stat-value">' + todayVisits + '</div><div class="stat-label">زيارات المشتركين اليوم</div></div><div class="stat-icon">⏱</div></div>';
    html += '<div class="stat-card stat-debts" style="cursor:pointer" onclick="navigate(\'report-debts\')"><div class="stat-info"><div class="stat-value">' + debtTotal.toFixed(2) + '</div><div class="stat-label">ديون الاشتراكات</div></div><div class="stat-icon">ⓘ</div></div>';
    html += '<div class="stat-card stat-subscriptions-total" style="cursor:pointer" onclick="navigate(\'report-subscribers-subscriptions\')"><div class="stat-info"><div class="stat-value">' + subscriptionsTotal.toFixed(2) + '</div><div class="stat-label">الاشتراكات</div></div><div class="stat-icon">ⓘ</div></div>';
    html += '</div><div class="charts-grid">';
    html += '<div class="chart-card pie-chart-container"><h3>ذكور / إناث</h3><div class="chart-wrapper"><canvas id="pieChart" width="250" height="250"></canvas></div></div>';
    html += '<div class="chart-card"><h3>أعمار المشتركين الفعلية</h3><div class="chart-wrapper"><canvas id="ageChart"></canvas></div></div>';
    html += '</div><div class="year-select-wrapper"><select class="year-select"><option>2026</option></select></div><div class="charts-grid">';
    html += '<div class="chart-card"><h3>المشتركين لكل شهر</h3><div class="chart-wrapper"><canvas id="monthSubsChart"></canvas></div></div>';
    html += '<div class="chart-card"><h3>الاشتراكات لكل شهر</h3><div class="chart-wrapper"><canvas id="monthSubsChart2"></canvas></div></div>';
    html += '</div><div class="charts-grid">';
    html += '<div class="chart-card"><h3>زيارات المشتركين لكل شهر</h3><div class="chart-wrapper"><canvas id="visitsChart"></canvas></div></div>';
    html += '<div class="chart-card"><h3>ربح الاشتراكات لكل شهر</h3><div class="chart-wrapper"><canvas id="profitChart"></canvas></div></div></div>';
    return html;
}

function getSubscriberActivitySortTime(subscriber) {
    if (!subscriber || typeof subscriber !== 'object') return 0;
    var candidates = [
        subscriber.updated_at,
        subscriber.updatedAt,
        subscriber.edited_at,
        subscriber.editedAt,
        subscriber.modified_at,
        subscriber.modifiedAt,
        subscriber.created_at,
        subscriber.createdAt,
        subscriber.date,
        subscriber.addDate
    ];

    for (var i = 0; i < candidates.length; i++) {
        var dt = parseDateSafe(candidates[i]);
        if (dt && !isNaN(dt.getTime())) return dt.getTime();
    }

    var idNum = Number(subscriber.id || 0);
    if (!isNaN(idNum) && idNum > 0) return idNum;
    return 0;
}

function getRowSortTime(record, dateFields, idField) {
    if (!record || typeof record !== 'object') return 0;
    var fields = Array.isArray(dateFields) && dateFields.length ? dateFields : ['date', 'addDate', 'created_at', 'updated_at'];
    for (var i = 0; i < fields.length; i++) {
        var key = fields[i];
        if (!key) continue;
        var dt = parseDateSafe(record[key]);
        if (dt && !isNaN(dt.getTime())) return dt.getTime();
    }
    var numericId = Number(record[idField || 'id'] || 0);
    if (!isNaN(numericId) && numericId > 0) return numericId;
    return 0;
}

function newestFirstComparator(a, b, dateFields, idField) {
    var bTime = getRowSortTime(b, dateFields, idField);
    var aTime = getRowSortTime(a, dateFields, idField);
    if (bTime !== aTime) return bTime - aTime;
    var bKey = b && (b[idField] || b.id || '');
    var aKey = a && (a[idField] || a.id || '');
    if (bKey && aKey) return String(bKey).localeCompare(String(aKey));
    return 0;
}

function renderSubscribersList() {
    var pageFilters = getPageFilters();
    var html = '<h2 class="page-title">المشتركين</h2><div class="filter-container">';
    html += filterBar([{ type: 'select', placeholder: 'فحص التكرار', optKey: 'duplication' }, { type: 'select', placeholder: 'إختر الجنس', optKey: 'gender' }, { type: 'select', placeholder: 'لديه رقم هاتف؟', optKey: 'hasPhone' }, { type: 'select', placeholder: 'حالة المشترك', optKey: 'status' }]);
    html += '<div class="filter-actions"><button class="search-btn" onclick="handleFilter()">بحث</button><input type="text" class="filter-input" style="max-width:200px" placeholder="إبحث عن ..." id="subSearchInput" /></div></div>';
    html += '<div style="margin-bottom:0.8rem;text-align:left"><button class="add-new-btn" onclick="openAddSubscriberModal()">إضافة مشترك جديد</button></div>';
    html += '<div class="table-container"><div class="table-wrap"><table><thead><tr><th>رقم المشترك</th><th>الاسم</th><th>رقم الهاتف</th><th>العنوان</th><th>حالة المشترك</th><th>تاريخ الإنضمام</th><th>عدد الاشتراكات</th><th>العمليات</th></tr></thead><tbody>';
    var rows = applySubscribersFilters(DATA.subscribers, pageFilters).slice().sort(function (a, b) {
        var bTime = getSubscriberActivitySortTime(b);
        var aTime = getSubscriberActivitySortTime(a);
        if (bTime !== aTime) return bTime - aTime;
        return String(b.id || '').localeCompare(String(a.id || ''));
    });
    rows.forEach(function (r, i) {
        var cls = i % 2 === 1 ? ' class="row-tinted"' : '';
        var sid = esc(r.id);
        var actions = ['renew', 'delete', 'info', 'edit'];
        if (r.phone && String(r.phone).trim().length >= 5) {
            actions.push('whatsapp');
        }
        var subsCount = getSubscriberSubscriptionCount(r.id);
        html += '<tr' + cls + ' data-type="subscriber" data-id="' + sid + '"><td>' + sid + '</td><td><a class="name-link" href="#" onclick="event.preventDefault();showSubscriberInfo(\'' + sid + '\')">' + esc(r.name) + '</a></td><td>' + esc(r.phone) + '</td><td>' + esc(r.addr) + '</td><td>' + esc(r.status) + '</td><td>' + esc(r.date || '') + '</td><td><a class="subscriptions-link" href="#" onclick="event.preventDefault();openSubscriberSubscriptionsPage(\'' + sid + '\')">' + subsCount + '</a></td><td>' + actionBtns(actions, 'data-type="subscriber" data-id="' + sid + '"') + '</td></tr>';
    });
    html += '</tbody></table></div>' + pagination(1, rows.length, 10) + '</div>';
    return html;
}

function renderSubscriberSubscriptionsPage() {
    var pageFilters = getPageFilters('subscriber-subscriptions');
    var subscriberId = String(pageFilters.subscriberId || '');
    var subscriber = DATA.subscribers.find(function (s) { return String(s.id) === subscriberId; });
    if (!subscriber) {
        return '<h2 class="page-title">الاشتراكات</h2><div class="table-container"><div style="padding:1.4rem;text-align:center;color:#999">تعذر العثور على المشترك</div></div>';
    }

    var searchText = normalizeText(pageFilters.search || '');
    var rows = DATA.subscriptions.filter(function (sub) {
        if (String(sub.subscriber_id || sub.subId || '') !== subscriberId) return false;
        if (!searchText) return true;
        var hay = normalizeText((sub.membership_name || '') + ' ' + (sub.from_date || '') + ' ' + (sub.to_date || ''));
        return hay.indexOf(searchText) !== -1;
    }).sort(function (a, b) {
        return String(b.from_date || '').localeCompare(String(a.from_date || ''));
    });

    var html = '<h2 class="page-title">الاشتراكات (' + esc(subscriber.name || '') + ')</h2>';
    html += '<div class="filter-container">';
    html += '<div class="filter-actions" style="justify-content:space-between;gap:0.8rem;flex-wrap:wrap">';
    html += '<div style="display:flex;gap:.5rem;align-items:center;min-width:340px;max-width:640px;flex:1"><button class="search-btn" onclick="handleFilter()">بحث</button><input type="text" class="filter-input" data-filter="search" placeholder="إبحث عن ..." value="' + esc(pageFilters.search || '') + '" /></div>';
    html += '<input type="hidden" class="filter-input" data-filter="subscriberId" value="' + esc(subscriberId) + '" />';
    html += '<div style="display:flex;gap:.5rem"><button class="add-new-btn" onclick="openRenewModal({ subId: \'' + esc(subscriber.id) + '\' })">إضافة اشتراك جديد</button><button class="search-btn" onclick="navigate(\'subscribers-list\')">رجوع</button></div>';
    html += '</div></div>';

    html += '<div class="table-container"><div class="table-wrap"><table><thead><tr><th>#</th><th>العضوية</th><th>السعر</th><th>المبلغ المدفوع</th><th>من تاريخ</th><th>إلى تاريخ</th><th>الزيارات</th><th>العمليات</th></tr></thead><tbody>';
    if (!rows.length) {
        html += '<tr><td colspan="8" style="padding:1rem;text-align:center;color:#999">لا توجد اشتراكات لهذا المشترك</td></tr>';
    } else {
        rows.forEach(function (sub, i) {
            var cls = i % 2 === 1 ? ' class="row-tinted"' : '';
            var subId = esc(sub.id || '');
            var membershipRow = DATA.membershipTypes.find(function (m) {
                return String(m.id || '') === String(sub.membership_id || '') || normalizeText(m.name || '') === normalizeText(sub.membership_name || '');
            }) || null;
            var membershipAllowsVisits = membershipRow && (membershipRow.allow_visits === true || membershipRow.allow_visits === 'true' || Number(membershipRow.allow_visits || 0) === 1);
            var totalVisits = Number(sub.total_visits != null ? sub.total_visits : 0);
            var remainingVisits = Number(sub.remaining_visits != null ? sub.remaining_visits : 0);
            var hasVisits = membershipAllowsVisits || totalVisits > 0 || remainingVisits > 0;
            var visitsDisplay = hasVisits ? (Math.max(totalVisits, 0) + ' / ' + Math.max(remainingVisits, 0)) : 'غير محدود';
            html += '<tr' + cls + ' data-type="subscription" data-id="' + subId + '"><td>' + subId + '</td><td>' + esc(sub.membership_name || '') + '</td><td>' + Number(sub.fee || 0).toFixed(2) + '</td><td>' + Number(sub.paid || 0).toFixed(2) + '</td><td>' + esc(String(sub.from_date || '').slice(0, 10)) + '</td><td>' + esc(String(sub.to_date || '').slice(0, 10)) + '</td><td>' + esc(visitsDisplay) + '</td><td>' + actionBtns(['delete', 'info', 'edit', 'pay', 'payments', 'visit'], 'data-type="subscription" data-id="' + subId + '"') + '</td></tr>';
        });
    }
    html += '</tbody></table></div>' + pagination(1, rows.length, 10) + '</div>';
    return html;
}

function renderCheckins() {
    var pageFilters = getPageFilters();
    var todayYmd = toYmd(new Date());
    var dateRange = getDateRangeBounds(pageFilters, ['dateRange', 'date']);
    var html = '<h2 class="page-title">دخول المشتركين</h2><div class="filter-container">';
    html += filterBar([{ type: 'select', placeholder: 'إختر الجنس', optKey: 'gender' }, { type: 'select', placeholder: 'إختر المشترك', optKey: 'subscriber' }, { type: 'date', placeholder: 'التاريخ' }, { type: 'select', placeholder: 'إختر العضوية', optKey: 'membership' }]);
    html += '<div class="filter-actions"><button class="search-btn" onclick="handleFilter()">بحث</button><input type="text" class="filter-input" style="max-width:200px" placeholder="إبحث عن ..." /></div></div>';
    html += '<div style="margin-bottom:0.8rem;text-align:left"><button class="add-new-btn" onclick="openAddCheckinModal()">إضافة دخول مشترك جديد</button></div>';
    html += '<div class="table-container"><div class="table-wrap"><table><thead><tr><th>الرقم</th><th>إسم المشترك</th><th>تاريخ الدخول</th><th>تاريخ الإشتراك</th><th>العضوية</th><th>حالة المشترك</th><th>العمليات</th></tr></thead><tbody>';
    var rows = DATA.checkins.filter(function (r) {
        var dToday = parseDateSafe(r.date);
        if (!dToday) return false;
        if (dateRange) {
            var t = dToday.getTime();
            if (t < dateRange.from.getTime() || t > dateRange.to.getTime()) return false;
        } else if (toYmd(dToday) !== todayYmd) {
            return false;
        }
        if (pageFilters.subscriber && pageFilters.subscriber !== 'الكل' && normalizeText(r.name) !== normalizeText(pageFilters.subscriber)) return false;
        if (pageFilters.membership && pageFilters.membership !== 'الكل' && normalizeText(r.membership) !== normalizeText(pageFilters.membership)) return false;
        if (pageFilters.search && normalizeText(r.name + ' ' + r.membership).indexOf(normalizeText(pageFilters.search)) === -1) return false;
        return true;
    }).sort(function (a, b) {
        return newestFirstComparator(a, b, ['date', 'created_at', 'updated_at']);
    });
    rows.forEach(function (r, i) {
        var cls = i % 2 === 1 ? ' class="row-tinted"' : '';
        html += '<tr' + cls + ' data-type="checkin" data-id="' + r.id + '"><td>' + r.id + '</td><td>' + esc(r.name) + '</td><td>' + r.date + '</td><td>' + r.subDate + '</td><td>' + esc(r.membership) + '</td><td>' + esc(r.status) + '</td><td>' + actionBtns(['delete', 'info', 'edit'], 'data-type="checkin" data-id="' + r.id + '"') + '</td></tr>';
    });
    html += '</tbody></table></div>' + pagination(1, rows.length, 10) + '</div>';
    return html;
}

function renderAccountingOverview() {
    var expensesTotal = DATA.expenses.reduce(function (sum, e) { return sum + Number(e.amount || 0); }, 0);
    var activeMemberships = DATA.membershipTypes.length;
    var html = '<h2 class="page-title">نظرة عامة</h2><div class="stats-grid" style="grid-template-columns:repeat(2,1fr)">';
    html += '<div class="stat-card" style="background:#DC2660"><div class="stat-info"><div class="stat-value">' + expensesTotal.toFixed(2) + '</div><div class="stat-label">المصاريف</div></div><div class="stat-icon">ⓘ</div></div>';
    html += '<div class="stat-card stat-green"><div class="stat-info"><div class="stat-value">' + activeMemberships + '</div><div class="stat-label">العضويات الفعالة</div></div><div class="stat-icon">\uD83D\uDCE2</div></div>';
    html += '</div><div class="year-select-wrapper"><select class="year-select"><option>2026</option></select></div>';
    html += '<div class="charts-grid"><div class="chart-card"><h3>المصاريف لكل شهر</h3><div class="chart-wrapper"><canvas id="expensesMonthChart"></canvas></div></div></div>';
    return html;
}

function renderMemberships() {
    var html = '<h2 class="page-title">العضويات</h2><div class="filter-container"><div class="simple-search"><input type="text" placeholder="إبحث عن ..." /><button class="search-btn" onclick="handleFilter()">بحث</button></div></div>';
    
    var isIsolated = state.currentUser && state.currentUser.role === 'isolated_manager';
    if (!isIsolated) {
        html += '<div style="margin-bottom:0.8rem;text-align:left"><button class="add-new-btn" onclick="openAddMembershipModal()">إضافة عضوية جديدة</button></div>';
    }
    
    html += '<div class="table-container"><div class="table-wrap"><table><thead><tr><th>#</th><th>الاسم</th><th>عدد الأيام</th><th>السعر</th><th>نظام الزيارات</th><th>إظهار للمشتركين</th><th>أضيف بواسطة (الاسم)</th><th>أضيف بواسطة (البريد)</th><th>أضيف بتاريخ</th><th>العمليات</th></tr></thead><tbody>';
    var membershipRows = DATA.membershipTypes.slice().sort(function (a, b) {
        return newestFirstComparator(a, b, ['addDate', 'created_at', 'updated_at']);
    });
    membershipRows.forEach(function (r, i) {
        var cls = i % 2 === 1 ? ' class="row-tinted"' : '';
        var basePrice = Number(r.price || 0);
        var totalDays = Number(r.months || 0) * 30 + Number(r.extra || 0);
        var allowVisits = (r.allow_visits === true || r.allow_visits === 'true' || Number(r.allow_visits || 0) === 1);
        var showForUsers = (r.show_for_users === true || r.show_for_users === 'true' || Number(r.show_for_users || 0) === 1);
        var visitsSymbol = allowVisits ? ('✅ (' + Number(r.visits_count || 0) + ')') : '⛔';
        var showSymbol = showForUsers ? '👁️ ✅' : '🙈 ⛔';
        var creatorMeta = getRecordCreatorMeta(r);
        
        var actBtns = isIsolated ? ['info'] : ['delete', 'info', 'edit'];
        
        html += '<tr' + cls + ' data-type="membership" data-id="' + r.id + '"><td>' + r.id + '</td><td>' + esc(r.name) + '</td><td>' + totalDays + '</td><td>' + basePrice.toFixed(2) + '</td><td>' + esc(visitsSymbol) + '</td><td>' + esc(showSymbol) + '</td><td>' + esc(creatorMeta.username) + '</td><td>' + esc(creatorMeta.email) + '</td><td>' + esc(r.addDate || '') + '</td><td>' + actionBtns(actBtns, 'data-type="membership" data-id="' + r.id + '"') + '</td></tr>';
    });
    html += '</tbody></table></div>' + pagination(1, membershipRows.length, 10) + '</div>';
    return html;
}

function renderExpenses() {
    var paidRows = [];
    var unpaidRows = [];
    DATA.expenses.forEach(function (e) {
        var state = getExpensePaymentState(e);
        if (state.isPaid) paidRows.push(e);
        else unpaidRows.push(e);
    });
    paidRows.sort(function (a, b) {
        return newestFirstComparator(a, b, ['paid_at', 'date', 'addDate', 'updated_at', 'created_at']);
    });
    unpaidRows.sort(function (a, b) {
        return newestFirstComparator(a, b, ['date', 'next_due_date', 'addDate', 'updated_at', 'created_at']);
    });
    var totalAll = DATA.expenses.reduce(function (sum, e) { return sum + Number(e.amount || 0); }, 0);
    var totalPaid = paidRows.reduce(function (sum, e) { return sum + Number(e.amount || 0); }, 0);
    var totalUnpaid = unpaidRows.reduce(function (sum, e) { return sum + Number(e.amount || 0); }, 0);

    var html = '<h2 class="page-title">المصاريف</h2><div class="summary-row"><span class="summary-green">المدفوعة : ' + totalPaid.toFixed(2) + '</span> | <span class="summary-red">غير المدفوعة : ' + totalUnpaid.toFixed(2) + '</span> | <span class="summary-blue">الإجمالي : ' + totalAll.toFixed(2) + '</span></div><div class="filter-container"><div class="simple-search"><input type="text" placeholder="إبحث عن ..." /><button class="search-btn" onclick="handleFilter()">بحث</button></div></div>';
    html += '<div style="margin-bottom:0.8rem;text-align:left"><button class="add-new-btn" onclick="openAddExpenseModal()">إضافة مصروف جديد</button></div>';
    html += '<div class="table-container"><div class="table-title">المصاريف غير المدفوعة</div><div class="table-wrap"><table><thead><tr><th>الاسم</th><th>المبلغ</th><th>النوع</th><th>الحالة</th><th>التاريخ</th><th>الفئة</th><th>أضيف بواسطة</th><th>أضيف بتاريخ</th><th>العمليات</th></tr></thead><tbody>';
    unpaidRows.forEach(function (r, i) {
        var cls = i % 2 === 1 ? ' class="row-tinted"' : '';
        var eid = esc(r.id != null ? r.id : '');
        var createdBy = getRecordCreatorMeta(r).label;
        var state = getExpensePaymentState(r);
        html += '<tr' + cls + ' data-type="expense" data-id="' + eid + '"><td>' + esc(r.name) + '</td><td>' + Number(r.amount || 0).toFixed(2) + '</td><td>' + esc(r.expense_type || r.type || 'يومي') + '</td><td>' + esc(state.label) + '</td><td>' + esc(r.date || '') + '</td><td>' + esc(r.category) + '</td><td>' + esc(createdBy) + '</td><td>' + esc(r.addDate || '') + '</td><td>' + actionBtns(['pay', 'delete', 'info', 'edit'], 'data-type="expense" data-id="' + eid + '"') + '</td></tr>';
    });
    html += '</tbody></table></div>' + pagination(1, unpaidRows.length, 10) + '</div>';
    html += '<div class="table-container" style="margin-top:1rem"><div class="table-title">المصاريف المدفوعة</div><div class="table-wrap"><table><thead><tr><th>الاسم</th><th>المبلغ</th><th>النوع</th><th>الحالة</th><th>التاريخ</th><th>الفئة</th><th>أضيف بواسطة</th><th>أضيف بتاريخ</th><th>العمليات</th></tr></thead><tbody>';
    if (!paidRows.length) {
        html += '<tr><td colspan="9" style="padding:1rem;text-align:center;color:#999">لا توجد مصاريف مدفوعة</td></tr>';
    } else {
        paidRows.forEach(function (r, i) {
            var cls2 = i % 2 === 1 ? ' class="row-tinted"' : '';
            var eid2 = esc(r.id != null ? r.id : '');
            var createdBy2 = getRecordCreatorMeta(r).label;
            var state2 = getExpensePaymentState(r);
            html += '<tr' + cls2 + ' data-type="expense" data-id="' + eid2 + '"><td>' + esc(r.name) + '</td><td>' + Number(r.amount || 0).toFixed(2) + '</td><td>' + esc(r.expense_type || r.type || 'يومي') + '</td><td>' + esc(state2.label) + '</td><td>' + esc(r.date || '') + '</td><td>' + esc(r.category) + '</td><td>' + esc(createdBy2) + '</td><td>' + esc(r.addDate || '') + '</td><td>' + actionBtns(['delete', 'info', 'edit'], 'data-type="expense" data-id="' + eid2 + '"') + '</td></tr>';
        });
    }
    html += '</tbody></table></div>' + pagination(1, paidRows.length, 10) + '</div>';
    return html;
}

function renderReportDebts() {
    var pageFilters = getPageFilters();
    var html = '<h2 class="page-title">تقرير الديون</h2><div class="filter-container">';
    html += filterBar([{ type: 'select', placeholder: 'إختر الجنس', optKey: 'gender' }, { type: 'select', placeholder: 'إختر المشترك', optKey: 'subscriber' }, { type: 'date', placeholder: 'التاريخ' }, { type: 'text', placeholder: 'إبحث عن' }]);
    html += '<div class="filter-actions"><button class="search-btn" onclick="handleFilter()">بحث</button></div></div>';

    var today = toYmd(new Date());
    var subscribersById = {};
    normalizeRows(DATA.subscribers).forEach(function (s) {
        subscribersById[String(s.id)] = s;
    });

    var rows = typeof getCurrentDebtsRows === 'function' ? getCurrentDebtsRows() : [];

    rows = applySubscribersFilters(rows, pageFilters);
    rows.sort(function (a, b) {
        return newestFirstComparator(a, b, ['date', 'subscription_to', 'subscription_from']);
    });

    var totalsBySubscriber = {};
    rows.forEach(function (r) {
        var key = String(r.subscriberId || r.name || '');
        totalsBySubscriber[key] = Number(totalsBySubscriber[key] || 0) + Number(r.amount || 0);
    });

    var total = rows.reduce(function (sum, r) { return sum + Number(r.amount || 0); }, 0);
    html += '<div class="summary-row"><span class="summary-red">المبلغ الكلي : ' + total.toFixed(2) + '</span></div>';
    html += '<div style="margin-bottom:0.8rem;text-align:left"><button class="export-btn" onclick="exportTableCSV()">\u2B07 تنزيل ديون المشتركين</button></div>';
    html += '<div class="table-container"><div class="table-wrap"><table><thead><tr><th>إسم المشترك</th><th>العنوان</th><th>نوع الدين</th><th>إجمالي دين المشترك</th><th>سعر الاشتراك</th><th>المدفوع</th><th>المتبقي</th><th>الفترة</th><th>التاريخ</th><th>العمليات</th></tr></thead><tbody>';
    rows.forEach(function (r, i) {
        var cls = i % 2 === 1 ? ' class="row-tinted"' : '';
        var key = String(r.subscriberId || r.name || '');
        html += '<tr' + cls + ' data-type="debt" data-id="' + esc(r.id || '') + '"><td>' + esc(r.name) + '</td><td>' + esc(r.addr) + '</td><td>' + esc(r.type) + '</td><td>' + Number(totalsBySubscriber[key] || 0).toFixed(2) + '</td><td>' + Number(r.fee || 0).toFixed(2) + '</td><td>' + Number(r.paid || 0).toFixed(2) + '</td><td>' + Number(r.amount || 0).toFixed(2) + '</td><td>' + esc((r.from || '') + ' - ' + (r.to || '')) + '</td><td>' + esc(r.date || '') + '</td><td>' + actionBtns(['pay', 'edit'], 'data-type="debt" data-id="' + esc(r.id || '') + '"') + '</td></tr>';
    });
    html += '</tbody></table></div></div>';
    var debtPaymentRows = DATA.payments.filter(function (p) {
        return normalizeText(p.source || '') === normalizeText('تسديد دين') || normalizeText(p.payment_type || '') === normalizeText('سداد دين');
    }).sort(function (a, b) {
        return String(b.date || '').localeCompare(String(a.date || ''));
    }).slice(0, 50);
    html += renderPaymentsHistorySection('سجل دفعات الديون', debtPaymentRows);
    return html;
}

function renderReportSales() {
    var pageFilters = getPageFilters();
    var typeFilter = pageFilters.salesType || 'الكل';
    var categoryFilter = pageFilters.expenseCategory || 'الكل';
    var flowFilter = pageFilters.salesFlow || 'الكل';
    var searchFilter = normalizeText(pageFilters.search || '');
    var dateRangeFilter = String(pageFilters.dateRange || '').trim();

    var dateRange = getDateRangeBounds(pageFilters, ['dateRange', 'date']);

    var rows = DATA.expenses.filter(function (r) {
        var itemType = String(r.expense_type || r.type || 'يومي');
        var itemFlow = 'مصروف';
        if (typeFilter && typeFilter !== 'الكل' && normalizeText(itemType) !== normalizeText(typeFilter)) return false;
        if (categoryFilter && categoryFilter !== 'الكل' && normalizeText(r.category || '') !== normalizeText(categoryFilter)) return false;
        if (flowFilter && flowFilter !== 'الكل' && normalizeText(itemFlow) !== normalizeText(flowFilter)) return false;
        if (dateRange) {
            var rowDate = parseDateSafe(r.date || r.addDate);
            if (!rowDate) return false;
            var rowTime = rowDate.getTime();
            if (rowTime < dateRange.from.getTime() || rowTime > dateRange.to.getTime()) return false;
        }
        if (searchFilter) {
            var hay = normalizeText((r.name || '') + ' ' + (r.category || '') + ' ' + (r.expense_type || r.type || '') + ' ' + (r.by || '') + ' ' + (r.description || ''));
            if (hay.indexOf(searchFilter) === -1) return false;
        }
        return true;
    });

    var paidExpenses = rows.filter(function (e) { return getExpensePaymentState(e).isPaid; }).sort(function (a, b) {
        return newestFirstComparator(a, b, ['paid_at', 'date', 'addDate', 'updated_at', 'created_at']);
    });
    var unpaidExpenses = rows.filter(function (e) { return !getExpensePaymentState(e).isPaid; }).sort(function (a, b) {
        return newestFirstComparator(a, b, ['date', 'next_due_date', 'addDate', 'updated_at', 'created_at']);
    });
    var expensesTotal = rows.reduce(function (sum, e) { return sum + Number(e.amount || 0); }, 0);
    var paidExpensesTotal = paidExpenses.reduce(function (sum, e) { return sum + Number(e.amount || 0); }, 0);
    var unpaidExpensesTotal = unpaidExpenses.reduce(function (sum, e) { return sum + Number(e.amount || 0); }, 0);
    var salesTotal = DATA.payments.reduce(function (sum, p) {
        if (String(p.moveType || 'دائن') !== 'دائن') return sum;
        if (dateRange) {
            var payDate = parseDateSafe(p.date);
            if (!payDate) return sum;
            var payTime = payDate.getTime();
            if (payTime < dateRange.from.getTime() || payTime > dateRange.to.getTime()) return sum;
        }
        return sum + Number(p.amount || 0);
    }, 0);
    var improvementsTotal = 0;
    var netProfit = salesTotal - expensesTotal + improvementsTotal;

    var rangeValue = dateRangeFilter || '04/30/2026 - 04/01/2026';
    var html = '<h2 class="page-title">تقرير المبيعات والمصاريف</h2>';
    html += '<div class="export-actions"><button class="print-btn" title="طباعة" onclick="window.print()">\uD83D\uDDA8</button><button class="excel-btn" title="Excel" onclick="exportTableCSV()">\uD83D\uDCD7</button></div>';
    html += '<div class="filter-container">';
    html += '<div class="filter-grid" style="grid-template-columns:1.1fr 1fr 1fr 1fr;gap:.8rem">';
    html += renderDateRangeFilterControls('dateRange', 'dateRangePreset', rangeValue, pageFilters.dateRangePreset || 'custom');
    html += '<select class="filter-select" data-filter="salesType"><option value="الكل">إختر النوع</option><option value="يومي"' + (normalizeText(typeFilter) === normalizeText('يومي') ? ' selected' : '') + '>يومي</option><option value="شهري"' + (normalizeText(typeFilter) === normalizeText('شهري') ? ' selected' : '') + '>شهري</option><option value="سنوي"' + (normalizeText(typeFilter) === normalizeText('سنوي') ? ' selected' : '') + '>سنوي</option></select>';
    html += '<select class="filter-select" data-filter="expenseCategory"><option value="الكل">الفئة</option>';
    getFilterOptions('expenseCategory').forEach(function (cat, i) {
        if (i === 0) return;
        html += '<option value="' + esc(cat) + '"' + (normalizeText(categoryFilter) === normalizeText(cat) ? ' selected' : '') + '>' + esc(cat) + '</option>';
    });
    html += '</select>';
    html += '<select class="filter-select" data-filter="salesFlow"><option value="الكل">Select Some Options</option><option value="مصروف"' + (normalizeText(flowFilter) === normalizeText('مصروف') ? ' selected' : '') + '>مصروف</option><option value="مبيع"' + (normalizeText(flowFilter) === normalizeText('مبيع') ? ' selected' : '') + '>مبيع</option><option value="تحسين"' + (normalizeText(flowFilter) === normalizeText('تحسين') ? ' selected' : '') + '>تحسين</option></select>';
    html += '</div>';
    html += '<div class="filter-actions" style="justify-content:flex-end;gap:.8rem;margin-top:.8rem"><button class="search-btn" onclick="handleFilter()">بحث</button><input type="text" class="filter-input" data-filter="search" style="max-width:280px" placeholder="إبحث عن ..." value="' + esc(pageFilters.search || '') + '" /></div>';
    html += '</div>';
    html += '<div class="summary-row"><span style="color:#22c55e;font-weight:700">المصاريف المدفوعة : ' + paidExpensesTotal.toFixed(2) + '</span> | <span style="color:#ef4444;font-weight:700">المصاريف غير المدفوعة : ' + unpaidExpensesTotal.toFixed(2) + '</span> | <span style="font-weight:700">الإجمالي : ' + expensesTotal.toFixed(2) + '</span> | <span style="color:#22c55e;font-weight:700">التحسينات : ' + improvementsTotal.toFixed(2) + '</span> | <span style="color:#ef4444;font-weight:700">صافي الربح : ' + netProfit.toFixed(2) + '</span></div>';
    html += '<div class="table-container"><div class="table-title">المصاريف غير المدفوعة</div><div class="table-wrap"><table><thead><tr><th>الاسم</th><th>المبلغ</th><th>الحالة</th><th>الفئة</th><th>النوع</th><th>أضيف عن طريق</th><th>أضيف بتاريخ</th></tr></thead><tbody>';
    if (!unpaidExpenses.length) {
        html += '<tr><td colspan="7" style="padding:1rem;text-align:center;color:#999">لا توجد مصاريف غير مدفوعة</td></tr>';
    } else {
        unpaidExpenses.forEach(function (r, i) {
            var cls = i % 2 === 1 ? ' class="row-tinted"' : '';
            var createdBy = getRecordCreatorMeta(r).label;
            var state = getExpensePaymentState(r);
            html += '<tr' + cls + '><td>' + esc(r.name || '') + '</td><td>' + Number(r.amount || 0).toFixed(2) + '</td><td>' + esc(state.label) + '</td><td>' + esc(r.category || '') + '</td><td>' + esc(r.expense_type || r.type || 'يومي') + '</td><td>' + esc(createdBy) + '</td><td>' + esc(r.date || '') + '</td></tr>';
        });
    }
    html += '</tbody></table></div>' + pagination(1, unpaidExpenses.length, 10) + '</div>';

    html += '<div class="table-container" style="margin-top:1rem"><div class="table-title">المصاريف المدفوعة</div><div class="table-wrap"><table><thead><tr><th>الاسم</th><th>المبلغ</th><th>الحالة</th><th>الفئة</th><th>النوع</th><th>أضيف عن طريق</th><th>أضيف بتاريخ</th></tr></thead><tbody>';
    if (!paidExpenses.length) {
        html += '<tr><td colspan="7" style="padding:1rem;text-align:center;color:#999">لا توجد مصاريف مدفوعة</td></tr>';
    } else {
        paidExpenses.forEach(function (r, i) {
            var cls = i % 2 === 1 ? ' class="row-tinted"' : '';
            var createdBy = getRecordCreatorMeta(r).label;
            var state = getExpensePaymentState(r);
            html += '<tr' + cls + '><td>' + esc(r.name || '') + '</td><td>' + Number(r.amount || 0).toFixed(2) + '</td><td>' + esc(state.label) + '</td><td>' + esc(r.category || '') + '</td><td>' + esc(r.expense_type || r.type || 'يومي') + '</td><td>' + esc(createdBy) + '</td><td>' + esc(r.date || '') + '</td></tr>';
        });
    }
    html += '</tbody></table></div>' + pagination(1, paidExpenses.length, 10) + '</div>';
    return html;
}

function renderReportSalaries() {
    var pageFilters = getPageFilters();
    var dateRange = getDateRangeBounds(pageFilters, ['dateRange', 'date']);
    var totalSalaries = DATA.employees.reduce(function (sum, e) { return sum + Number(e.salary || 0); }, 0);
    var html = '<h2 class="page-title">تقرير رواتب الموظفين</h2>';
    html += '<div class="export-actions"><button class="print-btn" onclick="window.print()">\uD83D\uDDA8 طباعة</button><button class="excel-btn" onclick="exportTableCSV()">\uD83D\uDCE5 Excel</button></div>';
    html += '<div class="filter-container">';
    html += filterBar([{ type: 'select', placeholder: 'إختر الموظف', optKey: 'employee' }, { type: 'select', placeholder: 'نوع الوظيفة', optKey: 'jobType' }, { type: 'date', placeholder: 'التاريخ' }]);
    html += '<div class="filter-actions"><button class="search-btn" onclick="handleFilter()">بحث</button></div></div>';
    html += '<div class="summary-row"><span>مجموع الرواتب : ' + totalSalaries.toFixed(2) + '</span></div>';
    html += '<div class="table-container"><div class="table-wrap"><table><thead><tr><th>الموظف</th><th>الهاتف</th><th>البريد الإلكتروني</th><th>نوع الوظيفة</th><th>الراتب الشهري</th><th>الدور</th><th>تاريخ الإضافة</th><th>العمليات</th></tr></thead><tbody>';
    var rows = DATA.employees.filter(function (e) {
        if (pageFilters.employee && pageFilters.employee !== 'الكل' && normalizeText(e.name) !== normalizeText(pageFilters.employee)) return false;
        if (pageFilters.jobType && pageFilters.jobType !== 'الكل' && normalizeText(e.job_title || '') !== normalizeText(pageFilters.jobType)) return false;
        if (dateRange && !isDateInRange(e.addDate || e.created_at, dateRange)) return false;
        return true;
    }).sort(function (a, b) {
        return newestFirstComparator(a, b, ['addDate', 'created_at', 'updated_at', 'lastLogin']);
    });
    if (rows.length === 0) {
        html += '<tr><td colspan="8" style="padding:2rem;color:#999">لا توجد بيانات</td></tr>';
    } else {
        rows.forEach(function (e, i) {
            var cls = i % 2 === 1 ? ' class="row-tinted"' : '';
            var salary = Number(e.salary || 0);
            html += '<tr' + cls + '><td>' + esc(e.name || '') + '</td><td>' + esc(e.phone || '') + '</td><td>' + esc(e.email || '') + '</td><td>' + esc(e.job_title || '') + '</td><td>' + salary.toFixed(2) + '</td><td>' + esc(e.role || '') + '</td><td>' + esc(e.addDate || '') + '</td><td>' + actionBtns(['info', 'edit', 'delete'], 'data-type="employee" data-id="' + esc(e.id || '') + '"') + '</td></tr>';
        });
    }
    html += '</tbody></table></div></div>';
    html += '<div style="margin-top:2rem;text-align:center"><button class="add-new-btn" onclick="processEmployeeSalaries()">✓ معالجة الرواتب الشهرية اليوم</button></div>';
    return html;
}

function renderReportPayments() {
    var pageFilters = getPageFilters();
    var dateRangeFilter = String(pageFilters.dateRange || '').trim();
    var dateRange = getDateRangeBounds(pageFilters, ['dateRange', 'date']);
    var credit = 0;
    var debit = 0;
    var rows = DATA.payments.filter(function (p) {
        if (pageFilters.subscriber && pageFilters.subscriber !== 'الكل' && normalizeText(p.name) !== normalizeText(pageFilters.subscriber)) return false;
        if (pageFilters.payType && pageFilters.payType !== 'الكل' && normalizeText(p.type) !== normalizeText(pageFilters.payType)) return false;
        if (pageFilters.bank && pageFilters.bank !== 'الكل' && normalizeText(p.bank || 'بدون بنك') !== normalizeText(pageFilters.bank)) return false;
        if (pageFilters.paymentType && pageFilters.paymentType !== 'الكل' && normalizeText(p.payment_type || '') !== normalizeText(pageFilters.paymentType)) return false;
        if (pageFilters.moveType && pageFilters.moveType !== 'الكل' && normalizeText(p.moveType) !== normalizeText(pageFilters.moveType)) return false;
        if (pageFilters.source && pageFilters.source !== 'الكل' && normalizeText(p.source) !== normalizeText(pageFilters.source)) return false;
        if (pageFilters.search && normalizeText((p.name || '') + ' ' + (p.desc || '')).indexOf(normalizeText(pageFilters.search)) === -1) return false;
        if (dateRange) {
            var d = parseDateSafe(p.date);
            if (!d) return false;
            var t = d.getTime();
            if (t < dateRange.from.getTime() || t > dateRange.to.getTime()) return false;
        }
        return true;
    }).sort(function (a, b) {
        return newestFirstComparator(a, b, ['date', 'created_at', 'updated_at']);
    });
    rows.forEach(function (p) {
        var amount = Number(p.amount || 0);
        if (String(p.moveType || 'دائن') === 'دائن') credit += amount;
        else debit += amount;
    });
    var total = credit - debit;

    var rangeValue = dateRangeFilter || '04/08/2026 - 04/08/2026';
    var html = '<h2 class="page-title">تقرير الدفعات</h2><div class="filter-container">';
    html += '<div class="filter-grid" style="grid-template-columns:repeat(4,minmax(180px,1fr));gap:.8rem">';
    html += '<select class="filter-select" data-filter="bank"><option value="الكل">إختر البنك</option>';
    getFilterOptions('bank').forEach(function (bank, idx) {
        if (idx === 0) return;
        html += '<option value="' + esc(bank) + '"' + (normalizeText(pageFilters.bank || '') === normalizeText(bank) ? ' selected' : '') + '>' + esc(bank) + '</option>';
    });
    html += '</select>';
    html += '<select class="filter-select" data-filter="payType"><option value="الكل">إختر نوع الدفعة</option><option value="نقدي"' + (normalizeText(pageFilters.payType || '') === normalizeText('نقدي') ? ' selected' : '') + '>نقدي</option><option value="فيزا"' + (normalizeText(pageFilters.payType || '') === normalizeText('فيزا') ? ' selected' : '') + '>فيزا</option><option value="شيك"' + (normalizeText(pageFilters.payType || '') === normalizeText('شيك') ? ' selected' : '') + '>شيك</option><option value="كليك"' + (normalizeText(pageFilters.payType || '') === normalizeText('كليك') ? ' selected' : '') + '>كليك</option><option value="المحفظة"' + (normalizeText(pageFilters.payType || '') === normalizeText('المحفظة') ? ' selected' : '') + '>المحفظة</option></select>';
    html += renderDateRangeFilterControls('dateRange', 'dateRangePreset', rangeValue, pageFilters.dateRangePreset || 'custom');
    html += '<select class="filter-select" data-filter="subscriber"><option value="الكل">إختر المشترك</option>';
    getFilterOptions('subscriber').forEach(function (subscriber, idx) {
        if (idx === 0) return;
        html += '<option value="' + esc(subscriber) + '"' + (normalizeText(pageFilters.subscriber || '') === normalizeText(subscriber) ? ' selected' : '') + '>' + esc(subscriber) + '</option>';
    });
    html += '</select>';
    html += '</div>';

    html += '<div class="filter-grid" style="grid-template-columns:repeat(4,minmax(180px,1fr));gap:.8rem;margin-top:.8rem">';
    html += '<input type="text" class="filter-input" data-filter="search" placeholder="إبحث عن ..." value="' + esc(pageFilters.search || '') + '" />';
    html += '<select class="filter-select" data-filter="source"><option value="الكل">المصدر</option>';
    getFilterOptions('source').forEach(function (src, idx) {
        if (idx === 0) return;
        html += '<option value="' + esc(src) + '"' + (normalizeText(pageFilters.source || '') === normalizeText(src) ? ' selected' : '') + '>' + esc(src) + '</option>';
    });
    html += '</select>';
    html += '<select class="filter-select" data-filter="employee"><option value="الكل">إختر الموظف</option>';
    getFilterOptions('employee').forEach(function (emp, idx) {
        if (idx === 0) return;
        html += '<option value="' + esc(emp) + '"' + (normalizeText(pageFilters.employee || '') === normalizeText(emp) ? ' selected' : '') + '>' + esc(emp) + '</option>';
    });
    html += '</select>';
    html += '<select class="filter-select" data-filter="moveType"><option value="الكل">إختر نوع الحركة</option><option value="دائن"' + (normalizeText(pageFilters.moveType || '') === normalizeText('دائن') ? ' selected' : '') + '>دائن</option><option value="مدين"' + (normalizeText(pageFilters.moveType || '') === normalizeText('مدين') ? ' selected' : '') + '>مدين</option></select>';
    html += '</div>';
    html += '<div class="filter-actions" style="justify-content:flex-end;gap:.8rem;margin-top:.8rem"><button class="search-btn" onclick="handleFilter()">بحث</button></div></div>';
    html += '<div class="summary-row"><span>دائن : ' + credit.toFixed(2) + '</span> | <span>مدين : ' + debit.toFixed(2) + '</span> | <span class="summary-blue">المجموع : ' + total.toFixed(2) + '</span></div>';
    html += '<div class="table-container"><div class="table-wrap"><table><thead><tr><th>رقم الدفعة</th><th>إسم المشترك</th><th>معرف المصدر</th><th>المصدر</th><th>الوصف</th><th>المبلغ</th><th>طريقة الدفع</th><th>البنك</th><th>نوع الدفع</th><th>تاريخ الدفعة</th><th>أضيف عن طريق</th><th>العمليات</th></tr></thead><tbody>';
    rows.forEach(function (r, i) { var cls = i % 2 === 1 ? ' class="row-tinted"' : ''; var createdBy = getRecordCreatorMeta(r).label; html += '<tr' + cls + ' data-type="payment" data-id="' + esc(r.id || '') + '"><td>' + esc(r.id || '') + '</td><td>' + esc(r.name || '') + '</td><td>' + esc(r.subId || '') + '</td><td>' + esc(r.source || '') + '</td><td>' + esc(r.desc || '') + '</td><td>' + Number(r.amount || 0).toFixed(2) + '</td><td>' + esc(r.type || '') + '</td><td>' + esc(r.bank || 'بدون بنك') + '</td><td>' + esc(r.payment_type || '') + '</td><td>' + esc(r.date || '') + '</td><td>' + esc(createdBy) + '</td><td>' + actionBtns(['delete', 'print'], 'data-type="payment" data-id="' + esc(r.id || '') + '"') + '</td></tr>' });
    html += '</tbody></table></div>' + pagination(1, rows.length, 10) + '</div>';
    return html;
}

function renderReportBudget() {
    var pageFilters = getPageFilters();
    var now = new Date();
    var selectedMonth = parseInt(pageFilters.budgetMonth, 10) || (now.getMonth() + 1);
    var selectedYear = parseInt(pageFilters.budgetYear, 10) || now.getFullYear();
    var dateRangeFilter = buildMonthRangeString(selectedMonth, selectedYear);
    var effectiveFilters = Object.assign({}, pageFilters, {
        dateRange: dateRangeFilter
    });
    var dateRange = getDateRangeBounds(effectiveFilters, ['dateRange', 'date']);
    var budgetMetrics = computeBudgetMetrics(dateRange);
    var incomePaymentRows = budgetMetrics.incomePaymentRows;
    var outgoingPaymentRows = budgetMetrics.outgoingPaymentRows;
    var uncategorizedPaymentRows = budgetMetrics.uncategorizedPaymentRows;
    var expenseRows = budgetMetrics.expenseRows;
    var outgoingCoveredRows = budgetMetrics.outgoingCoveredRows;
    var totalIncomePayments = budgetMetrics.totalIncomePayments;
    var totalOutgoingPayments = budgetMetrics.totalOutgoingPayments;
    var totalOutgoingCovered = budgetMetrics.totalOutgoingCovered;
    var totalOutgoingStandalone = budgetMetrics.totalOutgoingStandalone;
    var totalUncategorizedPayments = budgetMetrics.totalUncategorizedPayments;
    var totalExpenses = budgetMetrics.totalExpenses;
    var totalSalaries = budgetMetrics.totalSalaries;
    var totalOutOfPocket = budgetMetrics.totalOutOfPocket;
    var netCash = budgetMetrics.netCash;
    var outgoingPartialRows = budgetMetrics.outgoingPartialRows;

    var html = '<h2 class="page-title">تقرير الميزانية</h2>';
    html += '<div class="export-actions"><button class="print-btn" onclick="window.print()">\uD83D\uDDA8 طباعة</button><button class="excel-btn" onclick="exportTableCSV()">\uD83D\uDCE5 Excel</button></div>';
    var monthsHtml = '<div class="date-filter-wrap"><select class="filter-select" data-filter="budgetMonth">';
    getArabicMonths().forEach(function (m) {
        monthsHtml += '<option value="' + m.value + '"' + (m.value === selectedMonth ? ' selected' : '') + '>' + m.label + '</option>';
    });
    monthsHtml += '</select></div>';
    var yearsHtml = '<div class="date-filter-wrap"><select class="filter-select" data-filter="budgetYear">';
    getAvailableYears().forEach(function (y) {
        yearsHtml += '<option value="' + y + '"' + (y === selectedYear ? ' selected' : '') + '>' + y + '</option>';
    });
    yearsHtml += '</select></div>';
    html += '<div class="filter-container"><div class="filter-actions" style="justify-content:flex-end;gap:.8rem">' + monthsHtml + yearsHtml + '<button class="search-btn" onclick="handleFilter()">بحث</button></div></div>';
    html += '<div class="table-container"><div class="table-wrap"><table><thead><tr><th>العنوان</th><th>المبلغ</th></tr></thead><tbody>';
    html += '<tr class="budget-row-green"><td>الدخل (Income) = الدفعات الدائنة [داخل المعادلة]</td><td>' + totalIncomePayments.toFixed(2) + '</td></tr>';
    html += '<tr class="budget-row-red"><td>المصاريف الخارجة [داخل المعادلة]</td><td>' + totalExpenses.toFixed(2) + '</td></tr>';
    html += '<tr><td>المدفوعات المدينة [داخل المعادلة]</td><td>' + totalOutgoingPayments.toFixed(2) + '</td></tr>';
    html += '<tr class="budget-row-magenta"><td>الخارج (Outcome) = المصاريف + المدفوعات المدينة</td><td>' + totalOutOfPocket.toFixed(2) + '</td></tr>';
    html += '<tr class="budget-row-magenta"><td>المعادلة: صافي النقد = Income - Outcome</td><td>' + totalIncomePayments.toFixed(2) + ' - ' + totalOutOfPocket.toFixed(2) + ' = ' + netCash.toFixed(2) + '</td></tr>';
    html += '<tr><td>إجمالي المدفوعات المدينة (للعرض)</td><td>' + totalOutgoingPayments.toFixed(2) + '</td></tr>';
    html += '<tr><td>المدفوعات المدينة المغطاة داخل المصاريف (غير مستخدمة الآن)</td><td>' + totalOutgoingCovered.toFixed(2) + '</td></tr>';
    html += '<tr><td>رواتب الموظفين</td><td>' + totalSalaries.toFixed(2) + '</td></tr>';
    html += '<tr><td>دفعات غير مصنفة (معلومة فقط - غير محسوبة)</td><td>' + totalUncategorizedPayments.toFixed(2) + '</td></tr>';
    html += '<tr><td>صافي النقد النهائي</td><td>' + netCash.toFixed(2) + '</td></tr></tbody></table></div></div>';

    html += '<div class="table-container" style="margin-top:1rem"><div class="table-title">الدفعات الدائنة الداخلة (المحسوبة)</div><div class="table-wrap"><table><thead><tr><th>التاريخ</th><th>الاسم</th><th>المصدر</th><th>الوصف</th><th>المبلغ</th></tr></thead><tbody>';
    if (!incomePaymentRows.length) {
        html += '<tr><td colspan="5" style="text-align:center;padding:1rem">لا توجد دفعات دائنة ضمن الفترة المحددة</td></tr>';
    } else {
        incomePaymentRows.forEach(function (p) {
            html += '<tr><td>' + esc(getBudgetPaymentDate(p)) + '</td><td>' + esc(p.name || '') + '</td><td>' + esc(p.source || '') + '</td><td>' + esc(p.desc || '') + '</td><td>' + Number(p.amount || 0).toFixed(2) + '</td></tr>';
        });
    }
    html += '</tbody></table></div></div>';

    html += '<div class="table-container" style="margin-top:1rem"><div class="table-title">الدفعات المدينة الخارجة (تفصيل + حالتها في المعادلة)</div><div class="table-wrap"><table><thead><tr><th>التاريخ</th><th>الاسم</th><th>المصدر</th><th>الوصف</th><th>الحالة في المعادلة</th><th>المبلغ</th></tr></thead><tbody>';
    if (!outgoingPaymentRows.length) {
        html += '<tr><td colspan="6" style="text-align:center;padding:1rem">لا توجد دفعات مدينة ضمن الفترة المحددة</td></tr>';
    } else {
        outgoingPaymentRows.forEach(function (p) {
            var statusLabel = 'مضافة بالكامل إلى Outcome';
            html += '<tr><td>' + esc(getBudgetPaymentDate(p)) + '</td><td>' + esc(p.name || '') + '</td><td>' + esc(p.source || '') + '</td><td>' + esc(p.desc || '') + '</td><td>' + esc(statusLabel) + '</td><td>' + Number(p.amount || 0).toFixed(2) + '</td></tr>';
        });
    }
    html += '</tbody></table></div></div>';

    html += '<div class="table-container" style="margin-top:1rem"><div class="table-title">المصاريف الخارجة (المحسوبة)</div><div class="table-wrap"><table><thead><tr><th>التاريخ</th><th>اسم المصروف</th><th>التصنيف</th><th>الحالة</th><th>المبلغ</th></tr></thead><tbody>';
    if (!expenseRows.length) {
        html += '<tr><td colspan="5" style="text-align:center;padding:1rem">لا توجد مصاريف ضمن الفترة المحددة</td></tr>';
    } else {
        expenseRows.forEach(function (e) {
            var expDate = String(getBudgetExpenseDate(e) || '').slice(0, 19);
            var expName = esc(e.name || '');
            var expCategory = esc(e.category || e.expense_type || e.type || '—');
            var expStatus = esc(e.payment_status || e.status || (e.paid_at ? 'مدفوع' : 'غير مدفوع'));
            var expAmount = Number(e.amount || 0).toFixed(2);
            html += '<tr><td>' + esc(expDate) + '</td><td>' + expName + '</td><td>' + expCategory + '</td><td>' + expStatus + '</td><td>' + expAmount + '</td></tr>';
        });
    }
    html += '</tbody></table></div></div>';

    if (uncategorizedPaymentRows.length) {
        html += '<div class="table-container" style="margin-top:1rem"><div class="table-title">دفعات غير مصنفة (غير محسوبة في الميزانية)</div><div class="table-wrap"><table><thead><tr><th>التاريخ</th><th>الاسم</th><th>المصدر</th><th>الوصف</th><th>نوع الحركة</th><th>المبلغ</th></tr></thead><tbody>';
        uncategorizedPaymentRows.forEach(function (p) {
            html += '<tr><td>' + esc(getBudgetPaymentDate(p)) + '</td><td>' + esc(p.name || '') + '</td><td>' + esc(p.source || '') + '</td><td>' + esc(p.desc || '') + '</td><td>' + esc(p.moveType || '—') + '</td><td>' + Number(p.amount || 0).toFixed(2) + '</td></tr>';
        });
        html += '</tbody></table></div></div>';
    }
    return html;
}

function getSubscriberLatestPeriodText(subscriberRow) {
    var subscriberId = String(subscriberRow && (subscriberRow.id || subscriberRow.subId || '') || '').trim();
    var subscriberName = normalizeText(subscriberRow && subscriberRow.name || '');

    var latest = normalizeRows(DATA.subscriptions).filter(function (sub) {
        var subId = String(sub.subscriber_id || sub.subId || '').trim();
        var subName = normalizeText(sub.subscriber_name || sub.name || '');
        if (subscriberId && subId && subscriberId === subId) return true;
        if (!subscriberId && subscriberName && subName && subscriberName === subName) return true;
        return false;
    }).sort(function (a, b) {
        var aTo = String(a.to_date || a.to || a.subscription_to || '').slice(0, 10);
        var bTo = String(b.to_date || b.to || b.subscription_to || '').slice(0, 10);
        return bTo.localeCompare(aTo);
    })[0] || null;

    if (latest) {
        var fromDate = String(latest.from_date || latest.from || latest.subscription_from || '').slice(0, 10);
        var toDate = String(latest.to_date || latest.to || latest.subscription_to || '').slice(0, 10);
        if (fromDate || toDate) return (fromDate || '—') + ' - ' + (toDate || '—');
    }

    var fallbackFrom = String(subscriberRow && (subscriberRow.subscription_from || subscriberRow.from || '') || '').slice(0, 10);
    var fallbackTo = String(subscriberRow && (subscriberRow.subscription_to || subscriberRow.to || '') || '').slice(0, 10);
    if (fallbackFrom || fallbackTo) return (fallbackFrom || '—') + ' - ' + (fallbackTo || '—');

    return String(subscriberRow && (subscriberRow.subscription_to || subscriberRow.date || '—') || '—');
}

function renderReportSubscribers() {
    var pageFilters = getPageFilters();
    var html = '<h2 class="page-title">الفعالين</h2><div class="filter-container">';
    html += filterBar([{ type: 'select', placeholder: 'إختر الجنس', optKey: 'gender' }, { type: 'select', placeholder: 'إختر المشترك', optKey: 'subscriber' }, { type: 'text', placeholder: 'إبحث عن ...' }, { type: 'select', placeholder: 'هل عليه دين؟', optKey: 'hasDebt' }]);
    html += filterBar([{ type: 'date', placeholder: 'تاريخ الميلاد' }, { type: 'select', placeholder: 'هل حضر اليوم؟', optKey: 'todayAttend' }, { type: 'select', placeholder: 'العضوية', optKey: 'membership' }]);
    html += '<div class="filter-actions"><button class="search-btn" onclick="handleFilter()">بحث</button></div></div>';
    html += '<div style="margin-bottom:0.8rem;text-align:left"><button class="export-btn" onclick="exportTableCSV()">⬇ تنزيل Excel (كل المشتركين)</button></div>';
    html += '<div class="table-container"><div class="table-wrap"><table><thead><tr><th>إسم المشترك</th><th>رقم الهاتف</th><th>العنوان</th><th>تاريخ الميلاد</th><th>عدد الاشتراكات</th><th>الدين</th><th>تاريخ اخر إشترك</th><th>العضوية</th><th>العمليات</th></tr></thead><tbody>';
    var rows = applySubscribersFilters(DATA.subscribers.filter(function (s) { return s.status === 'فعال'; }), pageFilters).slice().sort(function (a, b) {
        var bTime = getSubscriberActivitySortTime(b);
        var aTime = getSubscriberActivitySortTime(a);
        if (bTime !== aTime) return bTime - aTime;
        return String(b.id || '').localeCompare(String(a.id || ''));
    });
    rows.slice(0, 50).forEach(function (r, i) { var cls = i % 2 === 1 ? ' class="row-tinted"' : ''; var latestPeriod = getSubscriberLatestPeriodText(r); html += '<tr' + cls + '><td>' + esc(r.name) + '</td><td>' + esc(r.phone) + '</td><td>' + esc(r.addr) + '</td><td>' + esc(r.birthDate || '—') + '</td><td>' + Number(r.subs || 0) + '</td><td>' + Number(r.debt || getSubscriberDebt(r.name)).toFixed(2) + '</td><td>' + esc(latestPeriod) + '</td><td>' + esc(r.membership || 'اشتراك') + '</td><td>—</td></tr>' });
    html += '</tbody></table></div>' + pagination(1, rows.length, 10) + '</div>';
    return html;
}

function renderReportInactiveSubscribers() {
    var pageFilters = getPageFilters();
    var html = '<h2 class="page-title">المشتركين الغير فعالين</h2><div class="filter-container">';
    html += filterBar([{ type: 'select', placeholder: 'إختر الجنس', optKey: 'gender' }, { type: 'select', placeholder: 'إختر المشترك', optKey: 'subscriber' }, { type: 'text', placeholder: 'إبحث عن ...' }, { type: 'select', placeholder: 'هل عليه دين؟', optKey: 'hasDebt' }]);
    html += filterBar([{ type: 'date', placeholder: 'تاريخ الميلاد' }, { type: 'select', placeholder: 'العضوية', optKey: 'membership' }]);
    html += '<div class="filter-actions"><button class="search-btn" onclick="handleFilter()">بحث</button></div></div>';
    html += '<div style="margin-bottom:0.8rem;text-align:left"><button class="export-btn" onclick="exportTableCSV()">⬇ تنزيل Excel (كل المشتركين)</button></div>';
    html += '<div class="table-container"><div class="table-wrap"><table><thead><tr><th>إسم المشترك</th><th>رقم الهاتف</th><th>العنوان</th><th>تاريخ الميلاد</th><th>عدد الاشتراكات</th><th>الدين</th><th>تاريخ اخر إشترك</th><th>العضوية</th><th>العمليات</th></tr></thead><tbody>';
    var rows = applySubscribersFilters(DATA.subscribers.filter(function (s) { return s.status !== 'فعال'; }), pageFilters).slice().sort(function (a, b) {
        var bTime = getSubscriberActivitySortTime(b);
        var aTime = getSubscriberActivitySortTime(a);
        if (bTime !== aTime) return bTime - aTime;
        return String(b.id || '').localeCompare(String(a.id || ''));
    });
    rows.slice(0, 10).forEach(function (r, i) {
        var cls = i % 2 === 1 ? ' class="row-tinted"' : '';
        var latestPeriod = getSubscriberLatestPeriodText(r);
        html += '<tr' + cls + '><td>' + esc(r.name || '') + '</td><td>' + esc(r.phone || '') + '</td><td>' + esc(r.addr || 'مز') + '</td><td>' + esc(r.birthDate || '—') + '</td><td>' + Number(r.subs || 0) + '</td><td>' + Number(r.debt || getSubscriberDebt(r.name)).toFixed(2) + '</td><td>' + esc(latestPeriod) + '</td><td>' + esc(r.membership || 'اشتراك') + '</td><td>—</td></tr>';
    });
    html += '</tbody></table></div>' + pagination(1, rows.length || 1, 10) + '</div>';
    return html;
}

function renderReportSubscriptions() {
    var pageFilters = getPageFilters();
    var dateRangeFilter = String(pageFilters.dateRange || '').trim();
    var dateRange = getDateRangeBounds(pageFilters, ['dateRange', 'date']);
    var html = '<h2 class="page-title">تقرير الاشتراكات</h2><div class="filter-container">';
    html += filterBar([{ type: 'select', placeholder: 'إختر الجنس', optKey: 'gender' }, { type: 'select', placeholder: 'إختر المشترك', optKey: 'subscriber' }, { type: 'select', placeholder: 'هل عليه دين؟', optKey: 'hasDebt' }, { type: 'select', placeholder: 'إختر الموظف', optKey: 'employee' }]);
    html += '<div class="filter-grid filter-grid-3">';
    html += '<select class="filter-select" data-filter="subStatus"><option value="الكل">حالة الاشتراك</option><option value="فعال"' + (normalizeText(pageFilters.subStatus || '') === normalizeText('فعال') ? ' selected' : '') + '>فعال</option><option value="منتهي"' + (normalizeText(pageFilters.subStatus || '') === normalizeText('منتهي') ? ' selected' : '') + '>منتهي</option><option value="مجمد"' + (normalizeText(pageFilters.subStatus || '') === normalizeText('مجمد') ? ' selected' : '') + '>مجمد</option></select>';
    html += renderDateRangeFilterControls('dateRange', 'dateRangePreset', dateRangeFilter || '04/30/2026 - 04/01/2026', pageFilters.dateRangePreset || 'custom');
    html += '<input type="text" class="filter-input" data-filter="search" placeholder="إبحث عن ..." value="' + esc(pageFilters.search || '') + '" />';
    html += '</div>';
    html += '<div class="filter-actions"><button class="search-btn" onclick="handleFilter()">بحث</button></div></div>';

    var subscriberMap = {};
    normalizeRows(DATA.subscribers).forEach(function (s) {
        subscriberMap[String(s.id)] = s;
    });

    var rows = normalizeRows(DATA.subscriptions).map(function (sub) {
        var sid = String(sub.subscriber_id || sub.subId || '');
        var person = subscriberMap[sid] || {};
        var fee = Number(sub.fee || 0);
        var paid = Number(sub.paid || 0);
        var totalVisits = Number(sub.total_visits != null ? sub.total_visits : 0);
        if (isNaN(totalVisits) || totalVisits < 0) totalVisits = 0;
        var remainingVisits = Number(sub.remaining_visits != null ? sub.remaining_visits : totalVisits);
        if (isNaN(remainingVisits) || remainingVisits < 0) remainingVisits = 0;
        if (remainingVisits > totalVisits && totalVisits > 0) remainingVisits = totalVisits;
        var usedVisits = Number(sub.used_visits != null ? sub.used_visits : Math.max(totalVisits - remainingVisits, 0));
        if (isNaN(usedVisits) || usedVisits < 0) usedVisits = 0;
        return {
            id: sub.id,
            name: sub.subscriber_name || person.name || '',
            phone: person.phone || '',
            addr: person.addr || '',
            subs: getSubscriberSubscriptionCount(sid || person.id),
            debt: Math.max(fee - paid, 0),
            fee: fee,
            paid: paid,
            used_visits: usedVisits,
            remaining_visits: remainingVisits,
            subscription_from: String(sub.from_date || sub.from || '').slice(0, 10),
            subscription_to: String(sub.to_date || sub.to || '').slice(0, 10),
            membership: sub.membership_name || '',
            by: sub.by || person.by || '',
            status: sub.status || person.status || '',
            gender: person.gender || ''
        };
    }).filter(function (r) {
        if (pageFilters.gender && pageFilters.gender !== 'الكل' && normalizeText(r.gender || '') !== normalizeText(pageFilters.gender)) return false;
        if (pageFilters.subscriber && pageFilters.subscriber !== 'الكل' && normalizeText(r.name || '') !== normalizeText(pageFilters.subscriber)) return false;
        if (pageFilters.subStatus && pageFilters.subStatus !== 'الكل' && normalizeText(r.status || '') !== normalizeText(pageFilters.subStatus)) return false;
        if (pageFilters.employee && pageFilters.employee !== 'الكل' && normalizeText(r.by || '') !== normalizeText(pageFilters.employee)) return false;
        if (pageFilters.hasDebt && pageFilters.hasDebt !== 'الكل') {
            var hasDebt = Number(r.debt || 0) > 0;
            if ((pageFilters.hasDebt === 'نعم' && !hasDebt) || (pageFilters.hasDebt === 'لا' && hasDebt)) return false;
        }
        if (pageFilters.search) {
            var hay = normalizeText((r.name || '') + ' ' + (r.phone || '') + ' ' + (r.addr || '') + ' ' + (r.membership || '') + ' ' + (r.status || ''));
            if (hay.indexOf(normalizeText(pageFilters.search)) === -1) return false;
        }
        if (dateRange) {
            var fromDate = parseDateSafe(r.subscription_from);
            var toDate = parseDateSafe(r.subscription_to);
            var fromTime = fromDate ? fromDate.getTime() : 0;
            var toTime = toDate ? toDate.getTime() : fromTime;
            if (toTime < dateRange.from.getTime() || fromTime > dateRange.to.getTime()) return false;
        }
        return true;
    }).sort(function (a, b) {
        return newestFirstComparator(a, b, ['subscription_to', 'subscription_from']);
    });

    var totalFee = 0;
    var totalPaid = 0;
    var totalRemaining = 0;
    rows.forEach(function (r) {
        var fee = Number(r.fee || 0);
        var paid = Number(r.paid || 0);
        var remaining = Math.max(fee - paid, 0);
        totalFee += fee;
        totalPaid += paid;
        totalRemaining += remaining;
    });
    html += '<div class="summary-row"><span class="summary-blue">سعر الإشتراكات : ' + totalFee.toFixed(2) + '</span> | <span class="summary-green">المبلغ المدفوع : ' + totalPaid.toFixed(2) + '</span> | <span class="summary-red">المبلغ المتبقي : ' + totalRemaining.toFixed(2) + '</span></div>';
    html += '<div class="table-container"><div class="table-wrap"><table><thead><tr><th>#</th><th>إسم المشترك</th><th>رقم الهاتف</th><th>العنوان</th><th>عدد الزيارات</th><th>الزيارات المتبقية</th><th>عدد الإشتراكات</th><th>الدين</th><th>تاريخ الإشتراك</th><th>العضوية</th><th>العمليات</th></tr></thead><tbody>';
    rows.slice(0, 100).forEach(function (r, i) {
        var cls = i % 2 === 1 ? ' class="row-tinted"' : '';
        html += '<tr' + cls + '><td>' + esc(r.id || '') + '</td><td>' + esc(r.name || '') + '</td><td>' + esc(r.phone || '') + '</td><td>' + esc(r.addr || '') + '</td><td>' + Number(r.used_visits || 0) + '</td><td>' + Number(r.remaining_visits || 0) + '</td><td>' + Number(r.subs || 0) + '</td><td>' + Number(r.debt || getSubscriberDebt(r.name)).toFixed(2) + '</td><td>' + esc((r.subscription_from || '') + ' - ' + (r.subscription_to || '')) + '</td><td>' + esc(r.membership || 'اشتراك') + '</td><td>' + actionBtns(['delete'], 'data-type="subscription" data-id="' + esc(r.id || '') + '"') + '</td></tr>';
    });
    html += '</tbody></table></div>' + pagination(1, rows.length, 10) + '</div>';
    return html;
}

function renderReportFrozenSubscriptions() {
    var pageFilters = getPageFilters();
    var dateRange = getDateRangeBounds(pageFilters, ['dateRange', 'date']);
    var today = new Date();
    today.setHours(0, 0, 0, 0);

    var subscriberMap = {};
    normalizeRows(DATA.subscribers).forEach(function (s) {
        subscriberMap[String(s.id)] = s;
    });

    var html = '<h2 class="page-title">تقرير الإشتراكات المجمدة</h2><div class="filter-container">';
    html += filterBar([{ type: 'select', placeholder: 'إختر الجنس', optKey: 'gender' }, { type: 'select', placeholder: 'إختر المشترك', optKey: 'subscriber' }, { type: 'select', placeholder: 'حالة التجميد', optKey: 'subStatus' }, { type: 'date', placeholder: 'التاريخ' }]);
    html += filterBar([{ type: 'text', placeholder: 'إبحث عن ...' }]);
    html += '<div class="filter-actions"><button class="search-btn" onclick="handleFilter()">بحث</button></div></div>';
    html += '<div class="table-container"><div class="table-wrap"><table><thead><tr><th>إسم المشترك</th><th>سعر الإشتراك</th><th>المبلغ المدفوع</th><th>تاريخ الإشتراك</th><th>التاريخ</th><th>الأيام المتبقية</th><th>الأيام المجمدة</th><th>سبب التجميد</th><th>العمليات</th></tr></thead><tbody>';

    var rows = normalizeRows(DATA.subscriptions).map(function (sub) {
        var sid = String(sub.subscriber_id || sub.subId || '');
        var person = subscriberMap[sid] || {};
        var fromDateTxt = String(sub.from_date || sub.from || '').slice(0, 10);
        var toDateTxt = String(sub.to_date || sub.to || '').slice(0, 10);
        var frozenDateTxt = String(sub.frozen_at || sub.updated_at || sub.created_at || '').slice(0, 10);
        var frozenDate = parseDateSafe(sub.frozen_at || sub.updated_at || sub.created_at || '');
        var toDate = parseDateSafe(toDateTxt);
        var isFrozenManual = sub.is_frozen_manual === true || sub.is_frozen_manual === 'true' || Number(sub.is_frozen_manual || 0) === 1;
        var isFrozenByStatus = normalizeText(sub.status || '') === normalizeText('مجمد') || normalizeText(person.status || '') === normalizeText('مجمد');
        var remainingDays = 0;
        if (toDate) {
            toDate.setHours(0, 0, 0, 0);
            remainingDays = Math.max(0, Math.round((toDate.getTime() - today.getTime()) / (24 * 60 * 60 * 1000)));
        }
        var frozenDays = 0;
        if (frozenDate) {
            frozenDate.setHours(0, 0, 0, 0);
            frozenDays = Math.max(0, Math.round((today.getTime() - frozenDate.getTime()) / (24 * 60 * 60 * 1000)));
        }
        return {
            id: sub.id,
            subscriberId: sid,
            name: sub.subscriber_name || person.name || '',
            gender: person.gender || '',
            fee: Number(sub.fee || 0),
            paid: Number(sub.paid || 0),
            from: fromDateTxt,
            to: toDateTxt,
            freezeDate: frozenDateTxt || '—',
            remainingDays: remainingDays,
            frozenDays: frozenDays,
            reason: String(sub.freeze_reason || (isFrozenManual ? 'تجميد يدوي' : (isFrozenByStatus ? 'حالة مجمد' : '—'))),
            isFrozen: isFrozenManual || isFrozenByStatus
        };
    }).filter(function (r) {
        if (!r.isFrozen) return false;
        if (pageFilters.gender && pageFilters.gender !== 'الكل' && normalizeText(r.gender || '') !== normalizeText(pageFilters.gender)) return false;
        if (pageFilters.subscriber && pageFilters.subscriber !== 'الكل' && normalizeText(r.name || '') !== normalizeText(pageFilters.subscriber)) return false;
        if (pageFilters.subStatus && pageFilters.subStatus !== 'الكل' && normalizeText(pageFilters.subStatus) !== normalizeText('مجمد')) return false;
        if (pageFilters.search) {
            var hay = normalizeText((r.name || '') + ' ' + (r.reason || '') + ' ' + (r.from || '') + ' ' + (r.to || ''));
            if (hay.indexOf(normalizeText(pageFilters.search)) === -1) return false;
        }
        if (dateRange) {
            var dateObj = parseDateSafe(r.freezeDate);
            if (!dateObj) return false;
            var t = dateObj.getTime();
            if (t < dateRange.from.getTime() || t > dateRange.to.getTime()) return false;
        }
        return true;
    });

    rows.sort(function (a, b) {
        return String(b.freezeDate || '').localeCompare(String(a.freezeDate || ''));
    });

    if (!rows.length) {
        html += '<tr><td colspan="9" style="padding:2rem;color:#999;text-align:center">لا توجد بيانات</td></tr>';
    } else {
        rows.forEach(function (r, i) {
            var cls = i % 2 === 1 ? ' class="row-tinted"' : '';
            html += '<tr' + cls + '><td>' + esc(r.name || '') + '</td><td>' + Number(r.fee || 0).toFixed(2) + '</td><td>' + Number(r.paid || 0).toFixed(2) + '</td><td>' + esc((r.from || '') + ' - ' + (r.to || '')) + '</td><td>' + esc(r.freezeDate || '—') + '</td><td>' + Number(r.remainingDays || 0) + '</td><td>' + Number(r.frozenDays || 0) + '</td><td>' + esc(r.reason || '—') + '</td><td>' + actionBtns(['info'], 'data-type="subscription" data-id="' + esc(r.id || '') + '"') + '</td></tr>';
        });
    }
    html += '</tbody></table></div>' + pagination(1, rows.length, 10) + '</div>';
    return html;
}

function renderReportMemberships() {
    var pageFilters = getPageFilters();
    var html = '<h2 class="page-title">تقرير العضويات</h2><div class="filter-container">';
    html += filterBar([{ type: 'select', placeholder: 'إختر الجنس', optKey: 'gender' }, { type: 'select', placeholder: 'إختر المشترك', optKey: 'subscriber' }, { type: 'select', placeholder: 'إختر العضوية', optKey: 'membership' }, { type: 'select', placeholder: 'حالة الإشتراك', optKey: 'subStatus' }]);
    html += filterBar([{ type: 'date', placeholder: 'التاريخ' }, { type: 'select', placeholder: 'سعر الاشتراك = سعر العضوية؟', optKey: 'priceSame' }]);
    html += '<div class="filter-actions"><button class="search-btn" onclick="handleFilter()">بحث</button></div></div>';

    var subscriberMap = {};
    normalizeRows(DATA.subscribers).forEach(function (s) { subscriberMap[String(s.id)] = s; });

    var rows = normalizeRows(DATA.subscriptions).map(function (sub) {
        var sid = String(sub.subscriber_id || sub.subId || '');
        var person = subscriberMap[sid] || {};
        var fee = Number(sub.fee || 0);
        var paid = Number(sub.paid || 0);
        var membershipType = normalizeRows(DATA.membershipTypes).find(function (m) {
            return String(m.id) === String(sub.membership_id || '') || normalizeText(m.name) === normalizeText(sub.membership_name || '');
        }) || null;
        var membershipBasePrice = Number(membershipType ? membershipType.price : fee || 0);
        return {
            id: sub.id,
            subscriberId: sid,
            name: sub.subscriber_name || person.name || '',
            phone: person.phone || '',
            addr: person.addr || '',
            gender: person.gender || '',
            status: person.status || '',
            membership: sub.membership_name || person.membership || '',
            membership_price: membershipBasePrice,
            subscription_fee: fee,
            paid: paid,
            remaining: Math.max(fee - paid, 0),
            debt: Math.max(fee - paid, 0),
            subscription_from: sub.from_date || sub.from || '',
            subscription_to: sub.to_date || sub.to || ''
        };
    });

    rows = applySubscribersFilters(rows, pageFilters);
    rows.sort(function (a, b) {
        return newestFirstComparator(a, b, ['subscription_to', 'subscription_from']);
    });

    var membershipTotal = 0;
    var paidTotal = 0;
    var remainingTotal = 0;
    rows.forEach(function (r) {
        membershipTotal += Number(r.subscription_fee || 0);
        paidTotal += Number(r.paid || 0);
        remainingTotal += Number(r.remaining || 0);
    });

    html += '<div class="summary-row"><span class="summary-green">سعر العضوية : ' + membershipTotal.toFixed(2) + '</span> | <span class="summary-blue">سعر الاشتراك : ' + membershipTotal.toFixed(2) + '</span> | <span class="summary-green">المبلغ المدفوع : ' + paidTotal.toFixed(2) + '</span> | <span class="summary-red">المبلغ المتبقي : ' + remainingTotal.toFixed(2) + '</span></div>';
    html += '<div class="table-container"><div class="table-wrap"><table><thead><tr><th>إسم المشترك</th><th>إسم العضوية</th><th>سعر العضوية</th><th>سعر الإشتراك</th><th>المبلغ المدفوع</th><th>تاريخ الإشتراك</th></tr></thead><tbody>';
    rows.forEach(function (r, i) {
        var cls = i % 2 === 1 ? ' class="row-tinted"' : '';
        var membershipPrice = Number(r.membership_price || r.subscription_fee || 0);
        html += '<tr' + cls + '><td>' + esc(r.name || '') + '</td><td>' + esc(r.membership || '') + '</td><td>' + membershipPrice.toFixed(2) + '</td><td>' + Number(r.subscription_fee || 0).toFixed(2) + '</td><td>' + Number(r.paid || 0).toFixed(2) + '</td><td>' + esc((r.subscription_from || '') + ' - ' + (r.subscription_to || '')) + '</td></tr>';
    });
    html += '</tbody></table></div>' + pagination(1, rows.length, 10) + '</div>';
    return html;
}

function renderEmployeesOverview() {
    var rolesCount = getRoleEntries().length;
    var employeesCount = DATA.employees.length;
    var totalSalaries = DATA.employees.reduce(function (sum, e) {
        return sum + Number(e.salary || 0);
    }, 0);
    var permissionsCount = DATA.definitions.length;

    var html = '<h2 class="page-title">نظرة عامة</h2>';
    html += '<div class="stats-grid" style="grid-template-columns:repeat(3,1fr)">';
    html += '<div class="stat-card stat-permissions" style="cursor:pointer" onclick="navigate(\'definitions\')"><div class="stat-info"><div class="stat-value">' + permissionsCount + '</div><div class="stat-label">الصلاحيات</div></div><div class="stat-icon">🔒</div></div>';
    html += '<div class="stat-card stat-roles" style="cursor:pointer" onclick="navigate(\'roles\')"><div class="stat-info"><div class="stat-value">' + rolesCount + '</div><div class="stat-label">الأدوار</div></div><div class="stat-icon">🪪</div></div>';
    html += '<div class="stat-card stat-employees-list" style="cursor:pointer" onclick="navigate(\'employees\')"><div class="stat-info"><div class="stat-value">' + employeesCount + '</div><div class="stat-label">الموظفين</div></div><div class="stat-icon">👥</div></div>';
    html += '</div>';
    html += '<div class="stats-grid" style="grid-template-columns:repeat(3,1fr)">';
    html += '<div></div><div></div><div class="stat-card stat-salaries" style="cursor:pointer" onclick="navigate(\'report-salaries\')"><div class="stat-info"><div class="stat-value">' + totalSalaries.toFixed(2) + '</div><div class="stat-label">الرواتب</div></div><div class="stat-icon">💵</div></div>';
    html += '</div>';
    html += '<div class="year-select-wrapper"><select class="year-select" id="employeesOverviewYear"><option>2026</option></select></div>';
    html += '<div class="charts-grid"><div class="chart-card"><h3>تقرير دخل/موظفين لكل شهر</h3><div class="chart-wrapper"><canvas id="employeesOverviewChart"></canvas></div></div></div>';
    return html;
}

function renderEmployees() {
    var pageFilters = getPageFilters();
    var html = '<h2 class="page-title">الموظفين</h2><div class="filter-container">';
    html += filterBar([{ type: 'select', placeholder: 'إختر الجنس', optKey: 'gender' }, { type: 'select', placeholder: 'إختر نوع الدوام', optKey: 'shiftType' }, { type: 'select', placeholder: 'إختر الدور', optKey: 'role' }, { type: 'text', placeholder: 'إبحث عن' }]);
    html += '<div class="filter-actions"><button class="search-btn" onclick="handleFilter()">بحث</button></div></div>';
    html += '<div style="margin-bottom:0.8rem;text-align:left"><button class="add-new-btn" onclick="openAddEmployeeModal()">إضافة موظف جديد</button></div>';
    html += '<div class="table-container"><div class="table-wrap"><table><thead><tr><th>رقم الموظف</th><th>الاسم</th><th>رقم الهاتف</th><th>البريد الإلكتروني</th><th>أضيف بتاريخ</th><th>آخر دخول</th><th>العمليات</th></tr></thead><tbody>';
    var rows = DATA.employees.filter(function (r) {
        if (pageFilters.employee && pageFilters.employee !== 'الكل' && normalizeText(r.name) !== normalizeText(pageFilters.employee)) return false;
        if (pageFilters.search && normalizeText((r.name || '') + ' ' + (r.email || '') + ' ' + (r.phone || '')).indexOf(normalizeText(pageFilters.search)) === -1) return false;
        return true;
    }).sort(function (a, b) {
        return newestFirstComparator(a, b, ['addDate', 'lastLogin', 'created_at', 'updated_at']);
    });
    rows.forEach(function (r, i) { var cls = i % 2 === 1 ? ' class="row-tinted"' : ''; html += '<tr' + cls + ' data-type="employee" data-id="' + r.id + '"><td>' + r.id + '</td><td>' + esc(r.name) + '</td><td>' + esc(r.phone) + '</td><td>' + esc(r.email) + '</td><td>' + r.addDate + '</td><td>' + esc(r.lastLogin) + '</td><td>' + actionBtns(['pay', 'password', 'delete', 'info', 'edit'], 'data-type="employee" data-id="' + r.id + '"') + '</td></tr>' });
    html += '</tbody></table></div>' + pagination(1, rows.length, 10) + '</div>';
    var salaryPaymentRows = DATA.payments.filter(function (p) {
        return normalizeText(p.source || '') === normalizeText('راتب موظف') || normalizeText(p.payment_type || '') === normalizeText('راتب');
    }).sort(function (a, b) {
        return String(b.date || '').localeCompare(String(a.date || ''));
    }).slice(0, 50);
    html += renderPaymentsHistorySection('سجل دفعات رواتب الموظفين', salaryPaymentRows);
    return html;
}

function renderRoles() {
    var html = '<h2 class="page-title">الأدوار</h2><div class="simple-search"><input type="text" placeholder="بحث عن ..." /><button class="search-btn" onclick="handleFilter()">بحث</button></div>';
    html += '<div style="margin-bottom:0.8rem;text-align:left"><button class="add-new-btn" onclick="openAddRoleModal()">إضافة دور جديد</button></div>';
    html += '<div class="table-container"><div class="table-wrap"><table><thead><tr><th>الإسم</th><th>الوصف</th><th>العمليات</th></tr></thead><tbody>';
    var roles = getRoleEntries().slice().sort(function (a, b) {
        return newestFirstComparator(a, b, ['addDate', 'created_at', 'updated_at']);
    });
    if (!roles.length) {
        html += '<tr><td colspan="3" style="padding:1.5rem;color:#999">لا توجد بيانات أدوار مخزنة</td></tr>';
    } else {
        roles.forEach(function (r, i) {
            var cls = i % 2 === 1 ? ' class="row-tinted"' : '';
            html += '<tr' + cls + ' data-type="role"><td>' + esc(r.name || '') + '</td><td>' + esc(r.description || '') + '</td><td>' + actionBtns(['info', 'edit'], 'data-type="role"') + '</td></tr>';
        });
    }
    html += '</tbody></table></div></div>';
    return html;
}

function renderUserManagement() {
    var html = '<h2 class="page-title">إدارة المستخدمين</h2>';

    if (!isCurrentUserSuperuser()) {
        html += '<div class="table-container"><div style="padding:1.6rem;color:#ef4444;font-weight:700;text-align:center">هذه الصفحة متاحة للمشرف العام فقط.</div></div>';
        return html;
    }

    html += '<div style="margin-bottom:0.8rem;text-align:left"><button class="add-new-btn" onclick="openAddUserModal()">إضافة مستخدم جديد</button></div>';
    html += '<div class="table-container"><div class="table-wrap"><table><thead><tr><th>الاسم</th><th>البريد الإلكتروني</th><th>الدور</th><th>الحالة</th><th>تاريخ الإنشاء</th><th>آخر دخول</th><th>العمليات</th></tr></thead><tbody>';

    if (!DATA.users.length) {
        html += '<tr><td colspan="7" style="padding:1.5rem;color:#999">لا توجد حسابات مستخدمين بعد</td></tr>';
    }

    var usersRows = DATA.users.slice().sort(function (a, b) {
        return newestFirstComparator(a, b, ['createdAt', 'lastLogin', 'updated_at']);
    });

    usersRows.forEach(function (u, i) {
        var cls = i % 2 === 1 ? ' class="row-tinted"' : '';
        var uid = esc(u.id);
        var statusLabel = String(u.status || 'active') === 'frozen' ? 'مجمد' : 'فعال';
        var roleLabel = String(u.role || 'staff') === 'superuser' ? 'مشرف عام' : (String(u.role || 'staff') === 'manager' ? 'مدير' : 'موظف');
        var actionSet = String(u.role || '').toLowerCase() === 'superuser' ? ['info'] : ['delete', 'info'];

        html += '<tr' + cls + ' data-type="user" data-id="' + uid + '"><td>' + esc(u.name || '') + '</td><td>' + esc(u.email || '') + '</td><td>' + roleLabel + '</td><td>' + statusLabel + '</td><td>' + esc(u.createdAt || '') + '</td><td>' + esc(u.lastLogin || '—') + '</td><td>' + actionBtns(actionSet, 'data-type="user" data-id="' + uid + '"') + '</td></tr>';
    });

    html += '</tbody></table></div></div>';
    return html;
}

function renderDefinitions() {
    var html = '<h2 class="page-title">التعريفات</h2><div class="simple-search"><input type="text" placeholder="إبحث عن ..." /><button class="search-btn" onclick="handleFilter()">بحث</button></div>';
    html += '<div class="table-container"><div class="table-wrap"><table><thead><tr><th>الكود</th><th>الاسم</th><th>أضيف بتاريخ</th><th>العمليات</th></tr></thead><tbody>';
    var definitionRows = DATA.definitions.slice().sort(function (a, b) {
        return newestFirstComparator(a, b, ['addDate', 'created_at', 'updated_at']);
    });
    definitionRows.forEach(function (r, i) { var cls = i % 2 === 1 ? ' class="row-tinted"' : ''; html += '<tr' + cls + ' data-type="definition"><td>' + esc(r.code) + '</td><td>' + esc(r.name) + '</td><td>' + r.addDate + '</td><td>' + actionBtns(['info'], 'data-type="definition"') + '</td></tr>' });
    html += '</tbody></table></div>' + pagination(1, definitionRows.length, 10) + '</div>';
    return html;
}


// ============= THEME MANAGEMENT =============
var THEMES = {
    blush_rose: {
        light: {
            '--accent-primary': '#DB2777',
            '--accent-secondary': '#9061F9',
            '--accent-soft': '#FCE7F3',
            '--accent-glow': 'rgba(219, 39, 119, 0.08)',
            '--bg-main': '#FFF8F9',
            '--bg-surface': '#FFFFFF',
            '--bg-sidebar': '#FFF0F3',
            '--text-primary': '#4C2834',
            '--text-muted': '#9C858C',
            '--border-color': '#FFE4E6'
        },
        dark: {
            '--accent-primary': '#DB2777',
            '--accent-secondary': '#9061F9',
            '--accent-soft': '#4C2834',
            '--accent-glow': 'rgba(219, 39, 119, 0.12)',
            '--bg-main': '#251219',
            '--bg-surface': '#331A24',
            '--bg-sidebar': '#200D14',
            '--text-primary': '#FCE7F3',
            '--text-muted': '#BFA5B0',
            '--border-color': '#492835'
        }
    },
    lavender_mist: {
        light: {
            '--accent-primary': '#7C3AED',
            '--accent-secondary': '#C026D3',
            '--accent-soft': '#F3E8FF',
            '--accent-glow': 'rgba(124, 58, 237, 0.08)',
            '--bg-main': '#FAF5FF',
            '--bg-surface': '#FFFFFF',
            '--bg-sidebar': '#F5F3FF',
            '--text-primary': '#2D1F3D',
            '--text-muted': '#8B7A9E',
            '--border-color': '#E9D5FF'
        },
        dark: {
            '--accent-primary': '#A78BFA',
            '--accent-secondary': '#D946EF',
            '--accent-soft': '#2D1F3D',
            '--accent-glow': 'rgba(167, 139, 250, 0.12)',
            '--bg-main': '#120B1E',
            '--bg-surface': '#1C122B',
            '--bg-sidebar': '#0F0A1A',
            '--text-primary': '#F3E8FF',
            '--text-muted': '#A89DB8',
            '--border-color': '#2D1F3D'
        }
    },
    fresh_mint: {
        light: {
            '--accent-primary': '#059669',
            '--accent-secondary': '#06B6D4',
            '--accent-soft': '#D1FAE5',
            '--accent-glow': 'rgba(5, 150, 105, 0.08)',
            '--bg-main': '#F0FDF4',
            '--bg-surface': '#FFFFFF',
            '--bg-sidebar': '#E6FDF0',
            '--text-primary': '#0F2D24',
            '--text-muted': '#7CA095',
            '--border-color': '#D1FAE5'
        },
        dark: {
            '--accent-primary': '#34D399',
            '--accent-secondary': '#22D3EE',
            '--accent-soft': '#0F2D24',
            '--accent-glow': 'rgba(52, 211, 153, 0.12)',
            '--bg-main': '#081C15',
            '--bg-surface': '#122A21',
            '--bg-sidebar': '#051510',
            '--text-primary': '#ECFDF5',
            '--text-muted': '#7CA095',
            '--border-color': '#1B3E32'
        }
    },
    sky_breeze: {
        light: {
            '--accent-primary': '#2563EB',
            '--accent-secondary': '#3B82F6',
            '--accent-soft': '#DBEAFE',
            '--accent-glow': 'rgba(37, 99, 235, 0.08)',
            '--bg-main': '#EFF6FF',
            '--bg-surface': '#FFFFFF',
            '--bg-sidebar': '#E0F2FE',
            '--text-primary': '#1E293B',
            '--text-muted': '#64748B',
            '--border-color': '#E2E8F0'
        },
        dark: {
            '--accent-primary': '#60A5FA',
            '--accent-secondary': '#93C5FD',
            '--accent-soft': '#1E293B',
            '--accent-glow': 'rgba(96, 165, 250, 0.12)',
            '--bg-main': '#0F172A',
            '--bg-surface': '#1E293B',
            '--bg-sidebar': '#0B0F19',
            '--text-primary': '#F8FAFC',
            '--text-muted': '#94A3B8',
            '--border-color': '#334155'
        }
    },
    peach_sorbet: {
        light: {
            '--accent-primary': '#EA580C',
            '--accent-secondary': '#F43F5E',
            '--accent-soft': '#FFEDD5',
            '--accent-glow': 'rgba(234, 88, 12, 0.08)',
            '--bg-main': '#FFF8F6',
            '--bg-surface': '#FFFFFF',
            '--bg-sidebar': '#FFF1EC',
            '--text-primary': '#4A2015',
            '--text-muted': '#9C8078',
            '--border-color': '#FFEDD5'
        },
        dark: {
            '--accent-primary': '#FB923C',
            '--accent-secondary': '#FB7185',
            '--accent-soft': '#4A2015',
            '--accent-glow': 'rgba(251, 146, 60, 0.12)',
            '--bg-main': '#2A120B',
            '--bg-surface': '#3A1E14',
            '--bg-sidebar': '#200D08',
            '--text-primary': '#FFEDD5',
            '--text-muted': '#BFA59D',
            '--border-color': '#4E2A1F'
        }
    },
    strawberry_cream: {
        light: {
            '--accent-primary': '#E11D48',
            '--accent-secondary': '#DB2777',
            '--accent-soft': '#FFE4E6',
            '--accent-glow': 'rgba(225, 29, 72, 0.08)',
            '--bg-main': '#FFF5F6',
            '--bg-surface': '#FFFFFF',
            '--bg-sidebar': '#FFEAEB',
            '--text-primary': '#4C101E',
            '--text-muted': '#9C7E85',
            '--border-color': '#FFE4E6'
        },
        dark: {
            '--accent-primary': '#FB7185',
            '--accent-secondary': '#F472B6',
            '--accent-soft': '#4C101E',
            '--accent-glow': 'rgba(251, 113, 133, 0.12)',
            '--bg-main': '#280811',
            '--bg-surface': '#38141F',
            '--bg-sidebar': '#20040A',
            '--text-primary': '#FFE4E6',
            '--text-muted': '#C4A5AC',
            '--border-color': '#4E1B29'
        }
    },
    cocoa_orchid: {
        light: {
            '--accent-primary': '#854D0E',
            '--accent-secondary': '#C026D3',
            '--accent-soft': '#FEF9C3',
            '--accent-glow': 'rgba(133, 77, 14, 0.08)',
            '--bg-main': '#FCFAF2',
            '--bg-surface': '#FFFFFF',
            '--bg-sidebar': '#F9F6EA',
            '--text-primary': '#37250E',
            '--text-muted': '#8E7E6E',
            '--border-color': '#FEF08A'
        },
        dark: {
            '--accent-primary': '#FACC15',
            '--accent-secondary': '#D946EF',
            '--accent-soft': '#37250E',
            '--accent-glow': 'rgba(250, 204, 21, 0.12)',
            '--bg-main': '#201405',
            '--bg-surface': '#2E1E0F',
            '--bg-sidebar': '#170D03',
            '--text-primary': '#FEF08A',
            '--text-muted': '#BCAFA1',
            '--border-color': '#422F1E'
        }
    },
    matcha_latte: {
        light: {
            '--accent-primary': '#65A30D',
            '--accent-secondary': '#16A34A',
            '--accent-soft': '#ECFCCB',
            '--accent-glow': 'rgba(101, 163, 13, 0.08)',
            '--bg-main': '#F7FDF0',
            '--bg-surface': '#FFFFFF',
            '--bg-sidebar': '#EEF9E4',
            '--text-primary': '#22350C',
            '--text-muted': '#7E906E',
            '--border-color': '#D9F99D'
        },
        dark: {
            '--accent-primary': '#A3E635',
            '--accent-secondary': '#4ADE80',
            '--accent-soft': '#22350C',
            '--accent-glow': 'rgba(163, 230, 53, 0.12)',
            '--bg-main': '#121E06',
            '--bg-surface': '#1E2F10',
            '--bg-sidebar': '#0E1603',
            '--text-primary': '#ECFCCB',
            '--text-muted': '#9AA58E',
            '--border-color': '#2F481B'
        }
    },
    golden_coral: {
        light: {
            '--accent-primary': '#EA580C',
            '--accent-secondary': '#F59E0B',
            '--accent-soft': '#FFEDD5',
            '--accent-glow': 'rgba(234, 88, 12, 0.08)',
            '--bg-main': '#FFFBF7',
            '--bg-surface': '#FFFFFF',
            '--bg-sidebar': '#FFF5E9',
            '--text-primary': '#451E0E',
            '--text-muted': '#967A6D',
            '--border-color': '#FED7AA'
        },
        dark: {
            '--accent-primary': '#F97316',
            '--accent-secondary': '#F59E0B',
            '--accent-soft': '#451E0E',
            '--accent-glow': 'rgba(249, 115, 22, 0.12)',
            '--bg-main': '#240F05',
            '--bg-surface': '#331C0E',
            '--bg-sidebar': '#190902',
            '--text-primary': '#FFE7D9',
            '--text-muted': '#BFA497',
            '--border-color': '#4C2915'
        }
    },
    velvet_night: {
        light: {
            '--accent-primary': '#9333EA',
            '--accent-secondary': '#DB2777',
            '--accent-soft': '#F3E8FF',
            '--accent-glow': 'rgba(147, 51, 234, 0.08)',
            '--bg-main': '#FAF7FD',
            '--bg-surface': '#FFFFFF',
            '--bg-sidebar': '#F5EDFC',
            '--text-primary': '#3B1A5C',
            '--text-muted': '#8F7CA0',
            '--border-color': '#E9D5FF'
        },
        dark: {
            '--accent-primary': '#C084FC',
            '--accent-secondary': '#F472B6',
            '--accent-soft': '#3B1A5C',
            '--accent-glow': 'rgba(192, 132, 252, 0.12)',
            '--bg-main': '#170D22',
            '--bg-surface': '#251735',
            '--bg-sidebar': '#11081A',
            '--text-primary': '#F3E8FF',
            '--text-muted': '#B5A5C7',
            '--border-color': '#3D2456'
        }
    }
};

function applyTheme(themeName) {
    var baseTheme = THEMES[themeName] || THEMES['blush_rose'];
    var isDark = document.documentElement.classList.contains('dark-mode');
    var vars = isDark ? baseTheme.dark : baseTheme.light;
    for (var key in vars) {
        document.documentElement.style.setProperty(key, vars[key]);
    }
}

function changeTheme(themeName) {
    if (!state.settings) state.settings = {};
    state.settings.activeTheme = themeName;
    applyTheme(themeName);
    API.updateSetting('activeTheme', themeName).then(function () {
        showToast('تم تطبيق وحفظ المظهر الجديد', 'success');
    }).catch(handleApiError);
}

// ============= SETTINGS PAGE =============
function renderSettings() {
    var settings = state.settings || {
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
        activeTheme: 'blush_rose'
    };
    var html = '<h2 class="page-title">الإعدادات</h2>';

    // Appearance
    html += '<div class="settings-section"><div class="settings-section-title">🎨 المظهر</div>';
    html += '<div class="settings-row"><div><div class="settings-row-label">الوضع الليلي</div><div class="settings-row-desc">تبديل بين الوضع الفاتح والداكن</div></div><div class="settings-row-value"><label class="toggle-switch"><input type="checkbox" id="set_nightMode" ' + (settings.nightMode ? 'checked' : '') + ' onchange="toggleNightMode(this.checked)" /><span class="toggle-slider"></span></label></div></div>';
    html += '<div class="settings-row"><div><div class="settings-row-label">سمة الألوان</div><div class="settings-row-desc">اختر السمة التي تفضلها للوحة التحكم</div></div><div class="settings-row-value"><select class="settings-select" id="set_theme" onchange="changeTheme(this.value)"><option value="blush_rose" ' + (settings.activeTheme === 'blush_rose' ? 'selected' : '') + '>بلش روز (الافتراضي)</option><option value="lavender_mist" ' + (settings.activeTheme === 'lavender_mist' ? 'selected' : '') + '>الخزامى الملكي</option><option value="fresh_mint" ' + (settings.activeTheme === 'fresh_mint' ? 'selected' : '') + '>نعناع منعش</option><option value="sky_breeze" ' + (settings.activeTheme === 'sky_breeze' ? 'selected' : '') + '>نسيم السماء</option><option value="peach_sorbet" ' + (settings.activeTheme === 'peach_sorbet' ? 'selected' : '') + '>خوخ دافئ</option><option value="strawberry_cream" ' + (settings.activeTheme === 'strawberry_cream' ? 'selected' : '') + '>كريم الفراولة</option><option value="cocoa_orchid" ' + (settings.activeTheme === 'cocoa_orchid' ? 'selected' : '') + '>شوكولاتة هادئة</option><option value="matcha_latte" ' + (settings.activeTheme === 'matcha_latte' ? 'selected' : '') + '>شاي الماتشا</option><option value="golden_coral" ' + (settings.activeTheme === 'golden_coral' ? 'selected' : '') + '>مرجان ذهبي</option><option value="velvet_night" ' + (settings.activeTheme === 'velvet_night' ? 'selected' : '') + '>مخمل داكن</option></select></div></div>';
    html += '<div class="settings-row"><div><div class="settings-row-label">اللغة</div><div class="settings-row-desc">لغة واجهة المستخدم</div></div><div class="settings-row-value"><select class="settings-select" id="set_language" onchange="state.settings.language=this.value;debounceSettingSave(\'language\',this.value)"><option value="ar" ' + (settings.language === 'ar' ? 'selected' : '') + '>العربية</option><option value="en" ' + (settings.language === 'en' ? 'selected' : '') + '>English</option></select></div></div>';
    html += '</div>';

    // Gym Info
    html += '<div class="settings-section"><div class="settings-section-title">🏢 معلومات النادي</div>';
    html += '<div class="settings-row"><div><div class="settings-row-label">اسم النادي</div></div><div class="settings-row-value"><input class="settings-input" id="set_gymName" value="' + esc(settings.gymName) + '" oninput="state.settings.gymName=this.value;debounceSettingSave(\'gymName\',this.value)" /></div></div>';
    html += '<div class="settings-row"><div><div class="settings-row-label">رقم الهاتف</div></div><div class="settings-row-value"><input class="settings-input" id="set_gymPhone" value="' + esc(settings.gymPhone) + '" oninput="state.settings.gymPhone=this.value;debounceSettingSave(\'gymPhone\',this.value)" /></div></div>';
    html += '<div class="settings-row"><div><div class="settings-row-label">العنوان</div></div><div class="settings-row-value"><input class="settings-input" id="set_gymAddress" value="' + esc(settings.gymAddress) + '" oninput="state.settings.gymAddress=this.value;debounceSettingSave(\'gymAddress\',this.value)" /></div></div>';
    html += '</div>';

    // System
    html += '<div class="settings-section"><div class="settings-section-title">⚙ إعدادات النظام</div>';
    html += '<div class="settings-row"><div><div class="settings-row-label">قالب رسالة واتساب</div><div class="settings-row-desc">الرسالة التلقائية عند إرسال تنبيه انتهاء الاشتراك ({name} سيعوض باسم المشترك)</div></div><div class="settings-row-value"><textarea class="settings-input" style="min-height:80px;padding:0.5rem" id="set_whatsappTemplate" oninput="state.settings.whatsappTemplate=this.value;debounceSettingSave(\'whatsappTemplate\',this.value)">' + esc(settings.whatsappTemplate || 'عزيزي {name}، نود تذكيرك بأن اشتراكك في النادي قد انتهى أو قارب على الانتهاء. يرجى مراجعة الإدارة للتجديد.') + '</textarea></div></div>';
    html += '<div class="settings-row"><div><div class="settings-row-label">إرسال SMS</div><div class="settings-row-desc">إرسال رسائل نصية للمشتركين</div></div><div class="settings-row-value"><label class="toggle-switch"><input type="checkbox" id="set_sms" ' + (settings.smsEnabled ? 'checked' : '') + ' onchange="state.settings.smsEnabled=this.checked;debounceSettingSave(\'smsEnabled\',this.checked)" /><span class="toggle-slider"></span></label></div></div>';
    if (typeof window !== 'undefined' && window.AndroidNative && typeof window.AndroidNative.getAppVersion === 'function') {
        html += '<div class="settings-row"><div><div class="settings-row-label">تطبيق الأندرويد</div><div class="settings-row-desc">نسخة تطبيق الأندرويد المثبتة حالياً</div></div><div class="settings-row-value"><span style="font-size:0.85rem;color:var(--success-green);font-weight:700">الإصدار v' + esc(window.AndroidNative.getAppVersion()) + '</span></div></div>';
    } else {
        html += '<div class="settings-row"><div><div class="settings-row-label">تطبيق الأندرويد</div><div class="settings-row-desc">تحميل نسخة الأندرويد من لوحة التحكم</div></div><div class="settings-row-value"><a href="StepFitness.apk" class="btn-save" style="text-decoration:none;display:inline-block;text-align:center" download>📥 تحميل APK</a></div></div>';
    }
    html += '<div class="settings-row"><div><div class="settings-row-label">تسجيل الخروج التلقائي</div><div class="settings-row-desc">مدة عدم النشاط قبل تسجيل الخروج (بالدقائق)</div></div><div class="settings-row-value"><input type="number" class="settings-input" style="width:80px" id="set_autoLogout" value="' + esc(settings.autoLogout) + '" min="5" max="120" onchange="state.settings.autoLogout=this.value;API.updateSetting(\'autoLogout\',this.value).then(function(){showToast(\'تم الحفظ\',\'success\')}).catch(handleApiError)" /></div></div>';
    html += '</div>';

    // Account
    html += '<div class="settings-section"><div class="settings-section-title">👤 الحساب</div>';
    html += '<div class="settings-row"><div><div class="settings-row-label">تغيير كلمة المرور</div><div class="settings-row-desc">تحديث كلمة مرور حسابك</div></div><div class="settings-row-value"><button class="btn-save" onclick="openChangePasswordModal()">تغيير كلمة المرور</button></div></div>';
    html += '<div class="settings-row"><div><div class="settings-row-label">معلومات الجلسة</div><div class="settings-row-desc">آخر دخول: ' + new Date().toLocaleDateString('ar-EG') + ' ' + new Date().toLocaleTimeString('ar-EG') + '</div></div><div class="settings-row-value"><span style="font-size:0.8rem;color:var(--success-green);font-weight:700">● متصل</span></div></div>';
    html += '</div>';

    // Logout
    html += '<div class="settings-section" style="text-align:center;padding:1.5rem"><button class="logout-btn" style="margin:0 auto" onclick="handleLogout()">⏻ تسجيل الخروج</button></div>';
    return html;
}

function getCurrentProfileEmployee() {
    if (!state.currentUser) return null;
    var currentEmail = normalizeText(state.currentUser.email || '');
    if (!currentEmail) return null;
    return (DATA.employees || []).find(function (e) {
        return normalizeText(e.email || '') === currentEmail;
    }) || null;
}

function renderProfile() {
    var settings = state.settings || {};
    var currentUser = state.currentUser || {};
    var employee = getCurrentProfileEmployee();

    var firstName = String(settings.profileFirstName || '').trim();
    var lastName = String(settings.profileLastName || '').trim();
    if (!firstName && currentUser.name) {
        var parts = String(currentUser.name || '').trim().split(/\s+/);
        firstName = parts[0] || '';
        lastName = parts.slice(1).join(' ');
    }

    var phone = String(settings.profilePhone || employee && employee.phone || '').trim();
    var nationalId = String(settings.profileNationalId || employee && employee.national_id || '').trim();
    var avatar = String(settings.profileAvatar || '').trim();
    var email = String(currentUser.email || '').trim();

    var html = '<div class="profile-page">';
    html += '<h2 class="page-title">الملف الشخصي</h2>';
    html += '<div class="profile-card">';
    html += '<div class="profile-row"><label class="profile-label">اسم المستخدم</label><input class="form-control" value="' + esc(email || '—') + '" disabled /></div>';
    html += '<div class="profile-avatar-wrap">';
    html += '<img id="profileAvatarPreview" class="profile-avatar" src="' + esc(avatar || '/profile.png') + '" onerror="this.src=\'/profile.png\'" alt="الصورة الشخصية" />';
    html += '<label class="profile-label">الصورة الشخصية</label>';
    html += '<input type="file" class="form-control" id="profileAvatarInput" accept="image/*" onchange="handleProfileAvatarChange(event)" />';
    html += '</div>';
    html += '<div class="profile-row"><label class="profile-label">الإسم الأول <span style="color:#ef4444">*</span></label><input class="form-control" id="profileFirstName" value="' + esc(firstName) + '" /></div>';
    html += '<div class="profile-row"><label class="profile-label">إسم العائلة <span style="color:#ef4444">*</span></label><input class="form-control" id="profileLastName" value="' + esc(lastName) + '" /></div>';
    html += '<div class="profile-row"><label class="profile-label">رقم الهاتف <span style="color:#ef4444">*</span></label><input class="form-control" id="profilePhone" value="' + esc(phone) + '" /></div>';
    html += '<div class="profile-row"><label class="profile-label">رقم الهوية</label><input class="form-control" id="profileNationalId" value="' + esc(nationalId) + '" /></div>';
    html += '<div class="profile-actions"><button class="btn-save" id="profileSaveBtn" onclick="saveProfilePage()">حفظ</button></div>';
    html += '</div></div>';
    return html;
}

function handleProfileAvatarChange(event) {
    var input = event && event.target;
    if (!input || !input.files || !input.files[0]) return;
    var file = input.files[0];
    if (!String(file.type || '').toLowerCase().startsWith('image/')) {
        showToast('يرجى اختيار صورة فقط', 'error');
        input.value = '';
        return;
    }
    var reader = new FileReader();
    reader.onload = function (ev) {
        var dataUrl = String(ev && ev.target && ev.target.result || '');
        if (!dataUrl) return;
        state.settings.profileAvatar = dataUrl;
        var preview = document.getElementById('profileAvatarPreview');
        if (preview) preview.src = dataUrl;
    };
    reader.readAsDataURL(file);
}

function saveProfilePage() {
    var firstName = String(document.getElementById('profileFirstName') && document.getElementById('profileFirstName').value || '').trim();
    var lastName = String(document.getElementById('profileLastName') && document.getElementById('profileLastName').value || '').trim();
    var phone = String(document.getElementById('profilePhone') && document.getElementById('profilePhone').value || '').trim();
    var nationalId = String(document.getElementById('profileNationalId') && document.getElementById('profileNationalId').value || '').trim();
    var avatar = String(state.settings && state.settings.profileAvatar || '').trim();

    if (!firstName) {
        showToast('يرجى إدخال الإسم الأول', 'error');
        return;
    }
    if (!lastName) {
        showToast('يرجى إدخال إسم العائلة', 'error');
        return;
    }
    if (!phone) {
        showToast('يرجى إدخال رقم الهاتف', 'error');
        return;
    }

    var fullName = (firstName + ' ' + lastName).trim();
    if (state.currentUser) {
        state.currentUser.name = fullName;
        setStoredSessionUser(state.currentUser);
        updateCurrentUserLabel();
    }

    state.settings.profileFirstName = firstName;
    state.settings.profileLastName = lastName;
    state.settings.profilePhone = phone;
    state.settings.profileNationalId = nationalId;
    state.settings.profileAvatar = avatar;

    runApiAction(function () {
        var tasks = [
            API.updateSetting('profileFirstName', firstName),
            API.updateSetting('profileLastName', lastName),
            API.updateSetting('profilePhone', phone),
            API.updateSetting('profileNationalId', nationalId),
            API.updateSetting('profileAvatar', avatar)
        ];

        var employee = getCurrentProfileEmployee();
        if (employee && employee.id != null) {
            tasks.push(API.updateEmployee(employee.id, { name: fullName, phone: phone }));
        }

        return Promise.all(tasks);
    }, function () {
        showToast('تم حفظ الملف الشخصي', 'success');
        navigate('profile');
    });
}

function renderReportAccounting() {
    return '<h2 class="page-title">تقارير المحاسبة</h2><p style="color:#999;padding:2rem;text-align:center">إختر أحد التقارير من القائمة الجانبية</p>';
}

var SESSION_USER_KEY = 'theeb_current_user_v1';

function authRootEl() {
    return document.getElementById('authRoot');
}

function layoutEl() {
    return document.getElementById('layout');
}

function setStoredSessionUser(user) {
    if (!user) {
        localStorage.removeItem(SESSION_USER_KEY);
        sessionStorage.removeItem(SESSION_USER_KEY);
        return;
    }
    if (sessionStorage.getItem(SESSION_USER_KEY)) {
        sessionStorage.setItem(SESSION_USER_KEY, JSON.stringify(user));
    } else {
        localStorage.setItem(SESSION_USER_KEY, JSON.stringify(user));
    }
}

function getStoredSessionUser() {
    try {
        var raw = localStorage.getItem(SESSION_USER_KEY) || sessionStorage.getItem(SESSION_USER_KEY);
        if (!raw) return null;
        var user = JSON.parse(raw);
        return user && user.email ? user : null;
    } catch (e) {
        return null;
    }
}

function setCurrentUser(user) {
    state.currentUser = user || null;
    setStoredSessionUser(state.currentUser);
    updateCurrentUserLabel();
    updateSuperuserTabVisibility();
}

function updateCurrentUserLabel() {
    var el = document.getElementById('currentUserLabel');
    if (!el) return;
    if (!state.currentUser) {
        el.textContent = '—';
        return;
    }
    var name = String(state.currentUser.name || state.currentUser.email || '—').trim();
    el.textContent = name;
    
    // Also update notification system here if needed
    updateExpiryNotificationBadge();
}

function updateExpiryNotificationBadge() {
    var expiredOrNear = DATA.subscribers.filter(function(s) {
        return String(s.status || '') !== 'فعال' || isSubscriptionCloseToRenew(s);
    });
    
    var trigger = document.getElementById('expiryNotifications');
    var countEl = document.getElementById('expiryCount');
    
    if (trigger && countEl) {
        if (expiredOrNear.length > 0) {
            trigger.style.display = 'inline-block';
            countEl.textContent = expiredOrNear.length;
        } else {
            trigger.style.display = 'none';
        }
    }
}

function showExpiryNotificationModal() {
    var expiredOrNear = DATA.subscribers.filter(function(s) {
        return String(s.status || '') !== 'فعال' || isSubscriptionCloseToRenew(s);
    });
    
    var body = '<div class="notification-list" style="max-height:400px;overflow-y:auto">';
    if (expiredOrNear.length === 0) {
        body += '<p style="text-align:center;color:#999;padding:1rem">لا توجد اشتراكات منتهية حالياً</p>';
    } else {
        expiredOrNear.forEach(function(s) {
            var statusLabel = String(s.status || '') !== 'فعال' ? '<span style="color:#ef4444">(منتهي)</span>' : '<span style="color:#f59e0b">(قارب على الانتهاء)</span>';
            body += '<div style="padding:0.8rem;border-bottom:1px solid #eee;display:flex;justify-content:space-between;align-items:center">';
            body += '<div><strong>' + esc(s.name) + '</strong> ' + statusLabel + '<div style="font-size:0.8rem;color:#666">' + esc(s.phone || 'بدون هاتف') + '</div></div>';
            body += '<div style="display:flex;gap:0.5rem">';
            body += '<button class="action-btn-sm btn-info" onclick="closeModal();showSubscriberInfo(\'' + esc(s.id) + '\')">ℹ</button>';
            if (s.phone) {
                body += '<button class="action-btn-sm btn-whatsapp" onclick="handleActionClick({dataset:{action:\'whatsapp\',type:\'subscriber\',id:\'' + esc(s.id) + '\'}})">💬</button>';
            }
            body += '<button class="action-btn-sm btn-info" onclick="closeModal();openRenewModal({subId:\'' + esc(s.id) + '\'})">🔄</button>';
            body += '</div></div>';
        });
    }
    body += '</div>';
    
    openModal('تنبيهات انتهاء الاشتراك', body, '<button class="btn-cancel" onclick="closeModal()">إغلاق</button>');
}

function getAddedByLabel(record) {
    return getRecordCreatorMeta(record).label;
}

function updateSuperuserTabVisibility() {
    var tab = document.getElementById('navUserManagement');
    if (!tab) return;

    var show = isCurrentUserSuperuser();
    tab.style.display = show ? 'flex' : 'none';

    if (!show && state.currentPage === 'user-management') {
        navigate('home');
    }
}

function syncCurrentUserRoleFromEmployeeRecord() {
    if (!state.currentUser || isCurrentUserSuperuser()) return;
    var appUserRole = String(state.currentUser.role || '').toLowerCase();
    if (appUserRole && appUserRole !== 'staff') return;
    var currentEmail = normalizeText(state.currentUser.email || '');
    if (!currentEmail) return;
    var employee = (DATA.employees || []).find(function (e) {
        return normalizeText(e.email || '') === currentEmail;
    });
    if (!employee) return;
    var roleName = String(employee.role || '').trim();
    if (!roleName) return;
    state.currentUser.role = roleName;
    setStoredSessionUser(state.currentUser);
}

function showLoginScreen() {
    window.location.replace('/login.html');
}

function showAppAfterLogin() {
    var bootLoader = document.getElementById('bootLoader');
    if (bootLoader) {
        bootLoader.style.display = 'none';
    }
    var layout = layoutEl();
    if (layout) {
        layout.style.display = 'flex';
    }

    var root = authRootEl();
    if (root) {
        root.style.display = 'none';
        root.innerHTML = '';
    }

    Promise.all([
        API.getSettings().then(function (settings) {
            state.settings = Object.assign({}, state.settings, settings || {});
            applyNightModeOnLoad();
        }).catch(function () {
            applyNightModeOnLoad();
        }),
        API.syncAllData().then(function (res) {
            if (!res || !res.success) {
                throw new Error((res && res.error) ? res.error : 'تعذر مزامنة البيانات من Supabase');
            }
        }),
        API.getUsers().catch(function () {
            DATA.users = [];
            return [];
        })
    ]).then(function () {
        syncCurrentUserRoleFromEmployeeRecord();
        return processEmployeeSalaries(true).catch(function () {
            return { added: 0 };
        }).then(function () {
            var page = getInitialPage();
            if (typeof history !== 'undefined' && history.replaceState && !isFileProtocol) {
                try {
                    var urlPath = page === 'home' ? APP_BASE_PATH : APP_BASE_PATH + page;
                    history.replaceState({ page: page }, '', urlPath);
                } catch (historyErr) {
                    console.error(historyErr);
                }
            }
            navigate(page, true);
        });
    }).catch(function (e) {
        handleApiError(e);
        var page = getInitialPage();
        if (typeof history !== 'undefined' && history.replaceState && !isFileProtocol) {
            try {
                var urlPath = page === 'home' ? APP_BASE_PATH : APP_BASE_PATH + page;
                history.replaceState({ page: page }, '', urlPath);
            } catch (historyErr) {
                console.error(historyErr);
            }
        }
        navigate(page, true);
    });
}

function initAuthFlow() {
    return API.ensureSuperuser().then(function () {
        var saved = getStoredSessionUser();
        if (saved && saved.email) {
            return API.validateSessionUser(saved).then(function (validUser) {
                if (validUser) {
                    setCurrentUser(validUser);
                    showAppAfterLogin();
                    return;
                }

                setCurrentUser(null);
                showLoginScreen();
            }).catch(function () {
                setCurrentUser(null);
                showLoginScreen();
            });
        }

        setCurrentUser(null);
        showLoginScreen();
    }).catch(function (err) {
        setCurrentUser(null);
        showLoginScreen();
        handleApiError(err);
    });
}

// ============= NIGHT MODE =============
function toggleNightMode(on) {
    document.documentElement.classList.toggle('dark-mode', on);
    state.settings.nightMode = !!on;
    API.updateSetting('nightMode', on).catch(handleApiError);
    
    var currentTheme = (state.settings && state.settings.activeTheme) ? state.settings.activeTheme : 'blush_rose';
    applyTheme(currentTheme);
    
    showToast(on ? 'تم تفعيل الوضع الليلي' : 'تم إيقاف الوضع الليلي', 'success');
}

function applyNightModeOnLoad() {
    if (state.settings && state.settings.nightMode) {
        document.documentElement.classList.add('dark-mode');
    } else {
        document.documentElement.classList.remove('dark-mode');
    }
    var currentTheme = (state.settings && state.settings.activeTheme) ? state.settings.activeTheme : 'blush_rose';
    applyTheme(currentTheme);
}

// ============= CHANGE PASSWORD MODAL =============
function openChangePasswordModal() {
    var body = '<div class="form-group"><label>كلمة المرور الحالية</label><input type="password" class="form-control" id="cp_current" /></div>';
    body += '<div class="form-group"><label>كلمة المرور الجديدة</label><input type="password" class="form-control" id="cp_new" /></div>';
    body += '<div class="form-group"><label>تأكيد كلمة المرور</label><input type="password" class="form-control" id="cp_confirm" /></div>';
    var footer = '<button class="btn-save" id="cp_save">حفظ</button><button class="btn-cancel" onclick="closeModal()">إلغاء</button>';
    openModal('تغيير كلمة المرور', body, footer);
    document.getElementById('cp_save').onclick = function () {
        var saveBtn = this;
        var n = document.getElementById('cp_new').value, c = document.getElementById('cp_confirm').value;
        if (!n) { showToast('يرجى إدخال كلمة المرور', 'error'); return; }
        if (n !== c) { showToast('كلمة المرور غير متطابقة', 'error'); return; }
        saveBtn.disabled = true;
        saveBtn.textContent = 'جاري الحفظ...';
        API.updateUserPassword(state.currentUser.id, n).then(function () {
            showToast('تم تغيير كلمة المرور بنجاح', 'success');
            closeModal();
        }).catch(function (err) {
            showToast('فشل تغيير كلمة المرور: ' + (err.message || ''), 'error');
            saveBtn.disabled = false;
            saveBtn.textContent = 'حفظ';
        });
    };
}

// ============= LOGOUT =============
function handleLogout() {
    var body = '<p style="font-size:0.9rem;text-align:center;padding:0.5rem 0">هل أنت متأكد من تسجيل الخروج؟</p>';
    var footer = '<button class="btn-danger" id="logout_yes">نعم، تسجيل الخروج</button><button class="btn-cancel" onclick="closeModal()">إلغاء</button>';
    openModal('تأكيد تسجيل الخروج', body, footer);
    document.getElementById('logout_yes').onclick = function () {
        API.logout().then(function () {
            setCurrentUser(null);
            DATA.users = [];
            showToast('تم تسجيل الخروج', 'success');
            window.location.replace('/login.html');
        }).catch(handleApiError);
        closeModal();
    };
}

// ============= FILTER HANDLER =============
function handleFilter() {
    var filters = {};
    document.querySelectorAll('#pageContent .filter-select').forEach(function (s) {
        if (s.value && s.value !== 'الكل') filters[s.dataset.filter || 'filter'] = s.value;
    });
    document.querySelectorAll('#pageContent .filter-input').forEach(function (inp) {
        if (!inp.value) return;
        var key = inp.dataset.filter || '';
        if (!key) {
            key = String(inp.placeholder || '').indexOf('إبحث') !== -1 ? 'search' : 'search';
        }
        filters[key] = inp.value;
    });

    Object.keys(filters).forEach(function (k) {
        if (!/Preset$/i.test(k)) return;
        var preset = String(filters[k] || '').trim().toLowerCase();
        var rangeKey = k.replace(/Preset$/i, '');
        if (!rangeKey) return;
        if (preset === 'all') {
            delete filters[rangeKey];
            return;
        }
        if (preset && preset !== 'custom') {
            var autoRange = buildDateRangeFromPreset(preset);
            if (autoRange) filters[rangeKey] = autoRange;
        }
    });

    if (state.currentPage === 'report-budget') {
        var m = parseInt(filters.budgetMonth) || (new Date().getMonth() + 1);
        var y = parseInt(filters.budgetYear) || new Date().getFullYear();
        filters.dateRange = buildMonthRangeString(m, y);
        filters._budgetFilterTouched = '1';
    }

    state.currentFilters[state.currentPage] = filters;
    navigate(state.currentPage);
    showToast('تم تطبيق الفلتر', 'success');
}

// ============= SUBSCRIBER INFO =============
function showSubscriberInfo(id) {
    var s = DATA.subscribers.find(function (s) { return String(s.id) === String(id); });
    if (!s) return;
    openInfoModal('تفاصيل المشترك', { 'رقم المشترك': s.id, 'الاسم': s.name, 'الهاتف': s.phone, 'العنوان': s.addr, 'الحالة': s.status, 'تاريخ الإنضمام': s.date, 'عدد الاشتراكات': getSubscriberSubscriptionCount(s.id), 'أضيف بواسطة': getAddedByLabel(s) });
}

// ============= TOPBAR SEARCH =============
function getActiveSubscription(subscriberId) {
    var today = new Date();
    today.setHours(0, 0, 0, 0);
    
    var subs = DATA.subscriptions.filter(function (sub) {
        var sid = String(sub.subscriber_id || sub.subId || '');
        if (sid !== String(subscriberId)) return false;

        var fromDate = parseDateSafe(sub.from_date || sub.from || '');
        var toDate = parseDateSafe(sub.to_date || sub.to || '');
        if (fromDate && toDate) {
            fromDate.setHours(0, 0, 0, 0);
            toDate.setHours(0, 0, 0, 0);
            
            // Grace period: extend end date to 5:00 AM the next day
            var graceEnd = new Date(toDate.getTime());
            graceEnd.setDate(graceEnd.getDate() + 1);
            graceEnd.setHours(5, 0, 0, 0);
            
            var nowTime = new Date().getTime();
            if (nowTime < fromDate.getTime() || nowTime > graceEnd.getTime()) return false;
        }

        var statusText = normalizeText(sub.status || '');
        if (statusText && statusText !== normalizeText('فعال')) return false;
        return true;
    });
    
    subs.sort(function (a, b) {
        return String(b.to_date || b.to || '').localeCompare(String(a.to_date || a.to || ''));
    });
    
    return subs[0] || null;
}

function handleTopbarSearchInput(val) {
    var query = val.trim().toLowerCase();
    var dropdown = document.getElementById('topbar-search-suggestions');
    if (!dropdown) return;
    
    if (query.length < 2) {
        dropdown.style.display = 'none';
        return;
    }
    
    var found = DATA.subscribers.filter(function (s) {
        var name = String(s.name || '').toLowerCase();
        var phone = String(s.phone || '');
        return name.indexOf(query) !== -1 || phone.indexOf(query) !== -1;
    });
    
    if (found.length === 0) {
        dropdown.innerHTML = '<div style="padding: 0.75rem; color: var(--text-muted); text-align: center; font-size: 0.85rem;">لا توجد نتائج مطابقة</div>';
        dropdown.style.display = 'block';
        return;
    }
    
    var html = '';
    found.slice(0, 15).forEach(function (sub) {
        var activeSub = getActiveSubscription(sub.id);
        var details = sub.phone || '';
        if (activeSub && activeSub.membership_name) {
            details += (details ? ' - ' : '') + activeSub.membership_name;
        } else {
            details += (details ? ' - ' : '') + 'بدون اشتراك فعال';
        }
        
        html += '<div class="checkin-suggestion-item" onclick="selectTopbarSearchSubscriber(' + sub.id + ', \'' + esc(sub.name).replace(/'/g, "\\'") + '\')" style="text-align: right; padding: 0.6rem 0.85rem; border-bottom: 1px solid var(--border-color); cursor: pointer;">';
        html += '  <div class="checkin-suggestion-name" style="font-weight: 700; font-size: 0.85rem; color: var(--text-primary);">' + esc(sub.name) + '</div>';
        html += '  <div class="checkin-suggestion-details" style="font-size: 0.75rem; color: var(--text-muted); margin-top: 0.15rem;">' + esc(details) + '</div>';
        html += '</div>';
    });
    
    dropdown.innerHTML = html;
    dropdown.style.display = 'block';
}

function selectTopbarSearchSubscriber(id, name) {
    var dropdown = document.getElementById('topbar-search-suggestions');
    if (dropdown) dropdown.style.display = 'none';
    
    var input = document.querySelector('.topbar-search-input');
    if (input) input.value = name;
    
    showTopbarSearchCheckinModal(id);
}

function showTopbarSearchCheckinModal(subscriberId) {
    var s = DATA.subscribers.find(function (x) { return String(x.id) === String(subscriberId); });
    if (!s) return;
    openTopbarSearchCheckinResultsModal([s]);
}

function openTopbarSearchCheckinResultsModal(subscribers) {
    var title = 'تسجيل الدخول للمشتركين (' + subscribers.length + ')';
    var body = '<div style="max-height:400px;overflow-y:auto;direction:rtl;padding:0.5rem;">';
    
    subscribers.forEach(function (s) {
        var activeSub = getActiveSubscription(s.id);
        var membershipText = '';
        var statusText = '';
        var statusColor = '#ef4444'; // red
        
        if (activeSub) {
            membershipText = activeSub.membership_name || activeSub.membership || '';
            var toDateStr = activeSub.to_date || activeSub.to || '';
            if (toDateStr) {
                membershipText += ' (ينتهي بتاريخ: ' + toDateStr + ')';
            }
            var isVisitBased = activeSub.remaining_visits != null || activeSub.total_visits != null;
            if (isVisitBased) {
                var rem = activeSub.remaining_visits != null ? activeSub.remaining_visits : activeSub.total_visits;
                membershipText += ' - الزيارات المتبقية: ' + rem;
            }
            statusText = 'فعال';
            statusColor = '#22c55e'; // green
        } else {
            membershipText = 'لا يوجد اشتراك فعال';
            statusText = 'غير فعال';
        }
        
        body += '<div style="padding: 1rem; border: 1px solid var(--border-color); border-radius: var(--radius-sm); margin-bottom: 0.75rem; background: var(--bg-main); display: flex; justify-content: space-between; align-items: center; gap: 1rem; flex-wrap: wrap;">';
        body += '  <div style="text-align: right;">';
        body += '    <div style="font-weight: 800; font-size: 1.05rem; color: var(--text-primary);">' + esc(s.name) + '</div>';
        body += '    <div style="font-size: 0.85rem; color: var(--text-muted); margin-top: 0.2rem;"><strong>الهاتف:</strong> ' + esc(s.phone || '—') + '</div>';
        body += '    <div style="font-size: 0.85rem; color: var(--text-muted); margin-top: 0.1rem;"><strong>العضوية:</strong> ' + esc(membershipText) + '</div>';
        body += '  </div>';
        body += '  <div style="display: flex; align-items: center; gap: 0.75rem;">';
        body += '    <span style="background: ' + statusColor + '15; color: ' + statusColor + '; padding: 0.25rem 0.6rem; border-radius: 9999px; font-size: 0.75rem; font-weight: bold;">' + esc(statusText) + '</span>';
        body += '    <button onclick="performTopbarClockIn(' + s.id + ', this)" class="btn-save" style="background: var(--accent-primary); color: white; padding: 0.5rem 1rem; font-size: 0.85rem; margin: 0; border: none; border-radius: 6px; cursor: pointer; font-weight: bold;">تسجيل الدخول ⏱</button>';
        body += '    <button onclick="closeModal(); openRenewModal({ subId: ' + s.id + ' })" class="btn-save" style="background: var(--accent-secondary); color: white; padding: 0.5rem 1rem; font-size: 0.85rem; margin: 0; border: none; border-radius: 6px; cursor: pointer; font-weight: bold;">تجديد الاشتراك 🔄</button>';
        body += '  </div>';
        body += '</div>';
    });
    body += '</div>';
    
    openModal(title, body, '<button class="btn-cancel" onclick="closeModal()">إغلاق</button>');
}

function performTopbarClockIn(subscriberId, btn) {
    var subscriber = DATA.subscribers.find(function (s) { return String(s.id) === String(subscriberId); });
    if (!subscriber) {
        showToast('تعذر العثور على المشترك', 'error');
        return;
    }
    
    var activeSub = getActiveSubscription(subscriberId);
    
    if (btn) {
        btn.disabled = true;
        btn.innerHTML = 'جاري...';
    }
    
    runApiAction(function () {
        var now = new Date();
        var localTime = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
        var dateStr = localTime.toISOString().replace('T', ' ').substring(0, 19);
        
        return API.addCheckin({
            subId: subscriber.id,
            name: subscriber.name,
            membership: activeSub ? (activeSub.membership_name || activeSub.membership || '') : 'بدون اشتراك فعال',
            date: dateStr,
            exit_date: ''
        });
    }, function () {
        showToast('تم تسجيل الدخول بنجاح', 'success');
        
        // Clear search input
        var input = document.querySelector('.topbar-search-input');
        if (input) input.value = '';
        
        closeModal();
        
        // Refresh data and re-open the fast selector so the user can record
        // the next entrance immediately without redoing any steps.
        API.syncAllData().then(function () {
            openTopbarCheckinSelectorModal();
        }, function () {
            openTopbarCheckinSelectorModal();
        });
    }, function (err) {
        if (btn) {
            btn.disabled = false;
            btn.innerHTML = 'تسجيل الدخول ⏱';
        }
    });
}

function openTopbarCheckinSelectorModal() {
    var body = '<div class="form-group"><label style="font-weight:bold;display:block;margin-bottom:0.5rem">ابحث عن المشترك لتسجيل الدخول:</label>';
    body += '<input type="text" class="form-control" id="modal_checkin_search" placeholder="اكتب الاسم أو رقم الهاتف للبحث السريع..." autocomplete="off" style="width:100%;margin-bottom:1rem;padding:0.6rem;border-radius:6px;border:1px solid var(--border-color);" /></div>';
    body += '<div id="modal_checkin_list" style="max-height:300px;overflow-y:auto;display:flex;flex-direction:column;gap:8px;"></div>';
    
    var footer = '<button class="btn-cancel" onclick="closeModal()">إلغاء</button>';
    openModal('تسجيل دخول مشترك', body, footer);
    
    var searchInput = document.getElementById('modal_checkin_search');
    var listContainer = document.getElementById('modal_checkin_list');
    
    function renderList(query) {
        var q = (query || '').trim().toLowerCase();
        var filtered = DATA.subscribers;
        if (q) {
            filtered = DATA.subscribers.filter(function (s) {
                var name = String(s.name || '').toLowerCase();
                var phone = String(s.phone || '');
                return name.indexOf(q) !== -1 || phone.indexOf(q) !== -1;
            });
        }
        
        if (filtered.length === 0) {
            listContainer.innerHTML = '<div style="padding:1rem;text-align:center;color:var(--text-muted);">لا توجد نتائج مطابقة</div>';
            return;
        }
        
        var html = '';
        filtered.forEach(function (s) {
            var activeSub = getActiveSubscription(s.id);
            var statusText = activeSub ? 'اشتراك فعال' : 'بدون اشتراك فعال';
            var statusColor = activeSub ? '#22c55e' : '#ef4444';
            
            html += '<div class="checkin-suggestion-item" onclick="confirmTopbarCheckinOnly(' + s.id + ')" style="text-align:right;padding:0.75rem;border:1px solid var(--border-color);border-radius:8px;background:var(--bg-main);cursor:pointer;display:flex;justify-content:space-between;align-items:center;">';
            html += '  <div>';
            html += '    <div style="font-weight:bold;color:var(--text-primary);">' + esc(s.name) + '</div>';
            html += '    <div style="font-size:0.8rem;color:var(--text-muted);margin-top:2px;">الهاتف: ' + esc(s.phone || '—') + '</div>';
            html += '  </div>';
            html += '  <span style="background:' + statusColor + '15;color:' + statusColor + ';padding:0.25rem 0.6rem;border-radius:9999px;font-size:0.75rem;font-weight:bold;">' + statusText + '</span>';
            html += '</div>';
        });
        listContainer.innerHTML = html;
    }
    
    renderList('');
    
    searchInput.oninput = function () {
        renderList(this.value);
    };
    
    if (searchInput) { try { searchInput.focus(); } catch (e) {} }
}

function confirmTopbarCheckinOnly(subscriberId) {
    var s = DATA.subscribers.find(function (x) { return String(x.id) === String(subscriberId); });
    if (!s) return;
    
    var activeSub = getActiveSubscription(subscriberId);
    var membershipText = '';
    var remainingVisitsText = '';
    
    if (activeSub) {
        membershipText = activeSub.membership_name || activeSub.membership || '';
        var toDateStr = activeSub.to_date || activeSub.to || '';
        if (toDateStr) {
            membershipText += ' (ينتهي بتاريخ: ' + toDateStr + ')';
        }
        
        // Calculate remaining visits
        if (activeSub.remaining_visits != null) {
            remainingVisitsText = 'الزيارات المتبقية: ' + activeSub.remaining_visits;
        } else {
            var memb = getMembershipByAny(activeSub.membership_id, activeSub.membership_name);
            if (memb && (memb.allow_visits === true || memb.allow_visits === 'true' || Number(memb.allow_visits || 0) === 1)) {
                var totalVis = Number(activeSub.total_visits != null ? activeSub.total_visits : (memb.visits_count || memb.allowed_visits || 0));
                var usedVis = Number(activeSub.used_visits != null ? activeSub.used_visits : 0);
                var rem = Math.max(totalVis - usedVis, 0);
                remainingVisitsText = 'الزيارات المتبقية: ' + rem;
            } else {
                remainingVisitsText = 'الزيارات المتبقية: غير محدودة ♾️';
            }
        }
    } else {
        membershipText = 'لا يوجد اشتراك فعال';
        remainingVisitsText = 'الزيارات المتبقية: 0';
    }
    
    var body = '<div style="text-align:center;padding:1rem 0;">';
    body += '  <div style="font-size:1.2rem;font-weight:bold;color:var(--text-primary);margin-bottom:0.5rem;">هل تريد تسجيل الدخول للمشترك؟</div>';
    body += '  <div style="font-size:1.4rem;font-weight:800;color:var(--accent-primary);">' + esc(s.name) + '</div>';
    body += '  <div style="font-size:0.9rem;color:var(--text-muted);margin-top:0.5rem;">العضوية الحالية: ' + esc(membershipText) + '</div>';
    body += '  <div style="font-size:1.1rem;font-weight:bold;color:#22c55e;margin-top:0.5rem;background:#22c55e10;padding:0.4rem 0.8rem;border-radius:6px;display:inline-block;">' + esc(remainingVisitsText) + '</div>';
    body += '</div>';
    
    var footer = '<button class="btn-save" id="btn_modal_do_checkin" style="background:var(--accent-primary);color:white;width:100%;font-weight:bold;padding:0.75rem;margin-bottom:0.5rem;">تسجيل الدخول ⏱</button>';
    footer += '<button class="btn-cancel" onclick="closeModal()" style="width:100%;">إلغاء</button>';
    
    openModal('تأكيد تسجيل الدخول', body, footer);
    
    document.getElementById('btn_modal_do_checkin').onclick = function () {
        performTopbarClockIn(subscriberId, this);
    };
}

function openRenewSubscriberSelectorModal() {
    var body = '<div class="form-group"><label style="font-weight:bold;display:block;margin-bottom:0.5rem">ابحث عن المشترك لتجديد اشتراكه:</label>';
    body += '<input type="text" class="form-control" id="modal_renew_search" placeholder="اكتب الاسم أو رقم الهاتف للبحث السريع..." autocomplete="off" style="width:100%;margin-bottom:1rem;padding:0.6rem;border-radius:6px;border:1px solid var(--border-color);" /></div>';
    body += '<div id="modal_renew_list" style="max-height:300px;overflow-y:auto;display:flex;flex-direction:column;gap:8px;"></div>';
    
    var footer = '<button class="btn-cancel" onclick="closeModal()">إلغاء</button>';
    openModal('تجديد الاشتراك - اختيار المشترك', body, footer);
    
    var searchInput = document.getElementById('modal_renew_search');
    var listContainer = document.getElementById('modal_renew_list');
    
    function renderList(query) {
        var q = (query || '').trim().toLowerCase();
        var filtered = DATA.subscribers;
        if (q) {
            filtered = DATA.subscribers.filter(function (s) {
                var name = String(s.name || '').toLowerCase();
                var phone = String(s.phone || '');
                return name.indexOf(q) !== -1 || phone.indexOf(q) !== -1;
            });
        }
        
        if (filtered.length === 0) {
            listContainer.innerHTML = '<div style="padding:1rem;text-align:center;color:var(--text-muted);">لا توجد نتائج مطابقة</div>';
            return;
        }
        
        var html = '';
        filtered.forEach(function (s) {
            var activeSub = getActiveSubscription(s.id);
            var statusText = activeSub ? 'اشتراك فعال' : 'بدون اشتراك فعال';
            var statusColor = activeSub ? '#22c55e' : '#ef4444';
            
            html += '<div class="checkin-suggestion-item" onclick="closeModal(); openRenewModal({ subId: ' + s.id + ' })" style="text-align:right;padding:0.75rem;border:1px solid var(--border-color);border-radius:8px;background:var(--bg-main);cursor:pointer;display:flex;justify-content:space-between;align-items:center;">';
            html += '  <div>';
            html += '    <div style="font-weight:bold;color:var(--text-primary);">' + esc(s.name) + '</div>';
            html += '    <div style="font-size:0.8rem;color:var(--text-muted);margin-top:2px;">الهاتف: ' + esc(s.phone || '—') + '</div>';
            html += '  </div>';
            html += '  <span style="background:' + statusColor + '15;color:' + statusColor + ';padding:0.25rem 0.6rem;border-radius:9999px;font-size:0.75rem;font-weight:bold;">' + statusText + '</span>';
            html += '</div>';
        });
        listContainer.innerHTML = html;
    }
    
    renderList('');
    
    searchInput.oninput = function () {
        renderList(this.value);
    };
}

function handleTopbarSearch() {
    var input = document.querySelector('.topbar-search-input');
    if (!input) return;
    var q = input.value.trim().toLowerCase();
    if (!q) { showToast('يرجى إدخال اسم للبحث', 'error'); return; }
    
    var found = DATA.subscribers.filter(function (s) {
        var name = String(s.name || '').toLowerCase();
        var phone = String(s.phone || '');
        return name.indexOf(q) !== -1 || phone.indexOf(q) !== -1;
    });
    
    if (found.length === 0) { showToast('لم يتم العثور على نتائج', 'error'); return; }
    
    // Hide suggestions dropdown
    var dropdown = document.getElementById('topbar-search-suggestions');
    if (dropdown) dropdown.style.display = 'none';
    
    openTopbarSearchCheckinResultsModal(found);
}

// ============= ROUTING =============
var PAGE_MAP = {
    'home': renderHome,
    'subscribers-overview': renderSubscribersOverview,
    'subscribers-list': renderSubscribersList,
    'subscriber-subscriptions': renderSubscriberSubscriptionsPage,
    'subscribers-checkin': renderCheckins,
    'accounting-overview': renderAccountingOverview,
    'memberships': renderMemberships,
    'expenses': renderExpenses,
    'report-accounting': renderReportAccounting,
    'report-debts': renderReportDebts,
    'report-sales': renderReportSales,
    'report-salaries': renderReportSalaries,
    'report-payments': renderReportPayments,
    'report-budget': renderReportBudget,
    'report-subscribers': renderReportSubscribers,
    'report-subscribers-inactive': renderReportInactiveSubscribers,
    'report-subscribers-operations': renderReportSubscribers,
    'report-subscribers-subscriptions': renderReportSubscriptions,
    'report-subscribers-frozen': renderReportFrozenSubscriptions,
    'report-memberships': renderReportMemberships,
    'employees-overview': renderEmployeesOverview,
    'employees': renderEmployees,
    'roles': renderRoles,
    'user-management': renderUserManagement,
    'definitions': renderDefinitions,
    'settings': renderSettings,
    'profile': renderProfile
};

var APP_BASE_PATH = '/';
var isFileProtocol = typeof window !== 'undefined' && window.location && window.location.protocol === 'file:';

function initAppBasePath() {
    var path = window.location.pathname || '/';
    if (path.slice(-11) === '/index.html') {
        path = path.slice(0, -10);
    }
    var segments = path.split('/').filter(Boolean);
    if (segments.length > 0) {
        var lastSeg = segments[segments.length - 1];
        if (PAGE_MAP && PAGE_MAP[lastSeg]) {
            var pageIndex = path.lastIndexOf(lastSeg);
            APP_BASE_PATH = path.slice(0, pageIndex);
        } else {
            APP_BASE_PATH = path.endsWith('/') ? path : path + '/';
        }
    } else {
        APP_BASE_PATH = '/';
    }
}

function getInitialPage() {
    var path = window.location.pathname || '/';
    if (path.slice(-11) === '/index.html') {
        path = path.slice(0, -10);
    }
    var segments = path.split('/').filter(Boolean);
    if (segments.length > 0) {
        var lastSeg = segments[segments.length - 1];
        if (PAGE_MAP && PAGE_MAP[lastSeg]) {
            return lastSeg;
        }
    }
    return 'home';
}

initAppBasePath();

var PAGE_PERMISSION_MAP = {
    'home': 'home.view',
    'subscribers-overview': 'overview.subscribers',
    'subscribers-list': 'subscribers.view',
    'subscriber-subscriptions': 'subscriptions.view',
    'subscribers-checkin': 'checkins.view',
    'accounting-overview': 'overview.accounting',
    'memberships': 'memberships.view',
    'expenses': 'expenses.view',
    'report-debts': 'reports.debts',
    'report-sales': 'reports.sales_expenses',
    'report-salaries': 'reports.employee_salaries',
    'report-payments': 'reports.payments_overview',
    'report-budget': 'reports.budget',
    'report-subscribers': 'reports.active_subscribers',
    'report-subscribers-operations': 'reports.active_subscribers',
    'report-subscribers-inactive': 'reports.inactive_subscribers',
    'report-subscribers-subscriptions': 'reports.subscriptions',
    'report-subscribers-frozen': 'reports.frozen_subscriptions',
    'report-memberships': 'reports.memberships',
    'employees-overview': 'overview.employees',
    'employees': 'employees.view',
    'roles': 'roles.view',
    'definitions': 'definitions.view',
    'settings': 'settings.view',
    'profile': 'settings.view'
};

function canAccessPage(page) {
    if (!state.currentUser) return false;
    if (isCurrentUserSuperuser()) return true;
    if (page === 'user-management') return false;
    var needed = PAGE_PERMISSION_MAP[page];
    if (!needed) return true;
    return userCan(needed);
}

function canRunAction(action, type) {
    if (isCurrentUserSuperuser()) return true;
    var actionPermissionMap = {
        'subscriber:delete': 'subscribers.delete',
        'subscriber:edit': 'subscribers.edit',
        'subscriber:info': 'subscribers.view',
        'subscriber:freeze': 'subscriptions.freeze',
        'checkin:add': 'checkins.add',
        'checkin:delete': 'checkins.delete',
        'checkin:edit': 'checkins.edit',
        'checkin:info': 'checkins.view',
        'expense:delete': 'expenses.delete',
        'expense:edit': 'expenses.edit',
        'expense:info': 'expenses.view',
        'expense:pay': 'expenses.edit',
        'employee:delete': 'employees.delete',
        'employee:edit': 'employees.edit',
        'employee:info': 'employees.view',
        'employee:password': 'employees.change_password',
        'employee:pay': 'salaries.add',
        'membership:delete': 'memberships.delete',
        'membership:edit': 'memberships.edit',
        'membership:info': 'memberships.view',
        'subscription:delete': 'subscriptions.delete',
        'subscription:edit': 'subscriptions.edit',
        'subscription:info': 'subscriptions.view',
        'subscription:visit': 'checkins.add',
        'role:info': 'roles.view',
        'role:edit': 'roles.edit'
    };
    var lookup = String(type || '') + ':' + String(action || '');
    var needed = actionPermissionMap[lookup];
    return needed ? userCan(needed) : true;
}

function refreshSidebarByPermissions() {
    var nav = document.getElementById('sidebarNav');
    if (!nav) return;
    nav.querySelectorAll('.nav-item[data-page]').forEach(function (btn) {
        var page = btn.dataset.page;
        if (!page) return;
        btn.style.display = canAccessPage(page) ? 'flex' : 'none';
    });
}

function destroyCharts() { state.charts.forEach(function (c) { c.destroy() }); state.charts = []; }

function openAncestorMenus(navItem) {
    var submenu = navItem ? navItem.closest('.nav-submenu') : null;
    while (submenu) {
        submenu.classList.add('open');
        var parentBtn = submenu.previousElementSibling;
        if (parentBtn && parentBtn.classList.contains('nav-item')) {
            parentBtn.classList.add('open');
            submenu = parentBtn.closest('.nav-submenu');
        } else {
            submenu = null;
        }
    }
}

function navigate(page, skipPushState) {
    if (!state.currentUser) return;

    var requestedPage = page;
    if (page === 'user-management' && !isCurrentUserSuperuser()) {
        showToast('هذه الصفحة متاحة للمشرف العام فقط', 'error');
        page = 'home';
    }
    if (!canAccessPage(page)) {
        showToast('ليس لديك صلاحية فتح هذه الصفحة', 'error');
        page = 'home';
    }

    if (typeof history !== 'undefined' && history.pushState && !isFileProtocol) {
        if (!skipPushState || page !== requestedPage) {
            try {
                var urlPath = page === 'home' ? APP_BASE_PATH : APP_BASE_PATH + page;
                if (page !== requestedPage) {
                    history.replaceState({ page: page }, '', urlPath);
                } else {
                    history.pushState({ page: page }, '', urlPath);
                }
            } catch (historyErr) {
                console.error('History API error:', historyErr);
            }
        }
    }

    var pageContent = document.getElementById('pageContent');
    try {
        destroyCharts();
        state.currentPage = page;
        var fn = PAGE_MAP[page] || renderHome;
        pageContent.innerHTML = fn();
        initializeTablePagination();
        if (typeof lucide !== 'undefined' && lucide.createIcons) {
            try { lucide.createIcons(); } catch(e) {}
        }
        refreshSidebarByPermissions();
        document.querySelectorAll('#sidebarNav .nav-item').forEach(function (el) { el.classList.remove('active'); if (el.dataset.page === page) el.classList.add('active') });
        document.querySelectorAll('#sidebarNav .nav-item.sub').forEach(function (el) {
            if (el.dataset.page === page) {
                openAncestorMenus(el);
            }
        });
        setTimeout(function () {
            try {
                renderCharts(page);
            } catch (chartErr) {
                console.error(chartErr);
            }
        }, 100);
    } catch (err) {
        console.error(err);
        if (pageContent) {
            pageContent.innerHTML = '<div style="padding:2rem;text-align:center;color:#b91c1c;background:#fff3f3;border:1px solid #fecaca;border-radius:12px;margin:1rem">حدث خطأ أثناء فتح الصفحة. يرجى تحديث الصفحة.</div>';
        }
        showToast('حدث خطأ أثناء تحميل الصفحة', 'error');
    }
    var sidebar = document.getElementById('sidebar');
    var sidebarOverlay = document.getElementById('sidebarOverlay');
    if (sidebar) sidebar.classList.remove('open');
    if (sidebarOverlay) sidebarOverlay.classList.remove('show');
    var tb = document.getElementById('toggleSidebar');
    if (tb) { tb.innerHTML = '\u2630'; tb.setAttribute('aria-expanded', 'false'); tb.setAttribute('aria-label', 'فتح القائمة'); }
}

// ============= CHARTS =============
function renderCharts(page) {
    if (typeof Chart === 'undefined') return;
    Chart.defaults.font.family = 'Tajawal';
    var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    var colors = ['rgba(244,63,94,0.82)', 'rgba(37,99,235,0.82)', 'rgba(234,179,8,0.86)', 'rgba(14,165,233,0.82)', 'rgba(99,102,241,0.86)', 'rgba(249,115,22,0.86)', 'rgba(202,138,4,0.88)', 'rgba(29,78,216,0.84)', 'rgba(225,29,72,0.82)', 'rgba(8,145,178,0.84)', 'rgba(124,58,237,0.86)', 'rgba(217,119,6,0.88)'];

    function monthIndexFromDate(v) {
        if (!v) return -1;
        var dateStr = String(v).trim();
        var ymdMatch = dateStr.match(/^(\d{4})-(\d{2})-(\d{2})/);
        if (ymdMatch) {
            var monthNum = Number(ymdMatch[2]);
            if (monthNum >= 1 && monthNum <= 12) return monthNum - 1;
        }
        var d = parseDateSafe(v);
        if (!d || isNaN(d.getTime())) return -1;
        return d.getMonth();
    }

    function buildMonthTotals(rows, dateFields) {
        var totals = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
        rows.forEach(function (row) {
            var idx = -1;
            if (!row) return;
            for (var i = 0; i < dateFields.length; i++) {
                var fieldVal = row[dateFields[i]];
                if (!fieldVal) continue;
                idx = monthIndexFromDate(fieldVal);
                if (idx !== -1) break;
            }
            if (idx !== -1 && idx >= 0 && idx < 12) totals[idx] += 1;
        });
        return totals;
    }

    function buildExpensesMonthTotals() {
        var totals = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
        DATA.expenses.forEach(function (e) {
            var idx = monthIndexFromDate(e.date || e.addDate);
            if (idx !== -1) totals[idx] += Number(e.amount || 0);
        });
        return totals;
    }

    function buildGenderCounts() {
        var female = 0;
        var male = 0;
        DATA.subscribers.forEach(function (s) {
            var g = normalizeText(s.gender);
            if (g === 'ذكر') male += 1;
            else if (g === 'أنثى') female += 1;
        });
        return [female, male];
    }

    function buildAgeBuckets() {
        var buckets = { female: [0, 0, 0, 0, 0, 0], male: [0, 0, 0, 0, 0, 0] };
        var bucketLabels = ['0-10', '11-20', '21-30', '31-40', '41-50', '51+'];

        function parseBirthDate(v) {
            if (!v) return null;
            var s = String(v).trim().replace(/\u200f|\u200e/g, '');
            if (!s) return null;
            var iso = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
            if (iso) {
                var id = new Date(Number(iso[1]), Number(iso[2]) - 1, Number(iso[3]));
                return isNaN(id.getTime()) ? null : id;
            }
            var dmy = s.match(/^(\d{1,2})[\/-](\d{1,2})[\/-](\d{4})/);
            if (dmy) {
                var dd = Number(dmy[1]);
                var mm = Number(dmy[2]);
                if (dd >= 1 && dd <= 31 && mm >= 1 && mm <= 12) {
                    var d = new Date(Number(dmy[3]), mm - 1, dd);
                    if (!isNaN(d.getTime())) return d;
                }
            }
            return parseDateSafe(s);
        }

        DATA.subscribers.forEach(function (s) {
            var dob = parseBirthDate(s.birthDate || s.birthdate || s.date_of_birth || s.birth_date);
            if (!dob) return;
            var age = Math.floor((Date.now() - dob.getTime()) / (365.25 * 24 * 60 * 60 * 1000));
            if (!isFinite(age) || age < 0 || age > 120) return;
            var idx = age <= 10 ? 0 : age <= 20 ? 1 : age <= 30 ? 2 : age <= 40 ? 3 : age <= 50 ? 4 : 5;
            if (normalizeText(s.gender) === 'ذكر') buckets.male[idx] += 1;
            else buckets.female[idx] += 1;
        });
        return { labels: bucketLabels, female: buckets.female, male: buckets.male };
    }

    function isCreditMoveType(value) {
        var v = normalizeText(value || 'دائن');
        return v === normalizeText('دائن') || v === 'credit' || v === 'in' || v === '1';
    }

    if (page === 'subscribers-overview') {
        var genderCounts = buildGenderCounts();
        var ageBuckets = buildAgeBuckets();
        var subscriberMonthTotals = buildMonthTotals(DATA.subscribers, ['date', 'created_at']);
        var subscriptionMonthTotals = buildMonthTotals(DATA.subscriptions, ['from_date', 'created_at']);
        var visitMonthTotals = buildMonthTotals(DATA.checkins, ['date']);
        var profitTotals = months.map(function (_, idx) {
            var monthIncome = 0;
            var monthExpense = 0;
            DATA.payments.forEach(function (p) {
                if (monthIndexFromDate(p.date) === idx && isCreditMoveType(p.moveType)) monthIncome += Number(p.amount || 0);
            });
            DATA.expenses.forEach(function (e) {
                if (monthIndexFromDate(e.date || e.addDate) === idx) monthExpense += Number(e.amount || 0);
            });
            return Math.max(monthIncome - monthExpense, 0);
        });

        var pe = document.getElementById('pieChart');
        if (pe) {
            state.charts.push(new Chart(pe, {
                type: 'pie',
                data: { labels: ['إناث', 'ذكور'], datasets: [{ data: genderCounts, backgroundColor: ['#EC4899', '#2563EB'], borderColor: ['#BE185D', '#1D4ED8'], borderWidth: 1 }] },
                options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'top' } } }
            }));
        }

        var ae = document.getElementById('ageChart');
        if (ae) {
            state.charts.push(new Chart(ae, {
                type: 'bar',
                data: { labels: ageBuckets.labels, datasets: [{ label: 'إناث', data: ageBuckets.female, backgroundColor: 'rgba(236,72,153,0.9)', borderColor: 'rgba(190,24,93,1)', borderWidth: 1 }, { label: 'ذكور', data: ageBuckets.male, backgroundColor: 'rgba(37,99,235,0.9)', borderColor: 'rgba(29,78,216,1)', borderWidth: 1 }] },
                options: { responsive: true, maintainAspectRatio: false, scales: { y: { beginAtZero: true } } }
            }));
        }

        var c1 = document.getElementById('monthSubsChart');
        if (c1) {
            state.charts.push(new Chart(c1, {
                type: 'bar',
                data: { labels: months, datasets: [{ label: 'المشتركين', data: subscriberMonthTotals, backgroundColor: colors }] },
                options: { responsive: true, maintainAspectRatio: false, scales: { y: { beginAtZero: true } } }
            }));
        }

        var c2 = document.getElementById('monthSubsChart2');
        if (c2) {
            state.charts.push(new Chart(c2, {
                type: 'bar',
                data: { labels: months, datasets: [{ label: 'الاشتراكات', data: subscriptionMonthTotals, backgroundColor: colors }] },
                options: { responsive: true, maintainAspectRatio: false, scales: { y: { beginAtZero: true } } }
            }));
        }

        var c3 = document.getElementById('visitsChart');
        if (c3) {
            state.charts.push(new Chart(c3, {
                type: 'bar',
                data: { labels: months, datasets: [{ label: 'زيارات', data: visitMonthTotals, backgroundColor: colors }] },
                options: { responsive: true, maintainAspectRatio: false, scales: { y: { beginAtZero: true } } }
            }));
        }

        var c4 = document.getElementById('profitChart');
        if (c4) {
            state.charts.push(new Chart(c4, {
                type: 'bar',
                data: { labels: months, datasets: [{ label: 'ربح', data: profitTotals, backgroundColor: colors }] },
                options: { responsive: true, maintainAspectRatio: false, scales: { y: { beginAtZero: true } } }
            }));
        }
    }
    if (page === 'accounting-overview') {
        var ec = document.getElementById('expensesMonthChart');
        var expensesMonthTotals = buildExpensesMonthTotals();
        if (ec) {
            state.charts.push(new Chart(ec, {
                type: 'bar',
                data: { labels: months, datasets: [{ label: 'المصاريف', data: expensesMonthTotals, backgroundColor: colors }] },
                options: { responsive: true, maintainAspectRatio: false, scales: { y: { beginAtZero: true } } }
            }));
        }
    }
    if (page === 'employees-overview') {
        var empChart = document.getElementById('employeesOverviewChart');
        if (empChart) {
            var employeesMonthTotals = buildMonthTotals(DATA.employees, ['addDate', 'created_at']);
            state.charts.push(new Chart(empChart, {
                type: 'bar',
                data: { labels: months, datasets: [{ label: 'الموظفين', data: employeesMonthTotals, backgroundColor: colors }] },
                options: { responsive: true, maintainAspectRatio: false, scales: { y: { beginAtZero: true } } }
            }));
        }
    }
}

// ============= ACTION BUTTON DELEGATION =============
function handleActionClick(btn) {
    var action = btn.dataset.action;
    var type = btn.dataset.type;
    var id = btn.dataset.id != null ? String(btn.dataset.id) : null;
    var row = btn.closest('tr');

    if (!canRunAction(action, type)) {
        showToast('ليس لديك صلاحية لهذا الإجراء', 'error');
        return;
    }

    if (action === 'visit' && type === 'subscription') {
        openAddCheckinForSubscriptionModal(id);
        return;
    }

    if (action === 'delete') {
        if (type === 'payment') {
            openPaymentDeleteConfirm(
                function() { runApiAction(function () { return API.deletePayment(id, true); }, function () { showToast('تم الحذف وإعادة كدين', 'success'); navigate(state.currentPage); }); },
                function() { runApiAction(function () { return API.deletePayment(id, false); }, function () { showToast('تم الحذف فقط', 'success'); navigate(state.currentPage); }); }
            );
            return;
        }
        openDeleteConfirm('هل أنت متأكد من حذف هذا العنصر؟', function () {
            if (type === 'subscriber') runApiAction(function () { return API.deleteSubscriber(id); }, function () { showToast('تم الحذف', 'success'); navigate(state.currentPage); });
            else if (type === 'checkin') runApiAction(function () { return API.deleteCheckin(id); }, function () { showToast('تم الحذف', 'success'); navigate(state.currentPage); });
            else if (type === 'expense') runApiAction(function () { return API.deleteExpense(id); }, function () { showToast('تم الحذف', 'success'); navigate(state.currentPage); });
            else if (type === 'employee') runApiAction(function () { return API.deleteEmployee(id); }, function () { showToast('تم الحذف', 'success'); navigate(state.currentPage); });
            else if (type === 'membership') runApiAction(function () { return API.deleteMembership(id); }, function () { showToast('تم الحذف', 'success'); navigate(state.currentPage); });
            else if (type === 'user') runApiAction(function () { return API.deleteUser(id); }, function () { showToast('تم حذف المستخدم', 'success'); navigate('user-management'); });
            else if (type === 'subscription') runApiAction(function () { return API.deleteSubscriptionRecord(id); }, function () { showToast('تم حذف الاشتراك', 'success'); navigate(state.currentPage); });
            else { showToast('تم الحذف', 'success'); if (row) row.remove(); }
        });
    }
    else if (action === 'info') {
        if (type === 'subscriber') { var s = DATA.subscribers.find(function (s) { return String(s.id) === String(id); }); if (s) openInfoModal('تفاصيل المشترك', { 'رقم المشترك': s.id, 'الاسم': s.name, 'الهاتف': s.phone, 'العنوان': s.addr, 'الحالة': s.status, 'تاريخ الإنضمام': s.date, 'أضيف بواسطة': getAddedByLabel(s) }); }
        else if (type === 'checkin') {
            var c = DATA.checkins.find(function (c) { return String(c.id) === String(id); });
            if (c) {
                var latestByName = DATA.subscriptions.find(function (sub) {
                    return normalizeText(sub.subscriber_name || sub.name || '') === normalizeText(c.name || '');
                });
                var subDateText = c.subDate;
                if (!subDateText && latestByName) {
                    subDateText = '(' + String(latestByName.from_date || latestByName.from || '').slice(0, 10) + ' - ' + String(latestByName.to_date || latestByName.to || '').slice(0, 10) + ')';
                }
                openInfoModal('تفاصيل الدخول', {
                    'الرقم': c.id,
                    'المشترك': c.name,
                    'تاريخ الدخول': c.date,
                    'الاشتراك': subDateText || '—',
                    'العضوية': c.membership,
                    'الحالة': c.status,
                    'أضيف بواسطة': c.by || '—'
                });
            }
        }
        else if (type === 'expense') { var e = DATA.expenses.find(function (x) { return String(x.id) === String(id); }); if (e) { var expState = getExpensePaymentState(e); openInfoModal('تفاصيل المصروف', { 'الاسم': e.name, 'المبلغ': Number(e.amount || 0).toFixed(2), 'النوع': e.expense_type || e.type || '—', 'الحالة': expState.label, 'تاريخ الاستحقاق': e.next_due_date || '—', 'الفئة': e.category, 'التاريخ': e.date, 'الوصف': e.description || e.desc || '—', 'أضيف بتاريخ': e.addDate, 'أضيف بواسطة': getAddedByLabel(e) }); } }
        else if (type === 'employee') { var emp = DATA.employees.find(function (e) { return String(e.id) === String(id); }); if (emp) openInfoModal('تفاصيل الموظف', { 'رقم الموظف': emp.id, 'الاسم': emp.name, 'الهاتف': emp.phone, 'البريد': emp.email, 'أضيف بتاريخ': emp.addDate, 'آخر دخول': emp.lastLogin || '—', 'أضيف بواسطة': emp.by || '—' }); }
        else if (type === 'membership') {
            var m = DATA.membershipTypes.find(function (m) { return String(m.id) === String(id); });
            if (m) {
                var creatorMeta = getRecordCreatorMeta(m);
                openInfoModal('تفاصيل العضوية', {
                    'الرقم': m.id,
                    'الاسم': m.name,
                    'السعر': Number(m.price || 0).toFixed(2),
                    'عدد الأيام': Number(m.months || 0) * 30 + Number(m.extra || 0),
                    'من تاريخ': String(m.from || m.from_date || '').slice(0, 10) || '—',
                    'إلى تاريخ': String(m.to || m.to_date || '').slice(0, 10) || '—',
                    'أضيف بواسطة (الاسم)': creatorMeta.username,
                    'أضيف بواسطة (البريد)': creatorMeta.email,
                    'أضيف بواسطة': creatorMeta.label
                });
            }
        }
        else if (type === 'subscription') {
            var sub = DATA.subscriptions.find(function (x) { return String(x.id) === String(id); });
            if (sub) {
                openInfoModal('تفاصيل الاشتراك', {
                    'رقم الاشتراك': sub.id,
                    'المشترك': sub.subscriber_name || '',
                    'العضوية': sub.membership_name || '',
                    'من تاريخ': String(sub.from_date || '').slice(0, 10),
                    'إلى تاريخ': String(sub.to_date || '').slice(0, 10),
                    'السعر': Number(sub.fee || 0).toFixed(2),
                    'المدفوع': Number(sub.paid || 0).toFixed(2),
                    'الحالة': sub.status || '',
                    'أضيف بواسطة': sub.by || '—'
                });
            }
        }
        else if (type === 'user') {
            var u = DATA.users.find(function (x) { return String(x.id) === String(id); });
            if (u) openInfoModal('تفاصيل المستخدم', {
                'الاسم': u.name || '',
                'البريد': u.email || '',
                'الدور': u.role || '',
                'الحالة': u.status || '',
                'تاريخ الإنشاء': u.createdAt || '',
                'آخر دخول': u.lastLogin || '—'
            });
        }
        else if (type === 'definition') { var cells = row.querySelectorAll('td'); openInfoModal('تعريف', { 'الكود': cells[0].textContent, 'الاسم': cells[1].textContent, 'التاريخ': cells[2].textContent }); }
        else if (type === 'role') {
            var cells = row.querySelectorAll('td');
            var roleName = cells[0] ? cells[0].textContent : '';
            var role = getRoleByName(roleName);
            var permissionsText = role && Array.isArray(role.permissions) && role.permissions.length
                ? role.permissions.map(getPermissionLabel).join('، ')
                : '—';
            openInfoModal('دور', { 'الإسم': roleName, 'الوصف': cells[1] ? cells[1].textContent : '', 'الصلاحيات': permissionsText });
        }
        else { showToast('عرض التفاصيل', 'success'); }
    }
    else if (action === 'edit') {
        if (type === 'subscriber') { var s = DATA.subscribers.find(function (s) { return String(s.id) === String(id); }); if (s) openEditSubscriberModal(s); }
        else if (type === 'checkin') {
            openEditCheckinModal(id);
        }
        else if (type === 'debt') {
            openEditDebtModal(id);
        }
        else if (type === 'subscription') {
            openEditSubscriptionModal(id);
        }
        else if (type === 'membership') {
            var membership = DATA.membershipTypes.find(function (m) { return String(m.id) === String(id); });
            if (membership) openEditMembershipModal(membership);
        }
        else if (type === 'expense') {
            openEditExpenseModal(id);
        }
        else if (type === 'employee') {
            var emp = DATA.employees.find(function (e) { return String(e.id) === String(id); }); if (!emp) return;
            var body = '<div class="form-row"><div class="form-group"><label>الاسم</label><input class="form-control" id="eef_name" value="' + esc(emp.name) + '" /></div><div class="form-group"><label>الهاتف</label><input class="form-control" id="eef_phone" value="' + esc(emp.phone) + '" /></div></div>';
            body += '<div class="form-row"><div class="form-group"><label>البريد الإلكتروني</label><input class="form-control" id="eef_email" value="' + esc(emp.email) + '" readonly style="background:#eee" /></div><div class="form-group"><label>كلمة المرور (اتركها فارغة لعدم التغيير)</label><input type="password" class="form-control" id="eef_password" autocomplete="new-password" /></div></div>';
            body += '<div class="form-row"><div class="form-group"><label>الدور</label><select class="form-control" id="eef_role">' + buildRoleOptionsHtml(String(emp.role || 'موظف')) + '</select></div><div class="form-group"><label>نوع الوظيفة</label><select class="form-control" id="eef_job"><option' + (String(emp.job_title || '') === 'مدرب' ? ' selected' : '') + '>مدرب</option><option' + (String(emp.job_title || '') === 'موظف استقبال' ? ' selected' : '') + '>موظف استقبال</option><option' + (String(emp.job_title || '') === 'مدير' ? ' selected' : '') + '>مدير</option><option' + (String(emp.job_title || '') === 'فني صيانة' ? ' selected' : '') + '>فني صيانة</option><option' + (String(emp.job_title || '') === 'تنظيف' ? ' selected' : '') + '>تنظيف</option><option' + (String(emp.job_title || '') === 'مبيعات' ? ' selected' : '') + '>مبيعات</option></select></div></div>';
            body += '<div class="form-group"><label>الراتب الشهري</label><input type="number" class="form-control" id="eef_salary" min="0" step="0.01" value="' + Number(emp.salary || emp.monthly_salary || emp.salary_amount || 0) + '" /></div>';
            openModal('تعديل الموظف - ' + emp.name, body, '<button class="btn-save" id="eef_save">حفظ</button><button class="btn-cancel" onclick="closeModal()">إلغاء</button>');
            document.getElementById('eef_save').onclick = function () {
                runApiAction(function () {
                    var newPass = document.getElementById('eef_password').value.trim();
                    var prm = API.updateEmployee(id, { name: document.getElementById('eef_name').value, phone: document.getElementById('eef_phone').value, role: document.getElementById('eef_role').value, job_title: document.getElementById('eef_job').value, salary: document.getElementById('eef_salary').value });
                    if (newPass.length > 0) {
                        prm = prm.then(function () { return API.updateEmployeeLogin(id, newPass); });
                    }
                    return prm;
                }, function () {
                    showToast('تم التعديل', 'success');
                    closeModal();
                    navigate(state.currentPage);
                });
            };
        }
        else if (type === 'role') {
            var cells = row ? row.querySelectorAll('td') : [];
            var roleName = cells[0] ? cells[0].textContent : '';
            if (roleName) openEditRoleModal(roleName);
        }
        else { showToast('فتح نموذج التعديل', 'success'); }
    }
    else if (action === 'password') {
        openChangePasswordModal();
    }
    else if (action === 'freeze') {
        if (type === 'subscriber') {
            var freezeBody = '<p style="font-size:0.9rem;text-align:center;padding:0.5rem 0">هل تريد تجميد هذا الاشتراك؟</p>';
            var freezeFooter = '<button class="btn-danger" id="freeze_yes">نعم، تجميد</button><button class="btn-cancel" onclick="closeModal()">إلغاء</button>';
            openModal('تأكيد التجميد', freezeBody, freezeFooter);
            document.getElementById('freeze_yes').onclick = function () {
                closeModal();
                runApiAction(function () {
                    return API.freezeSubscription(id, true);
                }, function () {
                    showToast('تم تجميد الاشتراك', 'success');
                    navigate(state.currentPage);
                });
            };
        } else {
            showToast('تجميد غير متاح', 'warning');
        }
    }
    else if (action === 'pay') {
        if (type === 'subscription') {
            openAddPaymentModalForSubscription(id);
        } else if (type === 'debt') {
            openPayDebtModal(id);
        } else if (type === 'employee') {
            openPayEmployeeSalaryModal(id);
        } else if (type === 'expense') {
            var expense = DATA.expenses.find(function (x) { return String(x.id) === String(id); });
            if (!expense) { showToast('تعذر العثور على المصروف', 'error'); return; }
            var expenseState = getExpensePaymentState(expense);
            if (expenseState.isPaid) { showToast('المصروف مدفوع بالفعل', 'warning'); return; }
            openModal('تأكيد الدفع', '<p style="font-size:0.95rem;text-align:center;padding:0.5rem 0">هل تريد تسجيل هذا المصروف كمدفوع؟</p>', '<button class="btn-save" id="expense_pay_yes">نعم، دفع</button><button class="btn-cancel" onclick="closeModal()">إلغاء</button>');
            document.getElementById('expense_pay_yes').onclick = function () {
                closeModal();
                runApiAction(function () {
                    return API.updateExpense(id, {
                        payment_status: 'مدفوع',
                        status: 'مدفوع',
                        paid_at: new Date().toISOString(),
                        next_due_date: getExpenseRenewalDate(expense, expense.paid_at || expense.date || expense.addDate)
                    });
                }, function () {
                    showToast('تم دفع المصروف', 'success');
                    navigate(state.currentPage);
                });
            };
        } else {
            showToast('خيار الدفع غير متاح لهذا العنصر', 'warning');
        }
    }
    else if (action === 'payments') {
        if (type === 'subscription') {
            openViewPaymentsModalForSubscription(id);
        } else {
            showToast('خيار الدفعات غير متاح لهذا العنصر', 'warning');
        }
    }
    else if (action === 'renew') {
        if (type === 'subscriber') {
            openRenewModal({ subId: id });
        } else {
            showToast('خيار التجديد غير متاح لهذا العنصر', 'warning');
        }
    }
    else if (action === 'whatsapp') {
        if (type === 'subscriber') {
            var sub = DATA.subscribers.find(function (s) { return String(s.id) === String(id); });
            if (!sub) {
                showToast('تعذر العثور على المشترك', 'error');
                return;
            }
            if (!sub.phone) {
                showToast('المشترك ليس لديه رقم هاتف مسجل', 'error');
                return;
            }
            
            var template = state.settings.whatsappTemplate || 'عزيزي {name}، نود تذكيرك بأن اشتراكك في النادي قد انتهى أو قارب على الانتهاء. يرجى مراجعة الإدارة للتجديد.';
            var msg = template.replace(/{name}/g, sub.name || '');
            
            // Clean phone number to prefill with standard international format
            var rawPhone = sub.phone || '';
            var phone = rawPhone.replace(/\D/g, '');
            if (phone.substring(0, 2) === '00') {
                phone = phone.substring(2);
            }
            if (phone.substring(0, 1) === '0') {
                phone = phone.substring(1);
                phone = '962' + phone; // Default country code for Jordan
            } else if (phone.length > 0 && phone.length < 9) {
                phone = '962' + phone;
            }
            
            var url = 'https://api.whatsapp.com/send/?phone=' + phone + '&text=' + encodeURIComponent(msg);
            
            if (typeof window !== 'undefined' && window.AndroidNative && typeof window.AndroidNative.openExternalUrl === 'function') {
                var externalOk = window.AndroidNative.openExternalUrl(url);
                if (!externalOk) {
                    showToast('تعذر فتح تطبيق واتساب أو المتصفح', 'error');
                }
            } else {
                window.open(url, '_blank');
            }
        }
    }
    else if (action === 'print') {
        if (type === 'payment') {
            downloadInvoicePdf(id);
        } else {
            window.print();
        }
    }
    else if (action === 'excel') {
        exportTableCSV();
    }
}

// ============= INIT =============
function initAppUI() {
    // Listen to history navigation (back/forward)
    window.addEventListener('popstate', function (event) {
        var page = 'home';
        if (event.state && event.state.page) {
            page = event.state.page;
        } else {
            page = getInitialPage();
        }
        navigate(page, true);
    });

    // Date
    var todayEl = document.getElementById('today');
    if (todayEl) todayEl.textContent = new Date().toLocaleDateString('ar-EG');

    // Sidebar toggle
    var toggleSidebar = document.getElementById('toggleSidebar');
    if (toggleSidebar) {
        toggleSidebar.addEventListener('click', function () {
            var sidebar = document.getElementById('sidebar');
            var isOpen = !sidebar.classList.contains('open');
            sidebar.classList.toggle('open');
            document.getElementById('sidebarOverlay').classList.toggle('show');
            this.innerHTML = isOpen ? '\u2715' : '\u2630';
            this.setAttribute('aria-expanded', String(isOpen));
            this.setAttribute('aria-label', isOpen ? 'إغلاق القائمة' : 'فتح القائمة');
        });
    }
    var sidebarOverlay = document.getElementById('sidebarOverlay');
    if (sidebarOverlay) {
        sidebarOverlay.addEventListener('click', function () {
            document.getElementById('sidebar').classList.remove('open');
            document.getElementById('sidebarOverlay').classList.remove('show');
        });
    }

    // Sidebar nav
    var sidebarNav = document.getElementById('sidebarNav');
    if (sidebarNav) {
        sidebarNav.addEventListener('click', function (e) {
            var btn = e.target.closest('.nav-item'); if (!btn) return;
            var tid = btn.dataset.toggle; if (tid) { var sm = document.getElementById(tid); if (sm) { var isOpen = !sm.classList.contains('open'); sm.classList.toggle('open'); btn.classList.toggle('open'); btn.setAttribute('aria-expanded', String(isOpen)); } return; }
            var page = btn.dataset.page; if (page) navigate(page);
        });
    }

    // Topbar buttons
    var topbarCheckinBtn = document.getElementById('topbarCheckinBtn');
    if (topbarCheckinBtn) topbarCheckinBtn.addEventListener('click', openTopbarCheckinSelectorModal);

    var addSubBtn = document.getElementById('addSubscriberBtn');
    if (addSubBtn) addSubBtn.addEventListener('click', openAddSubscriberModal);
    
    var renewBtn = document.getElementById('renewBtn');
    if (renewBtn) renewBtn.addEventListener('click', openRenewSubscriberSelectorModal);
    
    var topbar = document.querySelector('.topbar');
    var topbarToolsToggle = document.getElementById('topbarToolsToggle');
    if (topbar && topbarToolsToggle) {
        topbar.classList.add('tools-collapsed');
        topbarToolsToggle.setAttribute('aria-expanded', 'false');
        topbarToolsToggle.addEventListener('click', function () {
            var nowCollapsed = !topbar.classList.contains('tools-collapsed');
            topbar.classList.toggle('tools-collapsed', nowCollapsed);
            topbarToolsToggle.setAttribute('aria-expanded', nowCollapsed ? 'false' : 'true');
        });

        document.addEventListener('click', function (e) {
            var insideTopbar = e.target && e.target.closest ? e.target.closest('.topbar') : null;
            if (insideTopbar) return;
            topbar.classList.add('tools-collapsed');
            topbarToolsToggle.setAttribute('aria-expanded', 'false');
        });
    }

    // Topbar search
    var searchInput = document.querySelector('.topbar-search-input');
    if (searchInput) {
        searchInput.addEventListener('keyup', function (e) { if (e.key === 'Enter') handleTopbarSearch(); });
        searchInput.addEventListener('input', function (e) { handleTopbarSearchInput(e.target.value); });
    }

    // Document listener to close topbar suggestions when clicking away
    document.addEventListener('click', function (e) {
        var dropdown = document.getElementById('topbar-search-suggestions');
        var input = document.querySelector('.topbar-search-input');
        if (dropdown && input && !dropdown.contains(e.target) && e.target !== input) {
            dropdown.style.display = 'none';
        }
    });

    // Sidebar quick action buttons
    var sidebarBtns = document.querySelectorAll('.sidebar-action-btn');
    sidebarBtns.forEach(function (btn) {
        var quickAction = String(btn.dataset.quickAction || '').trim();
        if (quickAction === 'signout') btn.onclick = handleLogout;
        if (quickAction === 'profile') btn.onclick = function () { navigate('profile'); };
        if (quickAction === 'change-password') btn.onclick = openChangePasswordModal;
    });

    // Action button delegation (delete, edit, info, etc.)
    var pageContent = document.getElementById('pageContent');
    if (pageContent) {
        pageContent.addEventListener('click', function (e) {
            var btn = e.target.closest('.action-btn-sm');
            if (btn && btn.dataset.action) { handleActionClick(btn); return; }
            var pageBtn = e.target.closest('.page-btn');
            if (pageBtn) { handlePaginationClick(pageBtn); }
        });
    }

    // Topbar right container (where welcome text is)
    var topbarRight = document.querySelector('.topbar-right');
    if (topbarRight && !document.getElementById('expiryNotifications')) {
        var notificationTrigger = document.createElement('div');
        notificationTrigger.id = 'expiryNotifications';
        notificationTrigger.className = 'notification-trigger';
        notificationTrigger.onclick = showExpiryNotificationModal;
        notificationTrigger.style.cssText = 'cursor:pointer;margin-right:1rem;position:relative;font-size:1.2rem;display:none';
        notificationTrigger.title = 'تنبيهات انتهاء الاشتراك';
        notificationTrigger.innerHTML = '<i data-lucide="bell"></i><span id="expiryCount" style="position:absolute;top:-5px;right:-5px;background:#f43f5e;color:white;font-size:0.7rem;padding:2px 5px;border-radius:50%;font-weight:bold">0</span>';
        topbarRight.appendChild(notificationTrigger);
    }

    if (typeof lucide !== 'undefined' && lucide.createIcons) {
        try { lucide.createIcons(); } catch(e) {}
    }

    initAuthFlow();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAppUI);
} else {
    initAppUI();
}


