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
