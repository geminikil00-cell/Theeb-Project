// ============= PAGE RENDERERS =============
function renderPaymentsHistorySection(title, rows) {
    var html = '<div class="table-container" style="margin-top:1.2rem"><div class="table-title">' + esc(title || 'سجل الدفعات السابقة') + '</div><div class="table-wrap"><table><thead><tr><th>الاسم</th><th>المصدر</th><th>الوصف</th><th>المبلغ</th><th>طريقة الدفع</th><th>البنك</th><th>نوع الحركة</th><th>التاريخ</th><th>بواسطة</th></tr></thead><tbody>';
    if (!rows.length) {
        html += '<tr><td colspan="9" style="padding:1.2rem;color:#999;text-align:center">لا توجد دفعات سابقة</td></tr>';
    } else {
        rows.forEach(function (r, i) {
            var cls = i % 2 === 1 ? ' class="row-tinted"' : '';
            html += '<tr' + cls + '><td>' + esc(r.name || '') + '</td><td>' + esc(r.source || '') + '</td><td>' + esc(r.desc || '') + '</td><td>' + Number(r.amount || 0).toFixed(2) + '</td><td>' + esc(r.type || '') + '</td><td>' + esc(r.bank || 'بدون بنك') + '</td><td>' + esc(r.moveType || '') + '</td><td>' + esc(r.date || '') + '</td><td>' + esc(r.by || '') + '</td></tr>';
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
    var m = desc.match(/راتب\s*موظف\s*:\s*(.+)$/);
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

    var outgoingCoveredRows = [];
    var outgoingStandaloneRows = outgoingPaymentRows.slice();
    var outgoingPartialRows = [];

    var totalIncomePayments = incomePaymentRows.reduce(function (sum, p) {
        return sum + Math.max(0, Number(p.amount || 0));
    }, 0);
    var totalOutgoingPayments = outgoingPaymentRows.reduce(function (sum, p) {
        return sum + Math.max(0, Number(p.amount || 0));
    }, 0);
    var totalOutgoingCovered = 0;
    var totalOutgoingStandalone = totalOutgoingPayments;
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

    var totalOutOfPocket = totalExpenses + totalOutgoingPayments;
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
    var debtsTotal = DATA.subscriptions.reduce(function (sum, sub) {
        var fee = Number(sub.fee || 0);
        var paid = Number(sub.paid || 0);
        return sum + Math.max(fee - paid, 0);
    }, 0);

    var html = '<h2 class="page-title">الصفحة الرئيسية</h2><div class="stats-grid">';
    html += '<div class="stat-card stat-green" style="cursor:pointer" onclick="navigate(\'subscribers-list\')"><div class="stat-info"><div class="stat-value">' + activeSubscribers + '</div><div class="stat-label">المشتركين الفعالين</div></div><div class="stat-icon">✔</div></div>';
    html += '<div class="stat-card stat-yellow" style="cursor:pointer" onclick="navigate(\'report-subscribers-subscriptions\')"><div class="stat-info"><div class="stat-value">' + totalSubscriptions + '</div><div class="stat-label">الإشتراكات</div></div><div class="stat-icon">🔔</div></div>';
    html += '<div class="stat-card" style="background:#F87171;cursor:pointer" onclick="navigate(\'subscribers-list\')"><div class="stat-info"><div class="stat-value">' + totalSubscribers + '</div><div class="stat-label">المشتركين</div></div><div class="stat-icon">👤</div></div>';
    html += '<div class="stat-card" style="background:#1E1E1E;cursor:pointer" onclick="navigate(\'employees\')"><div class="stat-info"><div class="stat-value">' + totalEmployees + '</div><div class="stat-label">الموظفين</div></div><div class="stat-icon">👤</div></div>';
    html += '</div><div class="stats-grid">';
    html += '<div class="stat-card stat-yellow" style="cursor:pointer" onclick="navigate(\'report-budget\')"><div class="stat-info"><div class="stat-value">' + budget.toFixed(2) + '</div><div class="stat-label">الميزانية</div></div><div class="stat-icon">⚖</div></div>';
    html += '<div class="stat-card stat-green" style="cursor:pointer" onclick="navigate(\'expenses\')"><div class="stat-info"><div class="stat-value">' + expensesTotal.toFixed(2) + '</div><div class="stat-label">المصاريف</div></div><div class="stat-icon">ⓘ</div></div>';
    html += '<div class="stat-card stat-teal" style="cursor:pointer" onclick="navigate(\'subscribers-checkin\')"><div class="stat-info"><div class="stat-value">' + todayVisits + '</div><div class="stat-label">زيارات المشتركين اليوم</div></div><div class="stat-icon">⏱</div></div>';
    html += '<div class="stat-card stat-orange" style="cursor:pointer" onclick="navigate(\'report-debts\')"><div class="stat-info"><div class="stat-value">' + debtsTotal.toFixed(2) + '</div><div class="stat-label">ديون المشتركين</div></div><div class="stat-icon">ⓘ</div></div>';
    html += '</div>';

    var todayObj = new Date();
    todayObj.setHours(0, 0, 0, 0);
    var currentMonth = todayObj.getMonth();
    var currentYear = todayObj.getFullYear();
    var nearRows = DATA.subscriptions.map(function (sub) {
        var toDate = parseDateSafe(sub.to_date || sub.to || sub.subscription_to);
        if (!toDate) return null;
        toDate.setHours(0, 0, 0, 0);
        if (toDate.getTime() < todayObj.getTime()) return null;
        if (toDate.getMonth() !== currentMonth || toDate.getFullYear() !== currentYear) return null;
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
    var debtTotal = DATA.subscriptions.reduce(function (sum, sub) {
        var fee = Number(sub.fee || 0);
        var paid = Number(sub.paid || 0);
        return sum + Math.max(fee - paid, 0);
    }, 0);
    var subscriptionsTotal = DATA.subscriptions.reduce(function (sum, sub) {
        return sum + Number(sub.fee || 0);
    }, 0);

    var html = '<h2 class="page-title">نظرة عامة</h2><div class="stats-grid">';
    html += '<div class="stat-card" style="background:#1E1E1E;cursor:pointer" onclick="navigate(\'subscribers-list\')"><div class="stat-info"><div class="stat-value">' + totalSubscribers + '</div><div class="stat-label">المشتركين</div></div><div class="stat-icon">👤</div></div>';
    html += '<div class="stat-card stat-yellow" style="cursor:pointer" onclick="navigate(\'report-subscribers-subscriptions\')"><div class="stat-info"><div class="stat-value">' + totalSubscriptions + '</div><div class="stat-label">الإشتراكات</div></div><div class="stat-icon">🔔</div></div>';
    html += '<div class="stat-card stat-green" style="cursor:pointer" onclick="navigate(\'subscribers-list\')"><div class="stat-info"><div class="stat-value">' + activeSubscribers + '</div><div class="stat-label">المشتركين الفعالين</div></div><div class="stat-icon">✔</div></div>';
    html += '<div class="stat-card stat-yellow" style="cursor:pointer" onclick="navigate(\'report-subscribers-inactive\')"><div class="stat-info"><div class="stat-value">' + inactiveSubscribers + '</div><div class="stat-label">المشتركين الغير فعالين</div></div><div class="stat-icon">\u2298</div></div>';
    html += '</div><div class="stats-grid" style="grid-template-columns:repeat(3,1fr)">';
    html += '<div class="stat-card stat-teal" style="cursor:pointer" onclick="navigate(\'subscribers-checkin\')"><div class="stat-info"><div class="stat-value">' + todayVisits + '</div><div class="stat-label">زيارات المشتركين اليوم</div></div><div class="stat-icon">⏱</div></div>';
    html += '<div class="stat-card stat-orange" style="cursor:pointer" onclick="navigate(\'report-debts\')"><div class="stat-info"><div class="stat-value">' + debtTotal.toFixed(2) + '</div><div class="stat-label">ديون الاشتراكات</div></div><div class="stat-icon">ⓘ</div></div>';
    html += '<div class="stat-card" style="background:#F97316;cursor:pointer" onclick="navigate(\'report-subscribers-subscriptions\')"><div class="stat-info"><div class="stat-value">' + subscriptionsTotal.toFixed(2) + '</div><div class="stat-label">الاشتراكات</div></div><div class="stat-icon">ⓘ</div></div>';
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
    return String(b && b[idField || 'id'] || '').localeCompare(String(a && a[idField || 'id'] || ''));
}

function renderSubscribersList() {
    var pageFilters = getPageFilters();
    var html = '<h2 class="page-title">المشتركين</h2><div class="filter-container">';
    html += filterBar([{ type: 'select', placeholder: 'فحص التكرار', optKey: 'duplication' }, { type: 'select', placeholder: 'إختر الجنس', optKey: 'gender' }, { type: 'select', placeholder: 'لديه رقم هاتف؟', optKey: 'hasPhone' }, { type: 'select', placeholder: 'حالة المشترك', optKey: 'status' }, { type: 'select', placeholder: 'كيف تعرفت علينا؟', optKey: 'howKnow' }, { type: 'select', placeholder: 'الموظف المسؤول', optKey: 'employee' }, { type: 'select', placeholder: 'الوظيفة', optKey: 'occupation' }]);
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
        var actions = ['delete', 'info', 'edit'];
        var isExpired = String(r.status || '') !== 'فعال';
        var isNearExpiry = isSubscriptionCloseToRenew(r);
        if (isExpired || isNearExpiry) {
            actions.unshift('renew');
            if (r.phone && String(r.phone).trim().length >= 5) {
                actions.push('whatsapp');
            }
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
            html += '<tr' + cls + ' data-type="subscription" data-id="' + subId + '"><td>' + subId + '</td><td>' + esc(sub.membership_name || '') + '</td><td>' + Number(sub.fee || 0).toFixed(2) + '</td><td>' + Number(sub.paid || 0).toFixed(2) + '</td><td>' + esc(String(sub.from_date || '').slice(0, 10)) + '</td><td>' + esc(String(sub.to_date || '').slice(0, 10)) + '</td><td>' + esc(visitsDisplay) + '</td><td>' + actionBtns(['delete', 'info', 'edit', 'pay', 'payments'], 'data-type="subscription" data-id="' + subId + '"') + '</td></tr>';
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
    
    html += '<div class="table-container"><div class="table-wrap"><table><thead><tr><th>#</th><th>الاسم</th><th>النوع</th><th>الأيام الإضافية</th><th>السعر الأساسي</th><th>الخصم</th><th>السعر بعد الخصم</th><th>عدد الأشهر</th><th>نظام الزيارات</th><th>إظهار للمشتركين</th><th>من تاريخ</th><th>إلى تاريخ</th><th>أضيف بواسطة (الاسم)</th><th>أضيف بواسطة (البريد)</th><th>أضيف بتاريخ</th><th>العمليات</th></tr></thead><tbody>';
    var membershipRows = DATA.membershipTypes.slice().sort(function (a, b) {
        return newestFirstComparator(a, b, ['addDate', 'created_at', 'updated_at', 'from', 'from_date']);
    });
    membershipRows.forEach(function (r, i) {
        var cls = i % 2 === 1 ? ' class="row-tinted"' : '';
        var kind = String(r.membership_kind || 'normal').toLowerCase() === 'deal' ? 'عرض' : 'عادية';
        var discount = Number(r.discount_percent || 0);
        var basePrice = Number(r.price || 0);
        var finalPrice = String(r.membership_kind || 'normal').toLowerCase() === 'deal' ? Math.max(basePrice - (basePrice * discount / 100), 0) : basePrice;
        var extraDays = Number(r.extra || 0);
        var allowVisits = (r.allow_visits === true || r.allow_visits === 'true' || Number(r.allow_visits || 0) === 1);
        var showForUsers = (r.show_for_users === true || r.show_for_users === 'true' || Number(r.show_for_users || 0) === 1);
        var visitsSymbol = allowVisits ? ('✅ (' + Number(r.visits_count || 0) + ')') : '⛔';
        var showSymbol = showForUsers ? '👁️ ✅' : '🙈 ⛔';
        var fromDate = String(r.from || r.from_date || '').slice(0, 10) || '—';
        var toDate = String(r.to || r.to_date || '').slice(0, 10) || '—';
        var creatorMeta = getRecordCreatorMeta(r);
        
        var actBtns = isIsolated ? ['info'] : ['delete', 'info', 'edit'];
        
        html += '<tr' + cls + ' data-type="membership" data-id="' + r.id + '"><td>' + r.id + '</td><td>' + esc(r.name) + '</td><td>' + kind + '</td><td>' + extraDays + '</td><td>' + basePrice.toFixed(2) + '</td><td>' + discount.toFixed(2) + '%</td><td>' + finalPrice.toFixed(2) + '</td><td>' + Number(r.months || 1) + '</td><td>' + esc(visitsSymbol) + '</td><td>' + esc(showSymbol) + '</td><td>' + esc(fromDate) + '</td><td>' + esc(toDate) + '</td><td>' + esc(creatorMeta.username) + '</td><td>' + esc(creatorMeta.email) + '</td><td>' + esc(r.addDate || '') + '</td><td>' + actionBtns(actBtns, 'data-type="membership" data-id="' + r.id + '"') + '</td></tr>';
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

    var rows = normalizeRows(DATA.subscriptions).map(function (sub) {
        var sid = String(sub.subscriber_id || sub.subId || '');
        var person = subscribersById[sid] || {};
        var fee = Number(sub.fee || 0);
        var paid = Number(sub.paid || 0);
        return {
            id: sub.id,
            subscriberId: sid,
            name: sub.subscriber_name || person.name || '',
            addr: person.addr || '',
            gender: person.gender || '',
            status: person.status || '',
            type: sub.membership_name || 'اشتراك',
            amount: Math.max(fee - paid, 0),
            fee: fee,
            paid: paid,
            from: String(sub.from_date || sub.from || '').slice(0, 10),
            to: String(sub.to_date || sub.to || '').slice(0, 10),
            date: String(sub.to_date || sub.to || '').slice(0, 10),
            subscription_from: String(sub.from_date || sub.from || '').slice(0, 10),
            subscription_to: String(sub.to_date || sub.to || '').slice(0, 10)
        };
    }).filter(function (r) {
        return r.subscription_from && r.subscription_from <= today && Number(r.amount || 0) > 0;
    });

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
    html += '<div class="table-container"><div class="table-wrap"><table><thead><tr><th>رقم الدفعة</th><th>إسم المشترك</th><th>معرف المصدر</th><th>المصدر</th><th>الوصف</th><th>المبلغ</th><th>طريقة الدفع</th><th>البنك</th><th>نوع الدفع</th><th>تاريخ الدفعة</th><th>أضيف عن طريق</th></tr></thead><tbody>';
    rows.forEach(function (r, i) { var cls = i % 2 === 1 ? ' class="row-tinted"' : ''; var createdBy = getRecordCreatorMeta(r).label; html += '<tr' + cls + '><td>' + esc(r.id || '') + '</td><td>' + esc(r.name || '') + '</td><td>' + esc(r.subId || '') + '</td><td>' + esc(r.source || '') + '</td><td>' + esc(r.desc || '') + '</td><td>' + Number(r.amount || 0).toFixed(2) + '</td><td>' + esc(r.type || '') + '</td><td>' + esc(r.bank || 'بدون بنك') + '</td><td>' + esc(r.payment_type || '') + '</td><td>' + esc(r.date || '') + '</td><td>' + esc(createdBy) + '</td></tr>' });
    html += '</tbody></table></div>' + pagination(1, rows.length, 10) + '</div>';
    return html;
}

function renderReportBudget() {
    var pageFilters = getPageFilters();
    var dateRangeFilter = String(pageFilters.dateRange || '').trim();
    var budgetFilterTouched = String(pageFilters._budgetFilterTouched || '') === '1';
    var selectedPreset = String(pageFilters.dateRangePreset || '').trim().toLowerCase();
    if (!selectedPreset) {
        selectedPreset = dateRangeFilter ? 'custom' : 'month';
    }
    if (!budgetFilterTouched && !dateRangeFilter && (selectedPreset === 'all' || selectedPreset === 'custom')) {
        selectedPreset = 'month';
    }
    if (!dateRangeFilter && selectedPreset && selectedPreset !== 'all' && selectedPreset !== 'custom') {
        dateRangeFilter = buildDateRangeFromPreset(selectedPreset);
    }
    var effectiveFilters = Object.assign({}, pageFilters, {
        dateRange: dateRangeFilter,
        dateRangePreset: selectedPreset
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
    html += '<div class="filter-container"><div class="filter-actions" style="justify-content:flex-end;gap:.8rem">' + renderDateRangeFilterControls('dateRange', 'dateRangePreset', dateRangeFilter, selectedPreset) + '<button class="search-btn" onclick="handleFilter()">بحث</button></div></div>';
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
            id: sid || sub.id,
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
        html += '<tr' + cls + '><td>' + esc(r.id || '') + '</td><td>' + esc(r.name || '') + '</td><td>' + esc(r.phone || '') + '</td><td>' + esc(r.addr || '') + '</td><td>' + Number(r.used_visits || 0) + '</td><td>' + Number(r.remaining_visits || 0) + '</td><td>' + Number(r.subs || 0) + '</td><td>' + Number(r.debt || getSubscriberDebt(r.name)).toFixed(2) + '</td><td>' + esc((r.subscription_from || '') + ' - ' + (r.subscription_to || '')) + '</td><td>' + esc(r.membership || 'اشتراك') + '</td><td>' + actionBtns(['delete', 'info', 'edit', 'freeze'], 'data-type="subscriber" data-id="' + esc(r.id || '') + '"') + '</td></tr>';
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
            remainingDays = Math.max(0, Math.ceil((toDate.getTime() - today.getTime()) / (24 * 60 * 60 * 1000)));
        }
        var frozenDays = 0;
        if (frozenDate) {
            frozenDate.setHours(0, 0, 0, 0);
            frozenDays = Math.max(0, Math.ceil((today.getTime() - frozenDate.getTime()) / (24 * 60 * 60 * 1000)));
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
    html += '<div class="stat-card" style="background:#C2148D;cursor:pointer" onclick="navigate(\'definitions\')"><div class="stat-info"><div class="stat-value">' + permissionsCount + '</div><div class="stat-label">الصلاحيات</div></div><div class="stat-icon">🔒</div></div>';
    html += '<div class="stat-card" style="background:#7EC7E3;cursor:pointer" onclick="navigate(\'roles\')"><div class="stat-info"><div class="stat-value">' + rolesCount + '</div><div class="stat-label">الأدوار</div></div><div class="stat-icon">🪪</div></div>';
    html += '<div class="stat-card" style="background:#F5D414;cursor:pointer" onclick="navigate(\'employees\')"><div class="stat-info"><div class="stat-value">' + employeesCount + '</div><div class="stat-label">الموظفين</div></div><div class="stat-icon">👥</div></div>';
    html += '</div>';
    html += '<div class="stats-grid" style="grid-template-columns:repeat(3,1fr)">';
    html += '<div></div><div></div><div class="stat-card stat-green" style="cursor:pointer" onclick="navigate(\'report-salaries\')"><div class="stat-info"><div class="stat-value">' + totalSalaries.toFixed(2) + '</div><div class="stat-label">الرواتب</div></div><div class="stat-icon">💵</div></div>';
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
