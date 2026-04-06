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
    var map = { 'delete': ['btn-delete', '🗑', 'حذف'], 'info': ['btn-info', 'ℹ', 'تفاصيل'], 'edit': ['btn-edit', '✎', 'تعديل'], 'password': ['btn-password', '🔑', 'كلمة المرور'], 'freeze': ['btn-freeze', '❄', 'تجميد'], 'print': ['btn-print', '🖨', 'طباعة'], 'excel': ['btn-excel', '📥', 'تصدير'] };
    types.forEach(function (t) { var m = map[t] || ['btn-info', '?', t]; html += '<button class="action-btn-sm ' + m[0] + '" data-action="' + t + '"' + extra + ' title="' + m[2] + '">' + m[1] + '</button>'; });
    return html + '</div>';
}

function pagination(page, total, perPage) {
    var pages = Math.ceil(total / perPage) || 1;
    var html = '<div class="pagination"><span class="pagination-info">صفحة ' + page + ' من ' + pages + ' عدد العناصر: ' + total + '</span><div class="pagination-btns">';
    if (pages > 1) html += '<button class="page-btn">\u2039</button>';
    for (var i = pages; i >= 1; i--) html += '<button class="page-btn' + (i === page ? ' active' : '') + '">' + i + '</button>';
    if (pages > 1) html += '<button class="page-btn">\u203A</button>';
    return html + '</div></div>';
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
            html += '<input type="text" class="filter-input" placeholder="' + esc(f.placeholder) + '" />';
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
        API.addSubscriber({ name: name, phone: document.getElementById('mf_phone').value, addr: document.getElementById('mf_addr').value }).then(function () {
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
        API.addEmployee({ name: n, phone: document.getElementById('empf_phone').value, email: document.getElementById('empf_email').value }).then(function () {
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
