# Make a Visit Button & Check-In Updates Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a "Make a Visit" button in the subscription list, remove checkout (exit) dates, and support precise visit deduction in the database.

**Architecture:** Modify CSS styling in `dist/styles.css`, update check-in forms and add the modal registration in `dist/part1.js`, display the button in `dist/part2.js`, handle delegation and info modals in `dist/part3.js`, update check-in insertion in `dist/api.js` to process specific subscription IDs, and compile/sync using `node build.js`.

**Tech Stack:** JavaScript, CSS, HTML, Node.js (build script)

---

### Task 1: Add Button Style to styles.css

**Files:**
- Modify: `D:/AI/Gym Project/Theeb-Project/dist/styles.css`

- [ ] **Step 1: Append .btn-visit styles to styles.css**

Append the style definitions for `.btn-visit` to [styles.css](file:///D:/AI/Gym%20Project/Theeb-Project/dist/styles.css#L1180):

```css
.btn-visit {
  background: #F3E8FF !important;
  color: #8B5CF6 !important;
  border-color: #E9D5FF !important;
}
.btn-visit:hover {
  background: #8B5CF6 !important;
  color: #FFFFFF !important;
}
```

- [ ] **Step 2: Commit styling changes**

Run:
```bash
git add dist/styles.css
git commit -m "style: add .btn-visit styles for visit button"
```

---

### Task 2: Register visit Button and Implement Modal in part1.js

**Files:**
- Modify: `D:/AI/Gym Project/Theeb-Project/dist/part1.js`

- [ ] **Step 1: Add 'visit' to mapping inside actionBtns()**

In [part1.js:307](file:///D:/AI/Gym%20Project/Theeb-Project/dist/part1.js#L307), replace:
```javascript
    var map = { 'delete': ['btn-delete', '🗑', 'حذف'], 'info': ['btn-info', 'ℹ', 'تفاصيل'], 'edit': ['btn-edit', '✎', 'تعديل'], 'password': ['btn-password', '🔑', 'كلمة المرور'], 'freeze': ['btn-freeze', '❄', 'تجميد'], 'print': ['btn-print', '🖨', 'طباعة'], 'excel': ['btn-excel', '📥', 'تصدير'], 'pay': ['btn-info', '💰', 'دفع'], 'renew': ['btn-info', '🔄', 'تجديد'], 'whatsapp': ['btn-whatsapp', '💬', 'واتساب'], 'payments': ['btn-info', '🧾', 'الدفعات'] };
```
with:
```javascript
    var map = { 'delete': ['btn-delete', '🗑', 'حذف'], 'info': ['btn-info', 'ℹ', 'تفاصيل'], 'edit': ['btn-edit', '✎', 'تعديل'], 'password': ['btn-password', '🔑', 'كلمة المرور'], 'freeze': ['btn-freeze', '❄', 'تجميد'], 'print': ['btn-print', '🖨', 'طباعة'], 'excel': ['btn-excel', '📥', 'تصدير'], 'pay': ['btn-info', '💰', 'دفع'], 'renew': ['btn-info', '🔄', 'تجديد'], 'whatsapp': ['btn-whatsapp', '💬', 'واتساب'], 'payments': ['btn-info', '🧾', 'الدفعات'], 'visit': ['btn-visit', '🚶', 'تسجيل زيارة'] };
```

- [ ] **Step 2: Add openAddCheckinForSubscriptionModal() function**

Insert the new function `openAddCheckinForSubscriptionModal` right before `openEditCheckinModal` (around [part1.js:2407](file:///D:/AI/Gym%20Project/Theeb-Project/dist/part1.js#L2407)):

```javascript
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
```

- [ ] **Step 3: Commit part1.js changes**

Run:
```bash
git add dist/part1.js
git commit -m "feat: register visit action and add openAddCheckinForSubscriptionModal in part1.js"
```

---

### Task 3: Remove Checkout Date Fields in check-in Modals

**Files:**
- Modify: `D:/AI/Gym Project/Theeb-Project/dist/part1.js`

- [ ] **Step 1: Update openAddCheckinModal() to remove checkout date**

In [part1.js:2315-2316](file:///D:/AI/Gym%20Project/Theeb-Project/dist/part1.js#L2315-L2316), replace:
```javascript
    var body = '<div class="form-row"><div class="form-group"><label>اسم المشترك <span style="color:#ef4444">*</span></label><select class="form-control" id="cf_sub">' + subOpts + '</select></div><div class="form-group"><label>تاريخ الدخول <span style="color:#ef4444">*</span></label><input type="datetime-local" class="form-control" id="cf_date" value="' + esc(localNow) + '" /></div></div>';
    body += '<div class="form-row"><div class="form-group"><label>العضوية</label><select class="form-control" id="cf_memb"></select></div><div class="form-group"><label>تاريخ الخروج</label><input type="datetime-local" class="form-control" id="cf_exit_date" /></div></div>';
```
with:
```javascript
    var body = '<div class="form-row"><div class="form-group"><label>اسم المشترك <span style="color:#ef4444">*</span></label><select class="form-control" id="cf_sub">' + subOpts + '</select></div><div class="form-group"><label>تاريخ الدخول <span style="color:#ef4444">*</span></label><input type="datetime-local" class="form-control" id="cf_date" value="' + esc(localNow) + '" /></div></div>';
    body += '<div class="form-row"><div class="form-group" style="width:100%"><label>العضوية</label><select class="form-control" id="cf_memb"></select></div></div>';
```

In [part1.js:2398](file:///D:/AI/Gym%20Project/Theeb-Project/dist/part1.js#L2398), replace:
```javascript
                date: toSqlDateTime(checkinDateRaw),
                exit_date: toSqlDateTime(document.getElementById('cf_exit_date').value)
```
with:
```javascript
                date: toSqlDateTime(checkinDateRaw),
                exit_date: ''
```

- [ ] **Step 2: Update openEditCheckinModal() to remove checkout date**

In [part1.js:2422-2423](file:///D:/AI/Gym%20Project/Theeb-Project/dist/part1.js#L2422-L2423), remove:
```javascript
    var exitDate = parseDateSafe(checkin.exit_date || checkin.exitDate || '');
    var exitValue = exitDate ? new Date(exitDate.getTime() - exitDate.getTimezoneOffset() * 60000).toISOString().slice(0, 16) : '';
```

In [part1.js:2431](file:///D:/AI/Gym%20Project/Theeb-Project/dist/part1.js#L2431), replace:
```javascript
    body += '<div class="form-row"><div class="form-group"><label>تاريخ الدخول</label><input type="datetime-local" class="form-control" id="ecf_date" value="' + esc(dateValue) + '" /></div><div class="form-group"><label>تاريخ الخروج</label><input type="datetime-local" class="form-control" id="ecf_exit_date" value="' + esc(exitValue) + '" /></div></div>';
```
with:
```javascript
    body += '<div class="form-row"><div class="form-group" style="width:100%"><label>تاريخ الدخول</label><input type="datetime-local" class="form-control" id="ecf_date" value="' + esc(dateValue) + '" /></div></div>';
```

In [part1.js:2514](file:///D:/AI/Gym%20Project/Theeb-Project/dist/part1.js#L2514), replace:
```javascript
                exit_date: toSqlDateTime(document.getElementById('ecf_exit_date').value),
```
with:
```javascript
                exit_date: '',
```

- [ ] **Step 3: Commit check-in form updates**

Run:
```bash
git add dist/part1.js
git commit -m "fix: remove checkout date (exit_date) inputs from add/edit checkin modals"
```

---

### Task 4: Add Visit Button to Subscriber Subscriptions List

**Files:**
- Modify: `D:/AI/Gym Project/Theeb-Project/dist/part2.js`

- [ ] **Step 1: Render the visit button in renderSubscriberSubscriptionsPage()**

In [part2.js:479](file:///D:/AI/Gym%20Project/Theeb-Project/dist/part2.js#L479), replace:
```javascript
            html += '<tr' + cls + ' data-type="subscription" data-id="' + subId + '"><td>' + subId + '</td><td>' + esc(sub.membership_name || '') + '</td><td>' + Number(sub.fee || 0).toFixed(2) + '</td><td>' + Number(sub.paid || 0).toFixed(2) + '</td><td>' + esc(String(sub.from_date || '').slice(0, 10)) + '</td><td>' + esc(String(sub.to_date || '').slice(0, 10)) + '</td><td>' + esc(visitsDisplay) + '</td><td>' + actionBtns(['delete', 'info', 'edit', 'pay', 'payments'], 'data-type="subscription" data-id="' + subId + '"') + '</td></tr>';
```
with:
```javascript
            html += '<tr' + cls + ' data-type="subscription" data-id="' + subId + '"><td>' + subId + '</td><td>' + esc(sub.membership_name || '') + '</td><td>' + Number(sub.fee || 0).toFixed(2) + '</td><td>' + Number(sub.paid || 0).toFixed(2) + '</td><td>' + esc(String(sub.from_date || '').slice(0, 10)) + '</td><td>' + esc(String(sub.to_date || '').slice(0, 10)) + '</td><td>' + esc(visitsDisplay) + '</td><td>' + actionBtns(['delete', 'info', 'edit', 'pay', 'payments', 'visit'], 'data-type="subscription" data-id="' + subId + '"') + '</td></tr>';
```

- [ ] **Step 2: Commit list rendering changes**

Run:
```bash
git add dist/part2.js
git commit -m "feat: render visit button next to each subscription in subscriber list"
```

---

### Task 5: Route visit Action and Clean Info Modal in part3.js

**Files:**
- Modify: `D:/AI/Gym Project/Theeb-Project/dist/part3.js`

- [ ] **Step 1: Route visit action in handleActionClick()**

Insert the routing handler at the start of `handleActionClick` (around [part3.js:1232](file:///D:/AI/Gym%20Project/Theeb-Project/dist/part3.js#L1232)):

```javascript
    if (action === 'visit' && type === 'subscription') {
        openAddCheckinForSubscriptionModal(id);
        return;
    }
```

- [ ] **Step 2: Remove checkout date from check-in info modal**

In [part3.js:1271-1273](file:///D:/AI/Gym%20Project/Theeb-Project/dist/part3.js#L1271-L1273), replace:
```javascript
                    'تاريخ الدخول': c.date,
                    'تاريخ الخروج': c.exit_date || c.exitDate || '—',
                    'الاشتراك': subDateText || '—',
```
with:
```javascript
                    'تاريخ الدخول': c.date,
                    'الاشتراك': subDateText || '—',
```

- [ ] **Step 3: Commit routing & info modal changes**

Run:
```bash
git add dist/part3.js
git commit -m "fix: route visit action and remove exit_date from checkin info modal"
```

---

### Task 6: Implement subscriptionId Support in api.js

**Files:**
- Modify: `D:/AI/Gym Project/Theeb-Project/dist/api.js`

- [ ] **Step 1: Update API.addCheckin() to handle subscriptionId**

In [api.js:1442-1469](file:///D:/AI/Gym%20Project/Theeb-Project/dist/api.js#L1442-L1469), replace:
```javascript
        var trackableSub = null;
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
```
with:
```javascript
        var trackableSub = null;
        if (data && data.subscriptionId) {
            var specificSub = sameSubscriberRows.find(function (sub) {
                return String(sub.id) === String(data.subscriptionId);
            });
            if (specificSub) {
                var specMembership = getMembershipByAny(specificSub.membership_id, specificSub.membership_name);
                var allowsVisits = (specificSub.remaining_visits != null && Number(specificSub.remaining_visits) > 0)
                    || (specificSub.total_visits != null && Number(specificSub.total_visits) > 0)
                    || (specMembership && (specMembership.allow_visits === true || specMembership.allow_visits === 'true' || Number(specMembership.allow_visits || 0) === 1));
                if (allowsVisits) {
                    trackableSub = specificSub;
                }
            }
        }
        if (!trackableSub) {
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
```

- [ ] **Step 2: Commit API logic changes**

Run:
```bash
git add dist/api.js
git commit -m "feat: add subscriptionId override support in API.addCheckin"
```

---

### Task 7: Compile and Rebuild app.js

**Files:**
- Modify: `D:/AI/Gym Project/Theeb-Project/dist/app.js` (compiled output)
- Modify: `D:/AI/Gym Project/Theeb-Project/android-app/www/` (synced output)

- [ ] **Step 1: Execute build pipeline**

Run in `D:/AI/Gym Project/Theeb-Project`:
```powershell
node build.js
```
Expected: output shows characters combined in `app.js` and files synced to Capacitor `android-app/www`.

- [ ] **Step 2: Commit build output to git**

Run:
```bash
git add dist/app.js android-app/www/
git commit -m "build: compile and sync visit button and checkin changes"
```
