// ============= GLOBAL STATE =============
var state = { currentPage: 'home', charts: [] };

// ============= SAMPLE DATA =============
var DATA = {
    memberships: [
        { id: 1, name: 'غدير القصير', phone: '0791839104', from: '2026-03-03', to: '2026-04-04', fee: 10, paid: 0, left: null },
        { id: 2, name: 'رغدا العيسمي', phone: '0788081032', from: '2026-03-05', to: '2026-04-05', fee: 20, paid: 20, left: null }
    ],
    visits: [
        { id: 1, name: 'عبير نادر', phone: '0798597940', from: '2026-03-11', to: '2026-04-11', fee: 15, paid: 15, left: 2 },
        { id: 2, name: 'لورا ابو عاشي', phone: '0791033083', from: '2026-03-10', to: '2026-04-10', fee: 15, paid: 15, left: 1 },
        { id: 3, name: 'غرام عامر', phone: '—', from: '2026-03-09', to: '2026-04-09', fee: 15, paid: 15, left: 1 },
        { id: 4, name: 'سهاد العكري', phone: '—', from: '2026-03-09', to: '2026-04-10', fee: 20, paid: 20, left: 3 },
        { id: 5, name: 'سوسن قرباغ', phone: '', from: '2026-03-08', to: '2026-04-09', fee: 15, paid: 15, left: 1 },
        { id: 6, name: 'ايه + اكرام', phone: '', from: '2026-03-08', to: '2026-04-09', fee: 20, paid: 20, left: 2 },
        { id: 7, name: 'اسراء ابو لطيف', phone: '0780882016', from: '2026-03-08', to: '2026-04-08', fee: 15, paid: 15, left: 1 },
        { id: 8, name: 'رهام اسعيد', phone: '0776865713', from: '2026-03-03', to: '2026-04-04', fee: 10, paid: 10, left: 2 },
        { id: 9, name: 'مرح المغير', phone: '0798149009', from: '2026-03-03', to: '2026-04-03', fee: 15, paid: 15, left: 1 }
    ],
    subscribers: [
        { id: 12215, name: 'محبة حرب', phone: '0797465747', gender: 'أنثى', addr: 'مز', status: 'فعال', date: '2026-04-01', subs: 1 },
        { id: 12214, name: 'هناله عطا', phone: '0790754748', gender: 'أنثى', addr: 'مز', status: 'فعال', date: '2026-04-01', subs: 1 },
        { id: 12163, name: 'نسرين القيسي', phone: '0777989490', gender: 'أنثى', addr: 'مز', status: 'فعال', date: '2026-03-31', subs: 1 },
        { id: 12005, name: 'تلا علاء', phone: '0789556613', gender: 'أنثى', addr: 'مز', status: 'فعال', date: '2026-03-29', subs: 1 },
        { id: 12000, name: 'فرح العبد', phone: '0782396411', gender: 'أنثى', addr: 'مز', status: 'فعال', date: '2026-03-29', subs: 1 },
        { id: 11977, name: 'منال الصفدي', phone: '0791320633', gender: 'أنثى', addr: 'مز', status: 'فعال', date: '2026-03-29', subs: 1 },
        { id: 11976, name: 'نراء عطا', phone: '0788669081', gender: 'أنثى', addr: 'مز', status: 'فعال', date: '2026-03-29', subs: 1 },
        { id: 11975, name: 'كاتيا المقبلي', phone: '0779275212', gender: 'أنثى', addr: 'مز', status: 'فعال', date: '2025-04-08', subs: 1 },
        { id: 11974, name: 'غرام البلعوس', phone: '0777441549', gender: 'أنثى', addr: 'مز', status: 'فعال', date: '2026-03-29', subs: 1 },
        { id: 11895, name: 'فدوى كيوان', phone: '0791063350', gender: 'أنثى', addr: 'مز', status: 'فعال', date: '2025-08-14', subs: 1 }
    ],
    checkins: [
        { id: 20227, name: 'حهينت طرابيه', date: '2026-04-02 10:37:02', subDate: '2026-03-17 - 2026-04-17', membership: 'اشتراك ايروبك + اجهزة', status: 'فعال' },
        { id: 20226, name: 'منال الصفدي', date: '2026-04-02 10:36:54', subDate: '2026-03-29 - 2026-04-28', membership: 'اشتراك الصباحي ايروبك + اجهزة', status: 'فعال' },
        { id: 20225, name: 'نراء عطا', date: '2026-04-02 10:36:45', subDate: '2026-03-29 - 2026-04-28', membership: 'اشتراك الصباحي ايروبك + اجهزة', status: 'فعال' },
        { id: 20224, name: 'كاتيا المقبلي', date: '2026-04-02 10:36:35', subDate: '2026-03-29 - 2026-04-28', membership: 'اشتراك الصباحي ايروبك + اجهزة', status: 'فعال' },
        { id: 20223, name: 'غرام البلعوس', date: '2026-04-02 10:36:26', subDate: '2026-03-29 - 2026-05-29', membership: 'اشتراك الصباحي ايروبك + اجهزة', status: 'فعال' }
    ],
    debts: [
        { name: 'محبة حرب', addr: 'مز', type: 'إشتراك', amount: 20, date: '2026-04-01 - 2026-04-30' },
        { name: 'فرح العبد', addr: 'مز', type: 'إشتراك', amount: 15, date: '2026-03-29 - 2026-04-28' },
        { name: 'غدير القصير', addr: 'مز', type: 'إشتراك', amount: 10, date: '2026-03-03 - 2026-04-04' }
    ],
    expenses: [
        { name: 'دامبلز', amount: 41, date: '2026-04-01', category: 'صيانة', addDate: '16:59:46 2026-04-01' },
        { name: 'راتب', amount: 10, date: '2026-03-30', category: 'صيانه', addDate: '17:29:22 2026-03-30' },
        { name: 'اجتماع', amount: 55, date: '2026-03-28', category: 'صيانه', addDate: '16:48:20 2026-03-28' },
        { name: 'كولر', amount: 55, date: '2026-03-26', category: 'صيانه', addDate: '16:51:13 2026-03-26' },
        { name: 'الحفله', amount: 28, date: '2026-03-26', category: 'صيانه', addDate: '16:50:41 2026-03-26' },
        { name: 'ايجار شهر2', amount: 90, date: '2026-03-25', category: 'ايجار', addDate: '16:46:19 2026-03-26' }
    ],
    membershipTypes: [
        { id: 184, name: 'اشتراك الصباحي ايروبك + اجهزة', price: 15, months: 1, extra: 0, from: '2026-03-29', to: '2050-03-29', addDate: '11:21:08 2026-03-29' },
        { id: 182, name: 'اشتاك يومي + حديد سلم', price: 20, months: 1, extra: 0, from: '2026-03-26', to: '2042-12-26', addDate: '17:06:55 2026-03-26' },
        { id: 177, name: 'اشتراك ايروبك + اجهزة', price: 15, months: 1, extra: 0, from: '2026-03-23', to: '2030-12-23', addDate: '20:47:45 2026-03-23' },
        { id: 176, name: 'اشتراك يومي', price: 25, months: 1, extra: 0, from: '2026-03-23', to: '2030-12-23', addDate: '20:41:50 2026-03-23' },
        { id: 175, name: 'اشتراك يومي + برنامج الاء', price: 20, months: 1, extra: 0, from: '2026-03-23', to: '2030-12-23', addDate: '20:41:02 2026-03-23' }
    ],
    employees: [
        { id: 8849, name: 'الاء الراعب', phone: '', email: '', addDate: '21:14:46 2026-03-23', lastLogin: '' },
        { id: 8848, name: 'دانيا الصالح', phone: '', email: 'daniasaleh75@gmail.com', addDate: '21:10:10 2026-03-23', lastLogin: '21:12:05 2026-03-23' },
        { id: 8841, name: 'سلام اليونس', phone: '', email: 'salamalyounis09@gmail.com', addDate: '12:04:44 2026-03-23', lastLogin: '10:56:37 2026-04-02' }
    ],
    definitions: [
        { code: 'Job', name: 'الوظائف', addDate: '11:20:02 2026-03-23' },
        { code: 'ExpenseGainCategory', name: 'فئات المصاريف والمبيعات', addDate: '11:20:02 2026-03-23' },
        { code: 'Bank', name: 'البنوك', addDate: '11:20:02 2026-03-23' },
        { code: 'HowToKnowAboutUs', name: 'كيف تعرف عنا ؟', addDate: '11:20:02 2026-03-23' },
        { code: 'Gender', name: 'الجنس', addDate: '11:20:02 2026-03-23' }
    ],
    payments: [
        { id: 23114, subId: 22263, name: 'محبة حرب', source: 'إشتراك', desc: '(2026-04-01 - 2026-04-30)', amount: 20, type: 'نقدي', moveType: 'دائن', date: '2026-04-01 10:29:55', by: 'سلام اليونس' },
        { id: 22993, subId: 22163, name: 'رغدا العيسمي', source: 'إشتراك', desc: '(2026-04-05 - 2026-05-05)', amount: 15, type: 'كليك', moveType: 'دائن', date: '2026-03-31 17:05:34', by: 'سلام اليونس' },
        { id: 22992, subId: 22162, name: 'مرح المغير', source: 'إشتراك', desc: '(2026-04-05 - 2026-05-04)', amount: 10, type: 'نقدي', moveType: 'دائن', date: '2026-03-31 16:57:42', by: 'سلام اليونس' },
        { id: 22991, subId: 22161, name: 'لورا ابو عاشي', source: 'إشتراك', desc: '(2026-04-05 - 2026-05-04)', amount: 15, type: 'نقدي', moveType: 'دائن', date: '2026-03-31 16:56:32', by: 'سلام اليونس' },
        { id: 22907, subId: 22082, name: 'رغدا العيسمي', source: 'إشتراك', desc: '(2026-03-30 - 2026-04-29)', amount: 15, type: 'كليك', moveType: 'دائن', date: '2026-03-30 17:49:43', by: 'سلام اليونس' }
    ]
};

// ============= HELPERS =============
function esc(v) { var s = String(v == null ? '' : v); return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

function actionBtns(types, dataAttrs) {
    var extra = dataAttrs ? ' ' + dataAttrs : '';
    var html = '<div class="action-btns">';
    var map = { 'delete': ['btn-delete', '✖', 'حذف'], 'info': ['btn-info', 'i', 'تفاصيل'], 'edit': ['btn-edit', '✎', 'تعديل'], 'password': ['btn-password', '🔑', 'كلمة المرور'], 'freeze': ['btn-freeze', '❄', 'تجميد'], 'print': ['btn-print', '⎙', 'طباعة'], 'excel': ['btn-excel', '⇩', 'تصدير'] };
    types.forEach(function (t) { var m = map[t] || ['btn-info', '?', t]; html += '<button class="action-btn-sm ' + m[0] + '" data-action="' + t + '"' + extra + ' title="' + m[2] + '"><span class="action-icon">' + m[1] + '</span></button>'; });
    return html + '</div>';
}

function pagination(page, total, perPage) {
    var pages = Math.ceil(total / perPage) || 1;
    var html = '<div class="pagination" data-per-page="' + perPage + '" data-current-page="' + page + '"><span class="pagination-info">صفحة ' + page + ' من ' + pages + ' عدد العناصر: ' + total + '</span><div class="pagination-btns">';
    if (pages > 1) html += '<button class="page-btn" data-role="prev">\u2039</button>';
    for (var i = pages; i >= 1; i--) html += '<button class="page-btn' + (i === page ? ' active' : '') + '" data-page="' + i + '">' + i + '</button>';
    if (pages > 1) html += '<button class="page-btn" data-role="next">\u203A</button>';
    return html + '</div></div>';
}

function collectActiveFilters() {
    var selectFilters = [];
    var textTerms = [];

    document.querySelectorAll('#pageContent .filter-select').forEach(function (select) {
        var value = select.value ? select.value.trim() : '';
        if (!value || value === 'الكل') return;
        selectFilters.push({ key: (select.dataset.filter || '').trim().toLowerCase(), value: value.toLowerCase() });
    });

    document.querySelectorAll('#pageContent .filter-input, #pageContent .simple-search input').forEach(function (input) {
        var value = input.value ? input.value.trim() : '';
        if (!value) return;
        var key = (input.dataset.filter || '').trim().toLowerCase();
        if (key && key !== 'search') {
            selectFilters.push({ key: key, value: value.toLowerCase() });
            return;
        }
        textTerms.push(value.toLowerCase());
    });

    return { selectFilters: selectFilters, textTerms: textTerms };
}

function rowMatchesActiveFilters(row, filters) {
    var rowText = row.textContent.toLowerCase();

    var matchesSelects = filters.selectFilters.every(function (f) {
        var attrName = 'data-filter-' + f.key;
        var attrVal = row.getAttribute(attrName);
        if (attrVal == null || attrVal === '') return true;
        return attrVal.toLowerCase().indexOf(f.value) !== -1;
    });

    if (!matchesSelects) return false;

    return filters.textTerms.every(function (term) {
        return rowText.indexOf(term) !== -1;
    });
}

function renderPaginationState() {
    var table = document.querySelector('#pageContent .table-container table');
    var paginationEl = document.querySelector('#pageContent .pagination');
    if (!table) return;

    if (!paginationEl) {
        Array.from(table.querySelectorAll('tbody tr')).forEach(function (row) {
            row.style.display = row.dataset.filteredOut === '1' ? 'none' : '';
        });
        return;
    }

    var perPage = parseInt(paginationEl.dataset.perPage || '10', 10);
    if (!perPage || perPage < 1) perPage = 10;

    var allRows = Array.from(table.querySelectorAll('tbody tr'));
    var visibleRows = allRows.filter(function (row) { return row.dataset.filteredOut !== '1'; });
    var pages = Math.max(1, Math.ceil(visibleRows.length / perPage));
    var currentPage = parseInt(paginationEl.dataset.currentPage || '1', 10);
    if (!currentPage || currentPage < 1) currentPage = 1;
    if (currentPage > pages) currentPage = pages;
    paginationEl.dataset.currentPage = String(currentPage);

    allRows.forEach(function (row) { row.style.display = 'none'; });
    var from = (currentPage - 1) * perPage;
    var to = from + perPage;
    visibleRows.slice(from, to).forEach(function (row) { row.style.display = ''; });

    var info = paginationEl.querySelector('.pagination-info');
    if (info) info.textContent = 'صفحة ' + currentPage + ' من ' + pages + ' عدد العناصر: ' + visibleRows.length;

    var btns = paginationEl.querySelector('.pagination-btns');
    if (!btns) return;
    var controls = '';
    if (pages > 1) controls += '<button class="page-btn" data-role="prev">\u2039</button>';
    for (var i = pages; i >= 1; i--) {
        controls += '<button class="page-btn' + (i === currentPage ? ' active' : '') + '" data-page="' + i + '">' + i + '</button>';
    }
    if (pages > 1) controls += '<button class="page-btn" data-role="next">\u203A</button>';
    btns.innerHTML = controls;
}

function handlePaginationClick(btn) {
    var paginationEl = btn.closest('.pagination');
    if (!paginationEl) return;
    var currentPage = parseInt(paginationEl.dataset.currentPage || '1', 10);
    var maxPageBtn = paginationEl.querySelector('.page-btn[data-page]');
    var maxPage = maxPageBtn ? parseInt(maxPageBtn.getAttribute('data-page'), 10) : 1;
    if (!currentPage || currentPage < 1) currentPage = 1;
    if (!maxPage || maxPage < 1) maxPage = 1;

    if (btn.dataset.role === 'prev') currentPage = Math.max(1, currentPage - 1);
    else if (btn.dataset.role === 'next') currentPage = Math.min(maxPage, currentPage + 1);
    else if (btn.dataset.page) currentPage = parseInt(btn.dataset.page, 10) || 1;

    paginationEl.dataset.currentPage = String(currentPage);
    renderPaginationState();
}

// Filter options from live data
function getFilterOptions(key) {
    var opts = { 'gender': ['الكل', 'ذكر', 'أنثى'], 'status': ['الكل', 'فعال', 'غير فعال', 'مجمد'], 'hasDebt': ['الكل', 'نعم', 'لا'], 'todayAttend': ['الكل', 'نعم', 'لا'], 'priceSame': ['الكل', 'نعم', 'لا'], 'duplication': ['الكل', 'بدون تكرار', 'مكرر'], 'hasPhone': ['الكل', 'نعم', 'لا'], 'howKnow': ['الكل', 'إنستغرام', 'صديق', 'إعلان', 'أخرى'], 'payType': ['الكل', 'نقدي', 'كليك', 'تحويل بنكي'], 'moveType': ['الكل', 'دائن', 'مدين'], 'bank': ['الكل', 'بنك القاهرة عمان', 'البنك العربي', 'بنك الإسكان'], 'source': ['الكل', 'إشتراك', 'مبيعات'], 'shiftType': ['الكل', 'دوام كامل', 'دوام جزئي'], 'role': ['الكل', 'مدير', 'موظف'], 'subStatus': ['الكل', 'فعال', 'منتهي', 'مجمد'] };
    if (key === 'subscriber') { var names = ['الكل']; DATA.subscribers.forEach(function (s) { names.push(s.name) }); return names; }
    if (key === 'employee') { var names = ['الكل']; DATA.employees.forEach(function (e) { names.push(e.name) }); return names; }
    if (key === 'membership') { var names = ['الكل']; DATA.membershipTypes.forEach(function (m) { names.push(m.name) }); return names; }
    if (key === 'expenseCategory') { var cats = ['الكل']; var seen = {}; DATA.expenses.forEach(function (e) { if (!seen[e.category]) { seen[e.category] = 1; cats.push(e.category) } }); return cats; }
    if (key === 'salesType') return ['الكل', 'يومي', 'شهري', 'سنوي'];
    if (key === 'job') { var jobs = ['الكل', 'مدرب', 'موظف استقبال', 'مدير', 'فني صيانة']; return jobs; }
    return opts[key] || ['الكل'];
}

function filterBar(fields) {
    var cls = fields.length <= 3 ? 'filter-grid filter-grid-3' : 'filter-grid';
    var html = '<div class="' + cls + '">';
    fields.forEach(function (f) {
        if (f.type === 'select') {
            var options = getFilterOptions(f.optKey || '');
            html += '<select class="filter-select" data-filter="' + (f.optKey || '') + '">';
            options.forEach(function (o, i) { html += '<option value="' + esc(o) + '"' + (i === 0 ? ' selected' : '') + '>' + esc(i === 0 && f.placeholder ? f.placeholder : o) + '</option>'; });
            html += '</select>';
        } else if (f.type === 'date') {
            html += '<input type="date" class="filter-input" data-filter="date" />';
        } else {
            html += '<input type="text" class="filter-input" data-filter="' + esc(f.optKey || 'search') + '" placeholder="' + esc(f.placeholder) + '" />';
        }
    });
    return html + '</div>';
}

// ============= MODAL SYSTEM =============
function openModal(title, bodyHtml, footerHtml) {
    var c = document.getElementById('modalContainer');
    c.innerHTML = '<div class="modal-overlay" id="modalOverlay"><div class="modal-box"><div class="modal-header"><h3>' + title + '</h3><button class="modal-close" id="modalCloseBtn">&times;</button></div><div class="modal-body">' + bodyHtml + '</div>' + (footerHtml ? '<div class="modal-footer">' + footerHtml + '</div>' : '') + '</div></div>';
    document.getElementById('modalCloseBtn').onclick = closeModal;
    document.getElementById('modalOverlay').addEventListener('click', function (e) { if (e.target === this) closeModal() });
}
function closeModal() { document.getElementById('modalContainer').innerHTML = ''; }

function showToast(msg, type) {
    var t = document.getElementById('toast'); t.textContent = msg; t.className = 'toast ' + (type || '') + ' show';
    setTimeout(function () { t.classList.remove('show') }, 2500);
}

// ============= MODAL FORMS =============
function openAddSubscriberModal() {
    var membOpts = ''; DATA.membershipTypes.forEach(function (m) { membOpts += '<option value="' + m.id + '">' + esc(m.name) + ' (' + m.price.toFixed(2) + ' د.أ)</option>'; });
    var body = '<div class="form-row"><div class="form-group"><label>الاسم الكامل</label><input class="form-control" id="mf_name" required /></div><div class="form-group"><label>رقم الهاتف</label><input class="form-control" id="mf_phone" /></div></div>';
    body += '<div class="form-row"><div class="form-group"><label>الجنس</label><select class="form-control" id="mf_gender"><option>أنثى</option><option>ذكر</option></select></div><div class="form-group"><label>العنوان</label><input class="form-control" id="mf_addr" value="مز" /></div></div>';
    body += '<div class="form-group"><label>العضوية</label><select class="form-control" id="mf_membership">' + membOpts + '</select></div>';
    body += '<div class="form-row"><div class="form-group"><label>من تاريخ</label><input type="date" class="form-control" id="mf_from" value="' + new Date().toISOString().split('T')[0] + '" /></div><div class="form-group"><label>إلى تاريخ</label><input type="date" class="form-control" id="mf_to" /></div></div>';
    body += '<div class="form-row"><div class="form-group"><label>المبلغ</label><input type="number" class="form-control" id="mf_fee" /></div><div class="form-group"><label>المبلغ المدفوع</label><input type="number" class="form-control" id="mf_paid" value="0" /></div></div>';
    var footer = '<button class="btn-save" id="mf_save">حفظ</button><button class="btn-cancel" onclick="closeModal()">إلغاء</button>';
    openModal('إضافة مشترك واشتراك', body, footer);
    document.getElementById('mf_save').onclick = function () {
        var name = document.getElementById('mf_name').value.trim();
        if (!name) { showToast('يرجى إدخال الاسم', 'error'); return; }
        API.addSubscriber({ name: name, phone: document.getElementById('mf_phone').value, gender: document.getElementById('mf_gender').value, addr: document.getElementById('mf_addr').value }).then(function () {
            showToast('تم إضافة المشترك بنجاح', 'success'); closeModal(); navigate(state.currentPage);
        });
    };
}

function openRenewModal() {
    var subOpts = ''; DATA.subscribers.forEach(function (s) { subOpts += '<option value="' + s.id + '">' + esc(s.name) + ' (' + s.id + ')</option>'; });
    var membOpts = ''; DATA.membershipTypes.forEach(function (m) { membOpts += '<option value="' + m.id + '">' + esc(m.name) + ' (' + m.price.toFixed(2) + ' د.أ)</option>'; });
    var body = '<div class="form-group"><label>إختر المشترك</label><select class="form-control" id="rf_sub">' + subOpts + '</select></div>';
    body += '<div class="form-group"><label>العضوية</label><select class="form-control" id="rf_memb">' + membOpts + '</select></div>';
    body += '<div class="form-row"><div class="form-group"><label>من تاريخ</label><input type="date" class="form-control" id="rf_from" value="' + new Date().toISOString().split('T')[0] + '" /></div><div class="form-group"><label>إلى تاريخ</label><input type="date" class="form-control" id="rf_to" /></div></div>';
    body += '<div class="form-row"><div class="form-group"><label>المبلغ</label><input type="number" class="form-control" id="rf_fee" /></div><div class="form-group"><label>المبلغ المدفوع</label><input type="number" class="form-control" id="rf_paid" value="0" /></div></div>';
    var footer = '<button class="btn-save" id="rf_save">تجديد</button><button class="btn-cancel" onclick="closeModal()">إلغاء</button>';
    openModal('تجديد الاشتراك', body, footer);
    document.getElementById('rf_save').onclick = function () {
        API.renewSubscription({ subId: document.getElementById('rf_sub').value, membId: document.getElementById('rf_memb').value, from: document.getElementById('rf_from').value, to: document.getElementById('rf_to').value, fee: document.getElementById('rf_fee').value, paid: document.getElementById('rf_paid').value }).then(function () {
            showToast('تم تجديد الاشتراك بنجاح', 'success'); closeModal(); navigate(state.currentPage);
        });
    };
}

function openDeleteConfirm(msg, onConfirm) {
    var body = '<p style="font-size:0.9rem;text-align:center;padding:0.5rem 0">' + msg + '</p>';
    var footer = '<button class="btn-danger" id="dc_yes">نعم، حذف</button><button class="btn-cancel" onclick="closeModal()">إلغاء</button>';
    openModal('تأكيد الحذف', body, footer);
    document.getElementById('dc_yes').onclick = function () { onConfirm(); closeModal(); };
}

function openInfoModal(title, data) {
    var body = '<div class="info-grid">';
    for (var key in data) { body += '<div class="info-item"><div class="info-label">' + esc(key) + '</div><div class="info-value">' + esc(data[key]) + '</div></div>'; }
    body += '</div>';
    openModal(title, body, '<button class="btn-cancel" onclick="closeModal()">إغلاق</button>');
}

function openEditSubscriberModal(sub) {
    var body = '<div class="form-row"><div class="form-group"><label>الاسم</label><input class="form-control" id="ef_name" value="' + esc(sub.name) + '" /></div><div class="form-group"><label>الهاتف</label><input class="form-control" id="ef_phone" value="' + esc(sub.phone) + '" /></div></div>';
    body += '<div class="form-row"><div class="form-group"><label>العنوان</label><input class="form-control" id="ef_addr" value="' + esc(sub.addr) + '" /></div><div class="form-group"><label>الحالة</label><select class="form-control" id="ef_status"><option' + (sub.status === 'فعال' ? ' selected' : '') + '>فعال</option><option' + (sub.status === 'غير فعال' ? ' selected' : '') + '>غير فعال</option><option' + (sub.status === 'مجمد' ? ' selected' : '') + '>مجمد</option></select></div></div>';
    var footer = '<button class="btn-save" id="ef_save">حفظ التعديلات</button><button class="btn-cancel" onclick="closeModal()">إلغاء</button>';
    openModal('تعديل المشترك - ' + sub.name, body, footer);
    document.getElementById('ef_save').onclick = function () {
        API.updateSubscriber(sub.id, { name: document.getElementById('ef_name').value, phone: document.getElementById('ef_phone').value, addr: document.getElementById('ef_addr').value, status: document.getElementById('ef_status').value }).then(function () {
            showToast('تم التعديل بنجاح', 'success'); closeModal(); navigate(state.currentPage);
        });
    };
}

function openAddExpenseModal() {
    var catOpts = ''; var cats = getFilterOptions('expenseCategory'); cats.forEach(function (c, i) { if (i > 0) catOpts += '<option>' + esc(c) + '</option>'; }); catOpts += '<option>أخرى</option>';
    var body = '<div class="form-group"><label>اسم المصروف</label><input class="form-control" id="xf_name" /></div>';
    body += '<div class="form-row"><div class="form-group"><label>المبلغ</label><input type="number" class="form-control" id="xf_amount" /></div><div class="form-group"><label>التاريخ</label><input type="date" class="form-control" id="xf_date" value="' + new Date().toISOString().split('T')[0] + '" /></div></div>';
    body += '<div class="form-group"><label>الفئة</label><select class="form-control" id="xf_cat">' + catOpts + '</select></div>';
    var footer = '<button class="btn-save" id="xf_save">حفظ</button><button class="btn-cancel" onclick="closeModal()">إلغاء</button>';
    openModal('إضافة مصروف جديد', body, footer);
    document.getElementById('xf_save').onclick = function () {
        var n = document.getElementById('xf_name').value.trim(); if (!n) { showToast('يرجى إدخال الاسم', 'error'); return; }
        API.addExpense({ name: n, amount: document.getElementById('xf_amount').value, date: document.getElementById('xf_date').value, category: document.getElementById('xf_cat').value }).then(function () {
            showToast('تم إضافة المصروف', 'success'); closeModal(); navigate(state.currentPage);
        });
    };
}

function openAddEmployeeModal() {
    var body = '<div class="form-row"><div class="form-group"><label>الاسم الكامل</label><input class="form-control" id="empf_name" /></div><div class="form-group"><label>رقم الهاتف</label><input class="form-control" id="empf_phone" /></div></div>';
    body += '<div class="form-group"><label>البريد الإلكتروني</label><input type="email" class="form-control" id="empf_email" /></div>';
    body += '<div class="form-row"><div class="form-group"><label>الدور</label><select class="form-control" id="empf_role"><option>موظف</option><option>مدير</option></select></div><div class="form-group"><label>نوع الدوام</label><select class="form-control" id="empf_shift"><option>دوام كامل</option><option>دوام جزئي</option></select></div></div>';
    var footer = '<button class="btn-save" id="empf_save">حفظ</button><button class="btn-cancel" onclick="closeModal()">إلغاء</button>';
    openModal('إضافة موظف جديد', body, footer);
    document.getElementById('empf_save').onclick = function () {
        var n = document.getElementById('empf_name').value.trim(); if (!n) { showToast('يرجى إدخال الاسم', 'error'); return; }
        API.addEmployee({ name: n, phone: document.getElementById('empf_phone').value, email: document.getElementById('empf_email').value, role: document.getElementById('empf_role').value, shiftType: document.getElementById('empf_shift').value }).then(function () {
            showToast('تم إضافة الموظف', 'success'); closeModal(); navigate(state.currentPage);
        });
    };
}

function openAddMembershipModal() {
    var body = '<div class="form-group"><label>اسم العضوية</label><input class="form-control" id="mbf_name" /></div>';
    body += '<div class="form-row"><div class="form-group"><label>السعر</label><input type="number" class="form-control" id="mbf_price" /></div><div class="form-group"><label>عدد الأشهر</label><input type="number" class="form-control" id="mbf_months" value="1" /></div></div>';
    body += '<div class="form-row"><div class="form-group"><label>من تاريخ النشر</label><input type="date" class="form-control" id="mbf_from" value="' + new Date().toISOString().split('T')[0] + '" /></div><div class="form-group"><label>الى تاريخ النشر</label><input type="date" class="form-control" id="mbf_to" value="2030-12-31" /></div></div>';
    var footer = '<button class="btn-save" id="mbf_save">حفظ</button><button class="btn-cancel" onclick="closeModal()">إلغاء</button>';
    openModal('إضافة عضوية جديدة', body, footer);
    document.getElementById('mbf_save').onclick = function () {
        var n = document.getElementById('mbf_name').value.trim(); if (!n) { showToast('يرجى إدخال الاسم', 'error'); return; }
        API.addMembership({ name: n, price: document.getElementById('mbf_price').value, months: document.getElementById('mbf_months').value, from: document.getElementById('mbf_from').value, to: document.getElementById('mbf_to').value }).then(function () {
            showToast('تم إضافة العضوية', 'success'); closeModal(); navigate(state.currentPage);
        });
    };
}

function openAddCheckinModal() {
    var subOpts = ''; DATA.subscribers.forEach(function (s) { subOpts += '<option value="' + s.id + '">' + esc(s.name) + '</option>'; });
    var membOpts = ''; DATA.membershipTypes.forEach(function (m) { membOpts += '<option value="' + m.id + '">' + esc(m.name) + '</option>'; });
    var body = '<div class="form-group"><label>إختر المشترك</label><select class="form-control" id="cf_sub">' + subOpts + '</select></div>';
    body += '<div class="form-group"><label>العضوية</label><select class="form-control" id="cf_memb">' + membOpts + '</select></div>';
    var footer = '<button class="btn-save" id="cf_save">تسجيل الدخول</button><button class="btn-cancel" onclick="closeModal()">إلغاء</button>';
    openModal('إضافة دخول مشترك جديد', body, footer);
    document.getElementById('cf_save').onclick = function () {
        var subEl = document.getElementById('cf_sub'); var membEl = document.getElementById('cf_memb');
        API.addCheckin({ name: subEl.options[subEl.selectedIndex].text, membership: membEl.options[membEl.selectedIndex].text }).then(function () {
            showToast('تم تسجيل الدخول', 'success'); closeModal(); navigate(state.currentPage);
        });
    };
}

function openAddRoleModal() {
    var body = '<div class="form-group"><label>اسم الدور</label><input class="form-control" id="rlf_name" /></div>';
    body += '<div class="form-group"><label>الوصف</label><input class="form-control" id="rlf_desc" /></div>';
    var footer = '<button class="btn-save" id="rlf_save">حفظ</button><button class="btn-cancel" onclick="closeModal()">إلغاء</button>';
    openModal('إضافة دور جديد', body, footer);
    document.getElementById('rlf_save').onclick = function () { showToast('تم إضافة الدور', 'success'); closeModal(); };
}

// CSV export
function exportTableCSV() {
    var table = document.querySelector('#pageContent table'); if (!table) return;
    var csv = ''; var rows = table.querySelectorAll('tr');
    rows.forEach(function (r) { var cols = r.querySelectorAll('th,td'); var row = []; cols.forEach(function (c) { row.push('"' + c.textContent.replace(/"/g, '""') + '"') }); csv += row.join(',') + '\n' });
    var blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' }); var link = document.createElement('a'); link.href = URL.createObjectURL(blob); link.download = 'export.csv'; link.click();
}


// ============= PAGE RENDERERS =============
function renderHome() {
    var m = DATA.memberships, v = DATA.visits;
    var html = '<h2 class="page-title">الصفحة الرئيسية</h2><div class="stats-grid">';
    html += '<div class="stat-card stat-green"><div class="stat-info"><div class="stat-value">' + (m.length + v.length) + '</div><div class="stat-label">المشتركين الفعالين</div></div><div class="stat-icon">✔</div></div>';
    html += '<div class="stat-card stat-yellow"><div class="stat-info"><div class="stat-value">38</div><div class="stat-label">الإشتراكات</div></div><div class="stat-icon">🔔</div></div>';
    html += '<div class="stat-card" style="background:#F87171"><div class="stat-info"><div class="stat-value">32</div><div class="stat-label">المشتركين</div></div><div class="stat-icon">👤</div></div>';
    html += '<div class="stat-card" style="background:#1E1E1E"><div class="stat-info"><div class="stat-value">' + DATA.employees.length + '</div><div class="stat-label">الموظفين</div></div><div class="stat-icon">👤</div></div>';
    html += '</div><div class="stats-grid">';
    html += '<div class="stat-card stat-yellow"><div class="stat-info"><div class="stat-value">72.00</div><div class="stat-label">الميزانية</div></div><div class="stat-icon">⚖</div></div>';
    html += '<div class="stat-card stat-green"><div class="stat-info"><div class="stat-value">279.00</div><div class="stat-label">المصاريف</div></div><div class="stat-icon">ⓘ</div></div>';
    html += '<div class="stat-card stat-teal"><div class="stat-info"><div class="stat-value">5</div><div class="stat-label">زيارات المشتركين اليوم</div></div><div class="stat-icon">⏱</div></div>';
    html += '<div class="stat-card stat-orange"><div class="stat-info"><div class="stat-value">45.00</div><div class="stat-label">ديون المشتركين</div></div><div class="stat-icon">ⓘ</div></div>';
    html += '</div>';
    html += '<div class="table-container"><div class="table-title">الإشتراكات التي قاربت على الإنتهاء</div><div class="table-wrap"><table><thead><tr><th>#</th><th>الاسم</th><th>الهاتف</th><th>من تاريخ</th><th>إلى تاريخ</th><th>سعر الإشتراك</th><th>المبلغ المدفوع</th><th>عدد الزيارات المتبقية</th></tr></thead><tbody>';
    m.forEach(function (r, i) { html += '<tr><td>' + (i + 1) + '</td><td>' + esc(r.name) + '</td><td>' + esc(r.phone) + '</td><td>' + r.from + '</td><td>' + r.to + '</td><td>' + r.fee.toFixed(2) + '</td><td>' + r.paid.toFixed(2) + '</td><td></td></tr>' });
    html += '</tbody></table></div></div>';
    html += '<div class="table-container"><div class="table-title">الإشتراكات (الزيارات) التي قاربت على الإنتهاء</div><div class="table-wrap"><table><thead><tr><th>#</th><th>الاسم</th><th>الهاتف</th><th>من تاريخ</th><th>إلى تاريخ</th><th>سعر الإشتراك</th><th>المبلغ المدفوع</th><th>عدد الزيارات المتبقية</th></tr></thead><tbody>';
    v.forEach(function (r, i) { html += '<tr><td>' + (i + 1) + '</td><td>' + esc(r.name) + '</td><td>' + esc(r.phone) + '</td><td>' + r.from + '</td><td>' + r.to + '</td><td>' + r.fee.toFixed(2) + '</td><td>' + r.paid.toFixed(2) + '</td><td><span class="badge-green-indicator">\u2193' + r.left + '</span></td></tr>' });
    html += '</tbody></table></div></div>';
    return html;
}

function renderSubscribersOverview() {
    var html = '<h2 class="page-title">نظرة عامة</h2><div class="stats-grid">';
    html += '<div class="stat-card" style="background:#1E1E1E"><div class="stat-info"><div class="stat-value">32</div><div class="stat-label">المشتركين</div></div><div class="stat-icon">👤</div></div>';
    html += '<div class="stat-card stat-yellow"><div class="stat-info"><div class="stat-value">38</div><div class="stat-label">الإشتراكات</div></div><div class="stat-icon">🔔</div></div>';
    html += '<div class="stat-card stat-green"><div class="stat-info"><div class="stat-value">31</div><div class="stat-label">المشتركين الفعالين</div></div><div class="stat-icon">✔</div></div>';
    html += '<div class="stat-card stat-yellow"><div class="stat-info"><div class="stat-value">1</div><div class="stat-label">المشتركين الغير فعالين</div></div><div class="stat-icon">\u2298</div></div>';
    html += '</div><div class="stats-grid" style="grid-template-columns:repeat(3,1fr)">';
    html += '<div class="stat-card stat-teal"><div class="stat-info"><div class="stat-value">5</div><div class="stat-label">زيارات المشتركين اليوم</div></div><div class="stat-icon">⏱</div></div>';
    html += '<div class="stat-card stat-orange"><div class="stat-info"><div class="stat-value">45.00</div><div class="stat-label">ديون الاشتراكات</div></div><div class="stat-icon">ⓘ</div></div>';
    html += '<div class="stat-card" style="background:#F97316"><div class="stat-info"><div class="stat-value">451.00</div><div class="stat-label">الاشتراكات</div></div><div class="stat-icon">ⓘ</div></div>';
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

function renderSubscribersList() {
    var html = '<h2 class="page-title">المشتركين</h2><div class="filter-container">';
    html += filterBar([{ type: 'select', placeholder: 'إختر الجنس', optKey: 'gender' }, { type: 'select', placeholder: 'لديه رقم هاتف؟', optKey: 'hasPhone' }, { type: 'select', placeholder: 'كيف تعرفت علينا؟', optKey: 'howKnow' }, { type: 'select', placeholder: 'فحص التكرار', optKey: 'duplication' }, { type: 'select', placeholder: 'إختر الوظيفة', optKey: 'job' }, { type: 'select', placeholder: 'الموظف المسؤول', optKey: 'employee' }, { type: 'select', placeholder: 'حالة المشترك', optKey: 'status' }]);
    html += '<div class="filter-actions"><button class="search-btn" onclick="handleFilter()">بحث</button><input type="text" class="filter-input" style="max-width:200px" placeholder="إبحث عن ..." id="subSearchInput" /></div></div>';
    html += '<div style="margin-bottom:0.8rem;text-align:left"><button class="add-new-btn" onclick="openAddSubscriberModal()">إضافة مشترك جديد</button></div>';
    html += '<div class="table-container"><div class="table-wrap"><table><thead><tr><th>رقم المشترك</th><th>الاسم</th><th>رقم الهاتف</th><th>العنوان</th><th>حالة المشترك</th><th>تاريخ الإنضمام</th><th>عدد الاشتراكات</th><th>العمليات</th></tr></thead><tbody>';
    DATA.subscribers.forEach(function (r, i) {
        var cls = i % 2 === 1 ? ' class="row-tinted"' : '';
        var hasPhone = (r.phone && String(r.phone).trim() && String(r.phone).trim() !== '—') ? 'نعم' : 'لا';
        html += '<tr' + cls + ' data-type="subscriber" data-id="' + r.id + '" data-filter-gender="' + esc(r.gender || '') + '" data-filter-status="' + esc(r.status || '') + '" data-filter-subscriber="' + esc(r.name || '') + '" data-filter-hasphone="' + hasPhone + '"><td>' + r.id + '</td><td><a class="name-link" href="#" onclick="event.preventDefault();showSubscriberInfo(' + r.id + ')">' + esc(r.name) + '</a></td><td>' + esc(r.phone) + '</td><td>' + esc(r.addr) + '</td><td>' + esc(r.status) + '</td><td>' + r.date + '</td><td>' + r.subs + '</td><td>' + actionBtns(['delete', 'info', 'edit'], 'data-type="subscriber" data-id="' + r.id + '"') + '</td></tr>';
    });
    html += '</tbody></table></div>' + pagination(1, 32, 10) + '</div>';
    return html;
}

function renderCheckins() {
    var html = '<h2 class="page-title">دخول المشتركين</h2><div class="filter-container">';
    html += filterBar([{ type: 'select', placeholder: 'إختر الجنس', optKey: 'gender' }, { type: 'select', placeholder: 'إختر المشترك', optKey: 'subscriber' }, { type: 'date', placeholder: 'التاريخ' }, { type: 'select', placeholder: 'إختر العضوية', optKey: 'membership' }]);
    html += '<div class="filter-actions"><button class="search-btn" onclick="handleFilter()">بحث</button><input type="text" class="filter-input" style="max-width:200px" placeholder="إبحث عن ..." /></div></div>';
    html += '<div style="margin-bottom:0.8rem;text-align:left"><button class="add-new-btn" onclick="openAddCheckinModal()">إضافة دخول مشترك جديد</button></div>';
    html += '<div class="table-container"><div class="table-wrap"><table><thead><tr><th>الرقم</th><th>إسم المشترك</th><th>تاريخ الدخول</th><th>تاريخ الإشتراك</th><th>العضوية</th><th>حالة المشترك</th><th>العمليات</th></tr></thead><tbody>';
    DATA.checkins.forEach(function (r, i) {
        var cls = i % 2 === 1 ? ' class="row-tinted"' : '';
        var sub = DATA.subscribers.find(function (s) { return s.name === r.name; });
        html += '<tr' + cls + ' data-type="checkin" data-id="' + r.id + '" data-filter-gender="' + esc(sub ? (sub.gender || '') : '') + '" data-filter-subscriber="' + esc(r.name || '') + '" data-filter-membership="' + esc(r.membership || '') + '" data-filter-date="' + esc(r.date || '') + '"><td>' + r.id + '</td><td>' + esc(r.name) + '</td><td>' + r.date + '</td><td>' + r.subDate + '</td><td>' + esc(r.membership) + '</td><td>' + esc(r.status) + '</td><td>' + actionBtns(['delete', 'info', 'edit'], 'data-type="checkin" data-id="' + r.id + '"') + '</td></tr>';
    });
    html += '</tbody></table></div>' + pagination(1, 5, 10) + '</div>';
    return html;
}

function renderAccountingOverview() {
    var html = '<h2 class="page-title">نظرة عامة</h2><div class="stats-grid" style="grid-template-columns:repeat(2,1fr)">';
    html += '<div class="stat-card" style="background:#DC2660"><div class="stat-info"><div class="stat-value">279.00</div><div class="stat-label">المصاريف</div></div><div class="stat-icon">ⓘ</div></div>';
    html += '<div class="stat-card stat-green"><div class="stat-info"><div class="stat-value">5</div><div class="stat-label">العضويات الفعالة</div></div><div class="stat-icon">\uD83D\uDCE2</div></div>';
    html += '</div><div class="year-select-wrapper"><select class="year-select"><option>2026</option></select></div>';
    html += '<div class="charts-grid"><div class="chart-card"><h3>المصاريف لكل شهر</h3><div class="chart-wrapper"><canvas id="expensesMonthChart"></canvas></div></div></div>';
    return html;
}

function renderMemberships() {
    var html = '<h2 class="page-title">العضويات</h2><div class="filter-container"><div class="simple-search"><input type="text" placeholder="إبحث عن ..." /><button class="search-btn" onclick="handleFilter()">بحث</button></div></div>';
    html += '<div style="margin-bottom:0.8rem;text-align:left"><button class="add-new-btn" onclick="openAddMembershipModal()">إضافة عضوية جديدة</button></div>';
    html += '<div class="table-container"><div class="table-wrap"><table><thead><tr><th>#</th><th>الاسم</th><th>السعر</th><th>عدد الأشهر</th><th>الأيام الإضافية</th><th>من تاريخ النشر</th><th>الى تاريخ النشر</th><th>أضيف بتاريخ</th><th>إظهار للمشتركين</th><th>العمليات</th></tr></thead><tbody>';
    DATA.membershipTypes.forEach(function (r, i) {
        var cls = i % 2 === 1 ? ' class="row-tinted"' : '';
        html += '<tr' + cls + ' data-type="membership" data-id="' + r.id + '"><td>' + r.id + '</td><td>' + esc(r.name) + '</td><td>' + r.price.toFixed(2) + '</td><td>' + r.months + '</td><td>' + r.extra + '</td><td>' + r.from + '</td><td>' + r.to + '</td><td>' + r.addDate + '</td><td><span class="status-x">\u2715</span></td><td>' + actionBtns(['delete', 'info', 'edit'], 'data-type="membership" data-id="' + r.id + '"') + '</td></tr>';
    });
    html += '</tbody></table></div>' + pagination(1, 5, 10) + '</div>';
    return html;
}

function renderExpenses() {
    var html = '<h2 class="page-title">المصاريف</h2><div class="filter-container"><div class="simple-search"><input type="text" placeholder="إبحث عن ..." /><button class="search-btn" onclick="handleFilter()">بحث</button></div></div>';
    html += '<div style="margin-bottom:0.8rem;text-align:left"><button class="add-new-btn" onclick="openAddExpenseModal()">إضافة مصروف جديد</button></div>';
    html += '<div class="table-container"><div class="table-wrap"><table><thead><tr><th>الاسم</th><th>المبلغ</th><th>التاريخ</th><th>الفئة</th><th>أضيف بتاريخ</th><th>العمليات</th></tr></thead><tbody>';
    DATA.expenses.forEach(function (r, i) {
        var cls = i % 2 === 1 ? ' class="row-tinted"' : '';
        html += '<tr' + cls + ' data-type="expense" data-idx="' + i + '"><td>' + esc(r.name) + '</td><td>' + r.amount.toFixed(2) + '</td><td>' + r.date + '</td><td>' + esc(r.category) + '</td><td>' + r.addDate + '</td><td>' + actionBtns(['delete', 'info', 'edit'], 'data-type="expense" data-idx="' + i + '"') + '</td></tr>';
    });
    html += '</tbody></table></div>' + pagination(1, 6, 10) + '</div>';
    return html;
}

function renderReportDebts() {
    var html = '<h2 class="page-title">تقرير الديون</h2><div class="filter-container">';
    html += filterBar([{ type: 'select', placeholder: 'إختر الجنس', optKey: 'gender' }, { type: 'select', placeholder: 'إختر المشترك', optKey: 'subscriber' }, { type: 'date', placeholder: 'التاريخ' }, { type: 'text', placeholder: 'إبحث عن' }]);
    html += '<div class="filter-actions"><button class="search-btn" onclick="handleFilter()">بحث</button></div></div>';
    var total = 0; DATA.debts.forEach(function (d) { total += d.amount });
    html += '<div class="summary-row"><span class="summary-red">المبلغ الكلي : ' + total.toFixed(2) + '</span></div>';
    html += '<div style="margin-bottom:0.8rem;text-align:left"><button class="export-btn" onclick="exportTableCSV()">\u2B07 تنزيل ديون المشتركين</button></div>';
    html += '<div class="table-container"><div class="table-wrap"><table><thead><tr><th>إسم المشترك</th><th>العنوان</th><th>إسم الدين</th><th>الدين</th><th>التاريخ</th><th>العمليات</th></tr></thead><tbody>';
    DATA.debts.forEach(function (r, i) { var cls = i % 2 === 1 ? ' class="row-tinted"' : ''; html += '<tr' + cls + '><td>' + esc(r.name) + '</td><td>' + esc(r.addr) + '</td><td>' + esc(r.type) + '</td><td>' + r.amount.toFixed(2) + '</td><td>' + r.date + '</td><td>' + actionBtns(['excel']) + '</td></tr>' });
    html += '</tbody></table></div></div>';
    return html;
}

function renderReportSales() {
    var html = '<h2 class="page-title">تقرير المبيعات والمصاريف</h2>';
    html += '<div class="export-actions"><button class="print-btn" onclick="window.print()"><span class="export-icon">⎙</span> طباعة</button><button class="excel-btn" onclick="exportTableCSV()"><span class="export-icon">⇩</span> Excel</button></div>';
    html += '<div class="filter-container">';
    html += filterBar([{ type: 'select', placeholder: 'إختر الخيارات', optKey: 'salesType' }, { type: 'select', placeholder: 'الفئة', optKey: 'expenseCategory' }, { type: 'select', placeholder: 'إختر النوع', optKey: 'moveType' }, { type: 'date', placeholder: 'التاريخ' }]);
    html += '<div class="filter-actions"><button class="search-btn" onclick="handleFilter()">بحث</button><input type="text" class="filter-input" style="max-width:200px" placeholder="إبحث عن ..." /></div></div>';
    html += '<div class="summary-row"><span class="summary-red">المبيعات : 0.00</span> | <span>المصاريف : 41.00</span> | <span>التحسينات : 0.00</span> | <span class="summary-red">صافي الربح : -41.00</span></div>';
    html += '<div class="table-container"><div class="table-wrap"><table><thead><tr><th>الاسم</th><th>المبلغ</th><th>الفئة</th><th>النوع</th><th>مصروف / قبيع</th><th>أضيف عن طريق</th><th>أضيف بتاريخ</th></tr></thead><tbody>';
    html += '<tr><td>دامبلز</td><td>41.00</td><td>صيانة</td><td>يومي</td><td>مصروف</td><td>salamalyounis09@gmail.com</td><td>2026-04-01</td></tr>';
    html += '</tbody></table></div>' + pagination(1, 1, 10) + '</div>';
    return html;
}

function renderReportSalaries() {
    var html = '<h2 class="page-title">تقرير رواتب الموظفين</h2>';
    html += '<div class="export-actions"><button class="print-btn" onclick="window.print()"><span class="export-icon">⎙</span> طباعة</button><button class="excel-btn" onclick="exportTableCSV()"><span class="export-icon">⇩</span> Excel</button></div>';
    html += '<div class="filter-container">';
    html += filterBar([{ type: 'select', placeholder: 'إختر الجنس', optKey: 'gender' }, { type: 'select', placeholder: 'إختر الموظف', optKey: 'employee' }, { type: 'date', placeholder: 'التاريخ' }]);
    html += '<div class="filter-actions"><button class="search-btn" onclick="handleFilter()">بحث</button></div></div>';
    html += '<div class="summary-row"><span>المجموع : 0.00</span></div>';
    html += '<div class="table-container"><div class="table-wrap"><table><thead><tr><th>الموظف</th><th>العنوان</th><th>المبلغ</th><th>الراتب</th><th>التاريخ</th><th>أضيف عن طريق</th></tr></thead><tbody><tr><td colspan="6" style="padding:2rem;color:#999">لا توجد بيانات</td></tr></tbody></table></div></div>';
    return html;
}

function renderReportPayments() {
    var html = '<h2 class="page-title">تقرير الدفعات</h2><div class="filter-container">';
    html += filterBar([{ type: 'select', placeholder: 'إختر المشترك', optKey: 'subscriber' }, { type: 'date', placeholder: 'تاريخ الدفعة' }, { type: 'select', placeholder: 'إختر نوع الدفعة', optKey: 'payType' }, { type: 'select', placeholder: 'إختر البنك', optKey: 'bank' }]);
    html += filterBar([{ type: 'select', placeholder: 'إختر نوع الحركة', optKey: 'moveType' }, { type: 'select', placeholder: 'إختر الموظف', optKey: 'employee' }, { type: 'select', placeholder: 'المصدر', optKey: 'source' }, { type: 'text', placeholder: 'إبحث عن ...' }]);
    html += '<div class="filter-actions"><button class="search-btn" onclick="handleFilter()">بحث</button></div></div>';
    html += '<div class="summary-row"><span>دائن : 486.00</span> | <span>مدين : 0.00</span> | <span class="summary-blue">المجموع : 486.00</span></div>';
    html += '<div class="table-container"><div class="table-wrap"><table><thead><tr><th>رقم الدفعة</th><th>إسم المشترك</th><th>معرف المصدر</th><th>المصدر</th><th>الوصف</th><th>المبلغ</th><th>نوع الدفعة</th><th>تاريخ الدفعة</th><th>أضيف عن طريق</th><th>العمليات</th></tr></thead><tbody>';
    DATA.payments.forEach(function (r, i) { var cls = i % 2 === 1 ? ' class="row-tinted"' : ''; html += '<tr' + cls + '><td>' + r.id + '</td><td>' + esc(r.name) + '</td><td>' + r.subId + '</td><td>' + esc(r.source) + '</td><td>' + r.desc + '</td><td>' + r.amount.toFixed(2) + '</td><td>' + esc(r.type) + '</td><td>' + r.date + '</td><td>' + esc(r.by) + '</td><td>' + actionBtns(['print']) + '</td></tr>' });
    html += '</tbody></table></div>' + pagination(1, 34, 10) + '</div>';
    return html;
}

function renderReportBudget() {
    var html = '<h2 class="page-title">تقرير الميزانية</h2>';
    html += '<div class="export-actions"><button class="print-btn" onclick="window.print()"><span class="export-icon">⎙</span> طباعة</button><button class="excel-btn" onclick="exportTableCSV()"><span class="export-icon">⇩</span> Excel</button></div>';
    html += '<div class="filter-container"><div class="filter-actions"><input type="date" class="filter-input" style="max-width:250px" /><button class="search-btn" onclick="handleFilter()">بحث</button></div></div>';
    html += '<div class="table-container"><div class="table-wrap"><table><thead><tr><th>العنوان</th><th>المبلغ</th></tr></thead><tbody>';
    html += '<tr><td>مجموع المدفوعات</td><td>20.00</td></tr><tr><td>مجموع قيمة الإشتراكات</td><td>70.00</td></tr>';
    html += '<tr class="budget-row-green"><td>الإشتراكات</td><td>50.00</td></tr><tr class="budget-row-orange"><td>ديون الإشتراكات</td><td>20.00</td></tr>';
    html += '<tr class="budget-row-red"><td>المصاريف</td><td>41.00</td></tr><tr class="budget-row-orange"><td>رواتب الموظفين</td><td>0.00</td></tr>';
    html += '<tr class="budget-row-magenta"><td>مجموع المصاريف</td><td>41.00</td></tr><tr class="budget-row-purple"><td>الميزانية</td><td>9.00</td></tr>';
    html += '<tr><td>صافي النقد</td><td>-21.00</td></tr></tbody></table></div></div>';
    return html;
}

function renderReportSubscribers() {
    var html = '<h2 class="page-title">المشتركين الفعالين</h2><div class="filter-container">';
    html += filterBar([{ type: 'select', placeholder: 'إختر الجنس', optKey: 'gender' }, { type: 'select', placeholder: 'إختر المشترك', optKey: 'subscriber' }, { type: 'text', placeholder: 'إبحث عن ...' }, { type: 'select', placeholder: 'هل عليه دين؟', optKey: 'hasDebt' }]);
    html += filterBar([{ type: 'date', placeholder: 'تاريخ الميلاد' }, { type: 'select', placeholder: 'هل حضر اليوم؟', optKey: 'todayAttend' }, { type: 'select', placeholder: 'العضوية', optKey: 'membership' }]);
    html += '<div class="filter-actions"><button class="search-btn" onclick="handleFilter()">بحث</button></div></div>';
    html += '<div class="table-container"><div class="table-wrap"><table><thead><tr><th>إسم المشترك</th><th>رقم الهاتف</th><th>العنوان</th><th>تاريخ الميلاد</th><th>عدد الاشتراكات</th><th>الدين</th><th>تاريخ اخر إشترك</th><th>العضوية</th><th>العمليات</th></tr></thead><tbody>';
    DATA.subscribers.slice(0, 10).forEach(function (r, i) { var cls = i % 2 === 1 ? ' class="row-tinted"' : ''; html += '<tr' + cls + ' data-filter-gender="' + esc(r.gender || '') + '" data-filter-subscriber="' + esc(r.name || '') + '" data-filter-membership="اشتراك يومي" data-filter-hasdebt="لا" data-filter-todayattend="لا"><td>' + esc(r.name) + '</td><td>' + esc(r.phone) + '</td><td>' + esc(r.addr) + '</td><td>1999-07-12</td><td>1</td><td>0.00</td><td>2026-04-01</td><td>اشتراك يومي</td><td>' + actionBtns(['excel']) + '</td></tr>' });
    html += '</tbody></table></div>' + pagination(1, 31, 10) + '</div>';
    return html;
}

function renderReportMemberships() {
    var html = '<h2 class="page-title">تقرير العضويات</h2><div class="filter-container">';
    html += filterBar([{ type: 'select', placeholder: 'إختر الجنس', optKey: 'gender' }, { type: 'select', placeholder: 'إختر المشترك', optKey: 'subscriber' }, { type: 'select', placeholder: 'إختر العضوية', optKey: 'membership' }, { type: 'select', placeholder: 'حالة الإشتراك', optKey: 'subStatus' }]);
    html += filterBar([{ type: 'date', placeholder: 'التاريخ' }, { type: 'select', placeholder: 'سعر الاشتراك = سعر العضوية؟', optKey: 'priceSame' }]);
    html += '<div class="filter-actions"><button class="search-btn" onclick="handleFilter()">بحث</button></div></div>';
    html += '<div class="summary-row"><span class="summary-green">سعر العضوية : 85.00</span> | <span class="summary-blue">سعر الاشتراك : 60.00</span> | <span class="summary-green">المبلغ المدفوع : 40.00</span> | <span class="summary-red">المبلغ المتبقي : 20.00</span></div>';
    html += '<div class="table-container"><div class="table-wrap"><table><thead><tr><th>إسم المشترك</th><th>إسم العضوية</th><th>سعر العضوية</th><th>سعر الإشتراك</th><th>المبلغ المدفوع</th><th>تاريخ الإشتراك</th></tr></thead><tbody>';
    var subs = [{ n: 'رغدا العيسمي', m: 'اشتاك يومي + حديد سلم', mp: 20, sp: 15, pd: 15, d: '2026-04-06 - 2026-05-05 (20 يوم)' }, { n: 'لورا ابو عاشي', m: 'اشتراك ايروبك + اجهزة', mp: 15, sp: 15, pd: 15, d: '2026-04-05 - 2026-05-04 (12 يوم)' }, { n: 'مرح المغير', m: 'اشتراك ايروبك + اجهزة', mp: 15, sp: 10, pd: 10, d: '2026-04-05 - 2026-05-04 (12 يوم)' }, { n: 'هناله عطا', m: 'اشتراك ايروبك + اجهزة', mp: 15, sp: 15, pd: 0, d: '2026-04-01 - 2026-04-30 (8 يوم)' }, { n: 'محبة حرب', m: 'اشتاك يومي + حديد سلم', mp: 20, sp: 20, pd: 0, d: '2026-04-01 - 2026-04-30 (20 يوم)' }];
    subs.forEach(function (r, i) { var cls = i % 2 === 1 ? ' class="row-tinted"' : ''; html += '<tr' + cls + '><td>' + esc(r.n) + '</td><td>' + esc(r.m) + '</td><td>' + r.mp.toFixed(2) + '</td><td>' + r.sp.toFixed(2) + '</td><td>' + r.pd.toFixed(2) + '</td><td>' + r.d + '</td></tr>' });
    html += '</tbody></table></div>' + pagination(1, 5, 10) + '</div>';
    return html;
}

function renderEmployees() {
    var html = '<h2 class="page-title">الموظفين</h2><div class="filter-container">';
    html += filterBar([{ type: 'select', placeholder: 'إختر الجنس', optKey: 'gender' }, { type: 'select', placeholder: 'إختر نوع الدوام', optKey: 'shiftType' }, { type: 'select', placeholder: 'إختر الدور', optKey: 'role' }, { type: 'text', placeholder: 'إبحث عن' }]);
    html += '<div class="filter-actions"><button class="search-btn" onclick="handleFilter()">بحث</button></div></div>';
    html += '<div style="margin-bottom:0.8rem;text-align:left"><button class="add-new-btn" onclick="openAddEmployeeModal()">إضافة موظف جديد</button></div>';
    html += '<div class="table-container"><div class="table-wrap"><table><thead><tr><th>رقم الموظف</th><th>الاسم</th><th>رقم الهاتف</th><th>البريد الإلكتروني</th><th>أضيف بتاريخ</th><th>آخر دخول</th><th>العمليات</th></tr></thead><tbody>';
    DATA.employees.forEach(function (r, i) { var cls = i % 2 === 1 ? ' class="row-tinted"' : ''; html += '<tr' + cls + ' data-type="employee" data-id="' + r.id + '"><td>' + r.id + '</td><td>' + esc(r.name) + '</td><td>' + esc(r.phone) + '</td><td>' + esc(r.email) + '</td><td>' + r.addDate + '</td><td>' + esc(r.lastLogin) + '</td><td>' + actionBtns(['password', 'delete', 'info', 'edit', 'freeze'], 'data-type="employee" data-id="' + r.id + '"') + '</td></tr>' });
    html += '</tbody></table></div>' + pagination(1, 3, 10) + '</div>';
    return html;
}

function renderRoles() {
    var html = '<h2 class="page-title">الأدوار</h2><div class="simple-search"><input type="text" placeholder="بحث عن ..." /><button class="search-btn" onclick="handleFilter()">بحث</button></div>';
    html += '<div style="margin-bottom:0.8rem;text-align:left"><button class="add-new-btn" onclick="openAddRoleModal()">إضافة دور جديد</button></div>';
    html += '<div class="table-container"><div class="table-wrap"><table><thead><tr><th>الإسم</th><th>الوصف</th><th>العمليات</th></tr></thead><tbody>';
    html += '<tr data-type="role"><td>مدير</td><td>صلاحيات كاملة</td><td>' + actionBtns(['delete', 'info', 'edit'], 'data-type="role"') + '</td></tr>';
    html += '<tr class="row-tinted" data-type="role"><td>موظف</td><td>صلاحيات محدودة</td><td>' + actionBtns(['delete', 'info', 'edit'], 'data-type="role"') + '</td></tr>';
    html += '</tbody></table></div></div>';
    return html;
}

function renderDefinitions() {
    var html = '<h2 class="page-title">التعريفات</h2><div class="simple-search"><input type="text" placeholder="إبحث عن ..." /><button class="search-btn" onclick="handleFilter()">بحث</button></div>';
    html += '<div class="table-container"><div class="table-wrap"><table><thead><tr><th>الكود</th><th>الاسم</th><th>أضيف بتاريخ</th><th>العمليات</th></tr></thead><tbody>';
    DATA.definitions.forEach(function (r, i) { var cls = i % 2 === 1 ? ' class="row-tinted"' : ''; html += '<tr' + cls + ' data-type="definition"><td>' + esc(r.code) + '</td><td>' + esc(r.name) + '</td><td>' + r.addDate + '</td><td>' + actionBtns(['info'], 'data-type="definition"') + '</td></tr>' });
    html += '</tbody></table></div>' + pagination(1, 5, 10) + '</div>';
    return html;
}


// ============= SETTINGS PAGE =============
function renderSettings() {
    var settings = {
        nightMode: localStorage.getItem('setting_nightMode') === 'true',
        gymName: localStorage.getItem('setting_gymName') || 'Step Fitness Gym',
        gymPhone: localStorage.getItem('setting_gymPhone') || '077-000-0000',
        gymAddress: localStorage.getItem('setting_gymAddress') || 'المزار الجنوبي',
        language: localStorage.getItem('setting_language') || 'ar',
        smsEnabled: localStorage.getItem('setting_smsEnabled') !== 'false',
        autoLogout: localStorage.getItem('setting_autoLogout') || '30'
    };
    var html = '<h2 class="page-title">الإعدادات</h2>';

    // Appearance
    html += '<div class="settings-section"><div class="settings-section-title">🎨 المظهر</div>';
    html += '<div class="settings-row"><div><div class="settings-row-label">الوضع الليلي</div><div class="settings-row-desc">تبديل بين الوضع الفاتح والداكن</div></div><div class="settings-row-value"><label class="toggle-switch"><input type="checkbox" id="set_nightMode" ' + (settings.nightMode ? 'checked' : '') + ' onchange="toggleNightMode(this.checked)" /><span class="toggle-slider"></span></label></div></div>';
    html += '<div class="settings-row"><div><div class="settings-row-label">اللغة</div><div class="settings-row-desc">لغة واجهة المستخدم</div></div><div class="settings-row-value"><select class="settings-select" id="set_language" onchange="API.updateSetting(\'language\',this.value);showToast(\'تم تحديث اللغة\',\'success\')"><option value="ar" ' + (settings.language === 'ar' ? 'selected' : '') + '>العربية</option><option value="en" ' + (settings.language === 'en' ? 'selected' : '') + '>English</option></select></div></div>';
    html += '</div>';

    // Gym Info
    html += '<div class="settings-section"><div class="settings-section-title">🏢 معلومات النادي</div>';
    html += '<div class="settings-row"><div><div class="settings-row-label">اسم النادي</div></div><div class="settings-row-value"><input class="settings-input" id="set_gymName" value="' + esc(settings.gymName) + '" onchange="API.updateSetting(\'gymName\',this.value);showToast(\'تم الحفظ\',\'success\')" /></div></div>';
    html += '<div class="settings-row"><div><div class="settings-row-label">رقم الهاتف</div></div><div class="settings-row-value"><input class="settings-input" id="set_gymPhone" value="' + esc(settings.gymPhone) + '" onchange="API.updateSetting(\'gymPhone\',this.value);showToast(\'تم الحفظ\',\'success\')" /></div></div>';
    html += '<div class="settings-row"><div><div class="settings-row-label">العنوان</div></div><div class="settings-row-value"><input class="settings-input" id="set_gymAddress" value="' + esc(settings.gymAddress) + '" onchange="API.updateSetting(\'gymAddress\',this.value);showToast(\'تم الحفظ\',\'success\')" /></div></div>';
    html += '</div>';

    // System
    html += '<div class="settings-section"><div class="settings-section-title">⚙ إعدادات النظام</div>';
    html += '<div class="settings-row"><div><div class="settings-row-label">إرسال SMS</div><div class="settings-row-desc">إرسال رسائل نصية للمشتركين</div></div><div class="settings-row-value"><label class="toggle-switch"><input type="checkbox" id="set_sms" ' + (settings.smsEnabled ? 'checked' : '') + ' onchange="API.updateSetting(\'smsEnabled\',this.checked);showToast(\'تم التحديث\',\'success\')" /><span class="toggle-slider"></span></label></div></div>';
    html += '<div class="settings-row"><div><div class="settings-row-label">تسجيل الخروج التلقائي</div><div class="settings-row-desc">مدة عدم النشاط قبل تسجيل الخروج (بالدقائق)</div></div><div class="settings-row-value"><input type="number" class="settings-input" style="width:80px" id="set_autoLogout" value="' + esc(settings.autoLogout) + '" min="5" max="120" onchange="API.updateSetting(\'autoLogout\',this.value);showToast(\'تم الحفظ\',\'success\')" /></div></div>';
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

function renderReportAccounting() {
    return '<h2 class="page-title">تقارير المحاسبة</h2><p style="color:#999;padding:2rem;text-align:center">إختر أحد التقارير من القائمة الجانبية</p>';
}

// ============= NIGHT MODE =============
function toggleNightMode(on) {
    document.documentElement.classList.toggle('dark-mode', on);
    API.updateSetting('nightMode', on);
    showToast(on ? 'تم تفعيل الوضع الليلي' : 'تم إيقاف الوضع الليلي', 'success');
}

function applyNightModeOnLoad() {
    if (localStorage.getItem('setting_nightMode') === 'true') {
        document.documentElement.classList.add('dark-mode');
    }
}

// ============= CHANGE PASSWORD MODAL =============
function openChangePasswordModal() {
    var body = '<div class="form-group"><label>كلمة المرور الحالية</label><input type="password" class="form-control" id="cp_current" /></div>';
    body += '<div class="form-group"><label>كلمة المرور الجديدة</label><input type="password" class="form-control" id="cp_new" /></div>';
    body += '<div class="form-group"><label>تأكيد كلمة المرور</label><input type="password" class="form-control" id="cp_confirm" /></div>';
    var footer = '<button class="btn-save" id="cp_save">حفظ</button><button class="btn-cancel" onclick="closeModal()">إلغاء</button>';
    openModal('تغيير كلمة المرور', body, footer);
    document.getElementById('cp_save').onclick = function () {
        var n = document.getElementById('cp_new').value, c = document.getElementById('cp_confirm').value;
        if (!n) { showToast('يرجى إدخال كلمة المرور', 'error'); return; }
        if (n !== c) { showToast('كلمة المرور غير متطابقة', 'error'); return; }
        showToast('تم تغيير كلمة المرور بنجاح', 'success'); closeModal();
    };
}

// ============= LOGOUT =============
function handleLogout() {
    openDeleteConfirm('هل أنت متأكد من تسجيل الخروج؟', function () {
        API.logout().then(function () {
            showToast('تم تسجيل الخروج', 'success');
            // In production, redirect: window.location.href = '/login';
        });
    });
}

// ============= FILTER HANDLER =============
function handleFilter() {
    var table = document.querySelector('#pageContent .table-container table');
    if (!table) {
        showToast('لا توجد بيانات للبحث في هذه الصفحة', 'error');
        return;
    }

    var rows = Array.from(table.querySelectorAll('tbody tr'));
    var filters = collectActiveFilters();
    var hasAnyFilter = filters.selectFilters.length > 0 || filters.textTerms.length > 0;

    if (!hasAnyFilter) {
        rows.forEach(function (row) { row.dataset.filteredOut = '0'; });
        var pag = document.querySelector('#pageContent .pagination');
        if (pag) pag.dataset.currentPage = '1';
        renderPaginationState();
        showToast('تم إلغاء الفلترة', 'success');
        return;
    }

    var visibleCount = 0;
    rows.forEach(function (row) {
        var keep = rowMatchesActiveFilters(row, filters);
        row.dataset.filteredOut = keep ? '0' : '1';
        if (keep) visibleCount++;
    });

    var paginationEl = document.querySelector('#pageContent .pagination');
    if (paginationEl) paginationEl.dataset.currentPage = '1';
    renderPaginationState();
    showToast(visibleCount > 0 ? ('تم العثور على ' + visibleCount + ' نتيجة') : 'لا توجد نتائج مطابقة', visibleCount > 0 ? 'success' : 'error');
}

// ============= SUBSCRIBER INFO =============
function showSubscriberInfo(id) {
    var s = DATA.subscribers.find(function (s) { return s.id === id });
    if (!s) return;
    openInfoModal('تفاصيل المشترك', { 'رقم المشترك': s.id, 'الاسم': s.name, 'الهاتف': s.phone, 'العنوان': s.addr, 'الحالة': s.status, 'تاريخ الإنضمام': s.date, 'عدد الاشتراكات': s.subs });
}

// ============= TOPBAR SEARCH =============
function handleTopbarSearch() {
    var input = document.querySelector('.topbar-search-input');
    if (!input) return;
    var q = input.value.trim().toLowerCase();
    if (!q) { showToast('يرجى إدخال اسم للبحث', 'error'); return; }
    var found = DATA.subscribers.filter(function (s) { return s.name.toLowerCase().indexOf(q) !== -1 || s.phone.indexOf(q) !== -1; });
    if (found.length === 0) { showToast('لم يتم العثور على نتائج', 'error'); return; }
    if (found.length === 1) { showSubscriberInfo(found[0].id); return; }
    var body = '<div style="max-height:300px;overflow-y:auto">';
    found.forEach(function (s) {
        body += '<div style="padding:0.5rem;border-bottom:1px solid #eee;cursor:pointer" onclick="closeModal();showSubscriberInfo(' + s.id + ')"><strong>' + esc(s.name) + '</strong> — ' + esc(s.phone) + '</div>';
    });
    body += '</div>';
    openModal('نتائج البحث (' + found.length + ')', body, '<button class="btn-cancel" onclick="closeModal()">إغلاق</button>');
}

// ============= ROUTING =============
var PAGE_MAP = {
    'home': renderHome,
    'subscribers-overview': renderSubscribersOverview,
    'subscribers-list': renderSubscribersList,
    'subscribers-checkin': renderCheckins,
    'accounting-overview': renderAccountingOverview,
    'memberships': renderMemberships,
    'expenses': renderExpenses,
    'report-debts': renderReportDebts,
    'report-sales': renderReportSales,
    'report-salaries': renderReportSalaries,
    'report-payments': renderReportPayments,
    'report-budget': renderReportBudget,
    'report-subscribers': renderReportSubscribers,
    'report-memberships': renderReportMemberships,
    'employees': renderEmployees,
    'roles': renderRoles,
    'definitions': renderDefinitions,
    'settings': renderSettings
};

function destroyCharts() { state.charts.forEach(function (c) { c.destroy() }); state.charts = []; }

function navigate(page) {
    destroyCharts();
    state.currentPage = page;
    var fn = PAGE_MAP[page] || renderHome;
    document.getElementById('pageContent').innerHTML = fn();
    document.querySelectorAll('#sidebarNav .nav-item').forEach(function (el) { el.classList.remove('active'); if (el.dataset.page === page) el.classList.add('active') });
    document.querySelectorAll('#sidebarNav .nav-item.sub').forEach(function (el) { if (el.dataset.page === page) { var sm = el.closest('.nav-submenu'); if (sm) { sm.classList.add('open'); var p = sm.previousElementSibling; if (p) p.classList.add('open') } } });
    renderPaginationState();
    setTimeout(function () { renderCharts(page) }, 100);
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('sidebarOverlay').classList.remove('show');
}

// ============= CHARTS =============
function renderCharts(page) {
    if (typeof Chart === 'undefined') return;
    Chart.defaults.font.family = 'Cairo';
    var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    var colors = ['rgba(251,191,191,0.5)', 'rgba(147,197,253,0.5)', 'rgba(251,191,36,0.5)', 'rgba(103,232,249,0.5)', 'rgba(196,181,253,0.5)', 'rgba(253,186,116,0.5)', 'rgba(251,191,36,0.5)', 'rgba(147,197,253,0.5)', 'rgba(251,191,191,0.5)', 'rgba(103,232,249,0.5)', 'rgba(196,181,253,0.5)', 'rgba(253,186,116,0.5)'];
    if (page === 'subscribers-overview') {
        var pe = document.getElementById('pieChart'); if (pe) state.charts.push(new Chart(pe, { type: 'pie', data: { labels: ['إناث', 'ذكور'], datasets: [{ data: [30, 2], backgroundColor: ['#FDA4AF', '#93C5FD'] }] }, options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'top' } } } }));
        var ae = document.getElementById('ageChart'); if (ae) state.charts.push(new Chart(ae, { type: 'bar', data: { labels: ['0-10', '11-20', '21-30', '31-40', '41-50', '60+'], datasets: [{ label: 'إناث', data: [2, 3, 12, 8, 4, 2], backgroundColor: 'rgba(251,191,191,0.5)' }, { label: 'ذكور', data: [0, 0, 1, 0, 0, 0], backgroundColor: 'rgba(147,197,253,0.5)' }] }, options: { responsive: true, maintainAspectRatio: false, scales: { y: { beginAtZero: true } } } }));
        var c1 = document.getElementById('monthSubsChart'); if (c1) state.charts.push(new Chart(c1, { type: 'bar', data: { labels: months, datasets: [{ label: 'المشتركين', data: [1, 2, 22, 3, 0, 0, 0, 0, 0, 0, 0, 0], backgroundColor: colors }] }, options: { responsive: true, maintainAspectRatio: false, scales: { y: { beginAtZero: true } } } }));
        var c2 = document.getElementById('monthSubsChart2'); if (c2) state.charts.push(new Chart(c2, { type: 'bar', data: { labels: months, datasets: [{ label: 'الاشتراكات', data: [1, 1, 31, 6, 0, 0, 0, 0, 0, 0, 0, 0], backgroundColor: colors }] }, options: { responsive: true, maintainAspectRatio: false, scales: { y: { beginAtZero: true } } } }));
        var c3 = document.getElementById('visitsChart'); if (c3) state.charts.push(new Chart(c3, { type: 'bar', data: { labels: months, datasets: [{ label: 'زيارات', data: [0, 0, 68, 10, 0, 0, 0, 0, 0, 0, 0, 0], backgroundColor: colors }] }, options: { responsive: true, maintainAspectRatio: false, scales: { y: { beginAtZero: true } } } }));
        var c4 = document.getElementById('profitChart'); if (c4) state.charts.push(new Chart(c4, { type: 'bar', data: { labels: months, datasets: [{ label: 'ربح', data: [5, 10, 385, 50, 0, 0, 0, 0, 0, 0, 0, 0], backgroundColor: colors }] }, options: { responsive: true, maintainAspectRatio: false, scales: { y: { beginAtZero: true } } } }));
    }
    if (page === 'accounting-overview') {
        var ec = document.getElementById('expensesMonthChart'); if (ec) state.charts.push(new Chart(ec, { type: 'bar', data: { labels: months, datasets: [{ label: 'المصاريف', data: [0, 20, 240, 41, 0, 0, 0, 0, 0, 0, 0, 0], backgroundColor: colors }] }, options: { responsive: true, maintainAspectRatio: false, scales: { y: { beginAtZero: true } } } }));
    }
}

// ============= ACTION BUTTON DELEGATION =============
function handleActionClick(btn) {
    var action = btn.dataset.action;
    var type = btn.dataset.type;
    var id = btn.dataset.id ? parseInt(btn.dataset.id) : null;
    var idx = btn.dataset.idx != null ? parseInt(btn.dataset.idx) : null;
    var row = btn.closest('tr');

    if (action === 'delete') {
        openDeleteConfirm('هل أنت متأكد من حذف هذا العنصر؟', function () {
            if (type === 'subscriber') API.deleteSubscriber(id).then(function () { showToast('تم الحذف', 'success'); navigate(state.currentPage) });
            else if (type === 'checkin') API.deleteCheckin(id).then(function () { showToast('تم الحذف', 'success'); navigate(state.currentPage) });
            else if (type === 'expense') API.deleteExpense(idx).then(function () { showToast('تم الحذف', 'success'); navigate(state.currentPage) });
            else if (type === 'employee') API.deleteEmployee(id).then(function () { showToast('تم الحذف', 'success'); navigate(state.currentPage) });
            else if (type === 'membership') API.deleteMembership(id).then(function () { showToast('تم الحذف', 'success'); navigate(state.currentPage) });
            else { showToast('تم الحذف', 'success'); if (row) row.remove(); }
        });
    }
    else if (action === 'info') {
        if (type === 'subscriber') { var s = DATA.subscribers.find(function (s) { return s.id === id }); if (s) openInfoModal('تفاصيل المشترك', { 'رقم المشترك': s.id, 'الاسم': s.name, 'الهاتف': s.phone, 'العنوان': s.addr, 'الحالة': s.status, 'تاريخ الإنضمام': s.date }); }
        else if (type === 'checkin') { var c = DATA.checkins.find(function (c) { return c.id === id }); if (c) openInfoModal('تفاصيل الدخول', { 'الرقم': c.id, 'المشترك': c.name, 'التاريخ': c.date, 'الاشتراك': c.subDate, 'العضوية': c.membership, 'الحالة': c.status }); }
        else if (type === 'expense') { var e = DATA.expenses[idx]; if (e) openInfoModal('تفاصيل المصروف', { 'الاسم': e.name, 'المبلغ': e.amount.toFixed(2), 'التاريخ': e.date, 'الفئة': e.category, 'أضيف بتاريخ': e.addDate }); }
        else if (type === 'employee') { var emp = DATA.employees.find(function (e) { return e.id === id }); if (emp) openInfoModal('تفاصيل الموظف', { 'رقم الموظف': emp.id, 'الاسم': emp.name, 'الهاتف': emp.phone, 'البريد': emp.email, 'أضيف بتاريخ': emp.addDate, 'آخر دخول': emp.lastLogin || '—' }); }
        else if (type === 'membership') { var m = DATA.membershipTypes.find(function (m) { return m.id === id }); if (m) openInfoModal('تفاصيل العضوية', { 'الرقم': m.id, 'الاسم': m.name, 'السعر': m.price.toFixed(2), 'الأشهر': m.months, 'من': m.from, 'إلى': m.to }); }
        else if (type === 'definition') { var cells = row.querySelectorAll('td'); openInfoModal('تعريف', { 'الكود': cells[0].textContent, 'الاسم': cells[1].textContent, 'التاريخ': cells[2].textContent }); }
        else if (type === 'role') { var cells = row.querySelectorAll('td'); openInfoModal('دور', { 'الإسم': cells[0].textContent, 'الوصف': cells[1].textContent }); }
        else { showToast('عرض التفاصيل', 'success'); }
    }
    else if (action === 'edit') {
        if (type === 'subscriber') { var s = DATA.subscribers.find(function (s) { return s.id === id }); if (s) openEditSubscriberModal(s); }
        else if (type === 'employee') {
            var emp = DATA.employees.find(function (e) { return e.id === id }); if (!emp) return;
            var body = '<div class="form-row"><div class="form-group"><label>الاسم</label><input class="form-control" id="eef_name" value="' + esc(emp.name) + '" /></div><div class="form-group"><label>الهاتف</label><input class="form-control" id="eef_phone" value="' + esc(emp.phone) + '" /></div></div>';
            body += '<div class="form-group"><label>البريد الإلكتروني</label><input class="form-control" id="eef_email" value="' + esc(emp.email) + '" /></div>';
            openModal('تعديل الموظف - ' + emp.name, body, '<button class="btn-save" id="eef_save">حفظ</button><button class="btn-cancel" onclick="closeModal()">إلغاء</button>');
            document.getElementById('eef_save').onclick = function () { API.updateEmployee(id, { name: document.getElementById('eef_name').value, phone: document.getElementById('eef_phone').value, email: document.getElementById('eef_email').value }).then(function () { showToast('تم التعديل', 'success'); closeModal(); navigate(state.currentPage) }) };
        }
        else { showToast('فتح نموذج التعديل', 'success'); }
    }
    else if (action === 'password') {
        openChangePasswordModal();
    }
    else if (action === 'freeze') {
        openDeleteConfirm('هل تريد تجميد هذا الحساب؟', function () { showToast('تم تجميد الحساب', 'success'); });
    }
    else if (action === 'print') {
        window.print();
    }
    else if (action === 'excel') {
        exportTableCSV();
    }
}

// ============= INIT =============
document.addEventListener('DOMContentLoaded', function () {
    // Apply saved night mode
    applyNightModeOnLoad();

    // Date
    document.getElementById('today').textContent = new Date().toLocaleDateString('ar-EG');

    // Sidebar toggle
    document.getElementById('toggleSidebar').addEventListener('click', function () {
        document.getElementById('sidebar').classList.toggle('open');
        document.getElementById('sidebarOverlay').classList.toggle('show');
    });
    document.getElementById('sidebarOverlay').addEventListener('click', function () {
        document.getElementById('sidebar').classList.remove('open');
        document.getElementById('sidebarOverlay').classList.remove('show');
    });

    // Sidebar nav
    document.getElementById('sidebarNav').addEventListener('click', function (e) {
        var btn = e.target.closest('.nav-item'); if (!btn) return;
        var tid = btn.dataset.toggle; if (tid) { var sm = document.getElementById(tid); if (sm) { sm.classList.toggle('open'); btn.classList.toggle('open') } return; }
        var page = btn.dataset.page; if (page) navigate(page);
    });

    // Topbar buttons
    document.getElementById('addSubscriberBtn').addEventListener('click', openAddSubscriberModal);
    document.getElementById('renewBtn').addEventListener('click', openRenewModal);

    // Topbar search
    var searchInput = document.querySelector('.topbar-search-input');
    if (searchInput) {
        searchInput.addEventListener('keyup', function (e) { if (e.key === 'Enter') handleTopbarSearch(); });
    }

    // Sidebar quick action buttons
    var sidebarBtns = document.querySelectorAll('.sidebar-action-btn');
    sidebarBtns.forEach(function (btn) {
        if (btn.title === 'تسجيل خروج') btn.onclick = handleLogout;
        if (btn.title === 'بحث') btn.onclick = function () { var inp = document.querySelector('.topbar-search-input'); if (inp) inp.focus(); };
        if (btn.title === 'مستخدم') btn.onclick = function () { navigate('settings'); };
    });

    // Action button delegation (delete, edit, info, etc.)
    document.getElementById('pageContent').addEventListener('click', function (e) {
        var btn = e.target.closest('.action-btn-sm');
        if (btn && btn.dataset.action) { handleActionClick(btn); return; }
        var pageBtn = e.target.closest('.page-btn');
        if (pageBtn) handlePaginationClick(pageBtn);
    });

    API.syncAllData().finally(function () {
        navigate('home');
        renderPaginationState();
    });
});


