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
        html += '<tr' + cls + ' data-type="subscriber" data-id="' + r.id + '"><td>' + r.id + '</td><td><a class="name-link" href="#" onclick="event.preventDefault();showSubscriberInfo(' + r.id + ')">' + esc(r.name) + '</a></td><td>' + esc(r.phone) + '</td><td>' + esc(r.addr) + '</td><td>' + esc(r.status) + '</td><td>' + r.date + '</td><td>' + r.subs + '</td><td>' + actionBtns(['delete', 'info', 'edit'], 'data-type="subscriber" data-id="' + r.id + '"') + '</td></tr>';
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
        html += '<tr' + cls + ' data-type="checkin" data-id="' + r.id + '"><td>' + r.id + '</td><td>' + esc(r.name) + '</td><td>' + r.date + '</td><td>' + r.subDate + '</td><td>' + esc(r.membership) + '</td><td>' + esc(r.status) + '</td><td>' + actionBtns(['delete', 'info', 'edit'], 'data-type="checkin" data-id="' + r.id + '"') + '</td></tr>';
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
    html += '<div class="export-actions"><button class="print-btn" onclick="window.print()">\uD83D\uDDA8 طباعة</button><button class="excel-btn" onclick="exportTableCSV()">\uD83D\uDCE5 Excel</button></div>';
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
    html += '<div class="export-actions"><button class="print-btn" onclick="window.print()">\uD83D\uDDA8 طباعة</button><button class="excel-btn" onclick="exportTableCSV()">\uD83D\uDCE5 Excel</button></div>';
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
    html += '<div class="export-actions"><button class="print-btn" onclick="window.print()">\uD83D\uDDA8 طباعة</button><button class="excel-btn" onclick="exportTableCSV()">\uD83D\uDCE5 Excel</button></div>';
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
    var html = '<h2 class="page-title">العمليات</h2><div class="filter-container">';
    html += filterBar([{ type: 'select', placeholder: 'إختر الجنس', optKey: 'gender' }, { type: 'select', placeholder: 'إختر المشترك', optKey: 'subscriber' }, { type: 'text', placeholder: 'إبحث عن ...' }, { type: 'select', placeholder: 'هل عليه دين؟', optKey: 'hasDebt' }]);
    html += filterBar([{ type: 'date', placeholder: 'تاريخ الميلاد' }, { type: 'select', placeholder: 'هل حضر اليوم؟', optKey: 'todayAttend' }, { type: 'select', placeholder: 'العضوية', optKey: 'membership' }]);
    html += '<div class="filter-actions"><button class="search-btn" onclick="handleFilter()">بحث</button></div></div>';
    html += '<div class="table-container"><div class="table-wrap"><table><thead><tr><th>إسم المشترك</th><th>رقم الهاتف</th><th>العنوان</th><th>تاريخ الميلاد</th><th>عدد الاشتراكات</th><th>الدين</th><th>تاريخ اخر إشترك</th><th>العضوية</th><th>العمليات</th></tr></thead><tbody>';
    DATA.subscribers.slice(0, 10).forEach(function (r, i) { var cls = i % 2 === 1 ? ' class="row-tinted"' : ''; html += '<tr' + cls + '><td>' + esc(r.name) + '</td><td>' + esc(r.phone) + '</td><td>' + esc(r.addr) + '</td><td>1999-07-12</td><td>1</td><td>0.00</td><td>2026-04-01</td><td>اشتراك يومي</td><td>' + actionBtns(['delete', 'info', 'edit'], 'data-type="subscriber" data-id="' + r.id + '"') + '</td></tr>' });
    html += '</tbody></table></div>' + pagination(1, 31, 10) + '</div>';
    return html;
}

function renderReportInactiveSubscribers() {
    var html = '<h2 class="page-title">المشتركين الغير فعالين</h2><div class="filter-container">';
    html += filterBar([{ type: 'select', placeholder: 'إختر الجنس', optKey: 'gender' }, { type: 'select', placeholder: 'إختر المشترك', optKey: 'subscriber' }, { type: 'text', placeholder: 'إبحث عن ...' }, { type: 'select', placeholder: 'هل عليه دين؟', optKey: 'hasDebt' }]);
    html += filterBar([{ type: 'date', placeholder: 'تاريخ الميلاد' }, { type: 'select', placeholder: 'العضوية', optKey: 'membership' }]);
    html += '<div class="filter-actions"><button class="search-btn" onclick="handleFilter()">بحث</button></div></div>';
    html += '<div class="table-container"><div class="table-wrap"><table><thead><tr><th>إسم المشترك</th><th>رقم الهاتف</th><th>العنوان</th><th>تاريخ الميلاد</th><th>عدد الاشتراكات</th><th>الدين</th><th>تاريخ اخر إشترك</th><th>العضوية</th><th>العمليات</th></tr></thead><tbody>';
    var rows = DATA.subscribers.filter(function (s) { return s.status !== 'فعال'; });
    if (!rows.length && DATA.subscribers.length) {
        rows = [{ id: DATA.subscribers[0].id, name: 'عبد اليونس', phone: '0772596301', addr: 'مز', date: '2026-03-07 - 2026-04-07' }];
    }
    rows.slice(0, 10).forEach(function (r, i) {
        var cls = i % 2 === 1 ? ' class="row-tinted"' : '';
        html += '<tr' + cls + '><td>' + esc(r.name) + '</td><td>' + esc(r.phone || '') + '</td><td>' + esc(r.addr || 'مز') + '</td><td>1995-11-20</td><td>1</td><td>0.00</td><td>' + esc(r.date || '2026-04-01') + '</td><td>اشتراك ايروبك + اجهزة</td><td>' + actionBtns(['excel']) + '</td></tr>';
    });
    html += '</tbody></table></div>' + pagination(1, rows.length || 1, 10) + '</div>';
    return html;
}

function renderReportSubscriptions() {
    var html = '<h2 class="page-title">تقرير الاشتراكات</h2><div class="filter-container">';
    html += filterBar([{ type: 'select', placeholder: 'إختر الجنس', optKey: 'gender' }, { type: 'select', placeholder: 'إختر المشترك', optKey: 'subscriber' }, { type: 'select', placeholder: 'هل عليه دين؟', optKey: 'hasDebt' }, { type: 'select', placeholder: 'إختر الموظف', optKey: 'employee' }]);
    html += filterBar([{ type: 'select', placeholder: 'العضوية', optKey: 'membership' }, { type: 'date', placeholder: 'التاريخ' }, { type: 'text', placeholder: 'إبحث عن ...' }]);
    html += '<div class="filter-actions"><button class="search-btn" onclick="handleFilter()">بحث</button></div></div>';
    html += '<div class="summary-row"><span class="summary-blue">سعر الإشتراكات : 70.00</span> | <span class="summary-green">المبلغ المدفوع : 50.00</span> | <span class="summary-red">المبلغ المتبقي : 20.00</span></div>';
    html += '<div class="table-container"><div class="table-wrap"><table><thead><tr><th>#</th><th>إسم المشترك</th><th>رقم الهاتف</th><th>العنوان</th><th>تاريخ الميلاد</th><th>عدد الإشتراكات</th><th>الدين</th><th>تاريخ الإشتراك</th><th>العضوية</th><th>العمليات</th></tr></thead><tbody>';
    DATA.subscribers.slice(0, 6).forEach(function (r, i) {
        var cls = i % 2 === 1 ? ' class="row-tinted"' : '';
        html += '<tr' + cls + '><td>' + r.id + '</td><td>' + esc(r.name) + '</td><td>' + esc(r.phone) + '</td><td>' + esc(r.addr) + '</td><td>1999-07-12</td><td>1</td><td>' + (i < 2 ? '20.00' : '0.00') + '</td><td>2026-04-0' + ((i % 6) + 1) + ' - 2026-05-0' + ((i % 6) + 1) + '</td><td>اشتراك ايروبك + اجهزة</td><td>' + actionBtns(['delete', 'info', 'edit', 'freeze'], 'data-type="subscriber" data-id="' + r.id + '"') + '</td></tr>';
    });
    html += '</tbody></table></div>' + pagination(1, 31, 10) + '</div>';
    return html;
}

function renderReportFrozenSubscriptions() {
    var html = '<h2 class="page-title">تقرير الإشتراكات المجمدة</h2><div class="filter-container">';
    html += filterBar([{ type: 'select', placeholder: 'إختر الجنس', optKey: 'gender' }, { type: 'select', placeholder: 'إختر المشترك', optKey: 'subscriber' }, { type: 'select', placeholder: 'حالة التجميد', optKey: 'subStatus' }, { type: 'date', placeholder: 'التاريخ' }]);
    html += filterBar([{ type: 'text', placeholder: 'إبحث عن ...' }]);
    html += '<div class="filter-actions"><button class="search-btn" onclick="handleFilter()">بحث</button></div></div>';
    html += '<div class="table-container"><div class="table-wrap"><table><thead><tr><th>إسم المشترك</th><th>سعر الإشتراك</th><th>المبلغ المدفوع</th><th>تاريخ الإشتراك</th><th>التاريخ</th><th>الأيام المتبقية</th><th>الأيام المجمدة</th><th>سبب التجميد</th><th>العمليات</th></tr></thead><tbody>';
    html += '<tr><td colspan="9" style="padding:2rem;color:#999;text-align:center">لا توجد بيانات</td></tr>';
    html += '</tbody></table></div>' + pagination(1, 0, 10) + '</div>';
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
