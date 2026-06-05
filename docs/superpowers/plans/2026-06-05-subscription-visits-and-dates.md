# Subscription Visits and Dates Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Remove the "Allow visits" checkbox from membership templates to make visits permanently enabled, show visits count in the subscriber registration and manual renewal forms, and ensure subscriber subscription dates/visits are dynamically auto-filled/recalculated.

**Architecture:** We will modify frontend modals in `dist/part1.js` to simplify membership layout options, add/pre-fill visits count elements in subscriber actions, and enhance change/input listeners for real-time recalculations. Once updated, we compile the changes using `node build.js`.

**Tech Stack:** JavaScript, HTML5, Supabase API Wrapper.

---

### Task 1: Update Add Membership UI (`openAddMembershipModal`)

**Files:**
- Modify: [dist/part1.js](file:///D:/AI/Gym%20Project/Theeb-Project/dist/part1.js#L2239-L2295)

- [ ] **Step 1: Replace HTML layouts and element selections**

Replace the checkbox row and conditional display code with a simple number input for visits count defaulting to `12`.

Target lines 2243-2259:
```javascript
    body += '<div class="form-row"><div class="form-group"><label><input type="checkbox" id="mbf_allow_visits" /> السماح بعدد الزيارات</label></div><div class="form-group" id="mbf_visits_wrap" style="display:none"><label>عدد الزيارات *</label><input type="number" class="form-control" id="mbf_visits_count" min="1" value="10" /></div></div>';
    body += '<div class="form-group"><label>الوصف</label><textarea class="form-control" id="mbf_desc" rows="2"></textarea></div>';
    body += '<div class="form-group"><label><input type="checkbox" id="mbf_show_users" /> إظهار للمشتركين</label></div>';
    var footer = '<button class="btn-save" id="mbf_save">حفظ</button><button class="btn-cancel" onclick="closeModal()">إلغاء</button>';
    openModal('إضافة عضوية جديدة', body, footer);
    var allowVisitsEl = document.getElementById('mbf_allow_visits');
    var visitsWrapEl = document.getElementById('mbf_visits_wrap');
    var visitsCountEl = document.getElementById('mbf_visits_count');

    function syncVisitsUi() {
        var on = allowVisitsEl.checked;
        visitsWrapEl.style.display = on ? 'block' : 'none';
        visitsCountEl.disabled = !on;
    }

    allowVisitsEl.onchange = syncVisitsUi;
    syncVisitsUi();
```

With:
```javascript
    body += '<div class="form-row"><div class="form-group"><label>عدد الزيارات *</label><input type="number" class="form-control" id="mbf_visits_count" min="1" value="12" /></div></div>';
    body += '<div class="form-group"><label>الوصف</label><textarea class="form-control" id="mbf_desc" rows="2"></textarea></div>';
    body += '<div class="form-group"><label><input type="checkbox" id="mbf_show_users" /> إظهار للمشتركين</label></div>';
    var footer = '<button class="btn-save" id="mbf_save">حفظ</button><button class="btn-cancel" onclick="closeModal()">إلغاء</button>';
    openModal('إضافة عضوية جديدة', body, footer);
    var visitsCountEl = document.getElementById('mbf_visits_count');
```

- [ ] **Step 2: Update save logic variables**

Modify lines 2264-2266 (inside `mbf_save.onclick`):
```javascript
        var allowVisits = !!allowVisitsEl.checked;
        var visitsCount = Number(visitsCountEl.value || 0);
        if (allowVisits && visitsCount <= 0) { showToast('يرجى إدخال عدد زيارات صحيح', 'error'); return; }
```

With:
```javascript
        var allowVisits = true;
        var visitsCount = Number(visitsCountEl.value || 12);
        if (visitsCount <= 0) { showToast('يرجى إدخال عدد زيارات صحيح', 'error'); return; }
```

- [ ] **Step 3: Commit changes**
```bash
git add dist/part1.js
git commit -m "feat: simplify add membership modal by removing allow_visits toggle and defaulting to 12 visits"
```

---

### Task 2: Update Edit Membership UI (`openEditMembershipModal`)

**Files:**
- Modify: [dist/part1.js](file:///D:/AI/Gym%20Project/Theeb-Project/dist/part1.js#L2297-L2356)

- [ ] **Step 1: Replace HTML layout and element selection**

Target lines 2303-2320:
```javascript
    body += '<div class="form-row"><div class="form-group"><label><input type="checkbox" id="embf_allow_visits"' + ((m.allow_visits === true || m.allow_visits === 'true' || Number(m.allow_visits || 0) === 1) ? ' checked' : '') + ' /> السماح بعدد الزيارات</label></div><div class="form-group" id="embf_visits_wrap" style="display:none"><label>عدد الزيارات *</label><input type="number" class="form-control" id="embf_visits_count" min="1" value="' + Number(m.visits_count || 0) + '" /></div></div>';
    body += '<div class="form-row"><div class="form-group"><label>أضيف بواسطة (الاسم)</label><input class="form-control" value="' + esc(creatorMeta.username) + '" disabled /></div><div class="form-group"><label>أضيف بواسطة (البريد)</label><input class="form-control" value="' + esc(creatorMeta.email) + '" disabled /></div></div>';
    body += '<div class="form-group"><label>الوصف</label><textarea class="form-control" id="embf_desc" rows="2">' + esc(m.description || '') + '</textarea></div>';
    body += '<div class="form-group"><label><input type="checkbox" id="embf_show_users"' + ((m.show_for_users === true || m.show_for_users === 'true' || Number(m.show_for_users || 0) === 1) ? ' checked' : '') + ' /> إظهار للمشتركين</label></div>';
    openModal('تعديل نوع العضوية', body, '<button class="btn-save" id="embf_save">حفظ</button><button class="btn-cancel" onclick="closeModal()">إلغاء</button>');

    var allowVisitsEl = document.getElementById('embf_allow_visits');
    var visitsWrapEl = document.getElementById('embf_visits_wrap');
    var visitsCountEl = document.getElementById('embf_visits_count');

    function syncEditVisitsUi() {
        var on = allowVisitsEl.checked;
        visitsWrapEl.style.display = on ? 'block' : 'none';
        visitsCountEl.disabled = !on;
    }

    allowVisitsEl.onchange = syncEditVisitsUi;
    syncEditVisitsUi();
```

With:
```javascript
    body += '<div class="form-row"><div class="form-group"><label>عدد الزيارات *</label><input type="number" class="form-control" id="embf_visits_count" min="1" value="' + Number(m.visits_count != null ? m.visits_count : 12) + '" /></div></div>';
    body += '<div class="form-row"><div class="form-group"><label>أضيف بواسطة (الاسم)</label><input class="form-control" value="' + esc(creatorMeta.username) + '" disabled /></div><div class="form-group"><label>أضيف بواسطة (البريد)</label><input class="form-control" value="' + esc(creatorMeta.email) + '" disabled /></div></div>';
    body += '<div class="form-group"><label>الوصف</label><textarea class="form-control" id="embf_desc" rows="2">' + esc(m.description || '') + '</textarea></div>';
    body += '<div class="form-group"><label><input type="checkbox" id="embf_show_users"' + ((m.show_for_users === true || m.show_for_users === 'true' || Number(m.show_for_users || 0) === 1) ? ' checked' : '') + ' /> إظهار للمشتركين</label></div>';
    openModal('تعديل نوع العضوية', body, '<button class="btn-save" id="embf_save">حفظ</button><button class="btn-cancel" onclick="closeModal()">إلغاء</button>');
    var visitsCountEl = document.getElementById('embf_visits_count');
```

- [ ] **Step 2: Update save logic variables**

Modify lines 2325-2327 (inside `embf_save.onclick`):
```javascript
        var allowVisits = !!allowVisitsEl.checked;
        var visitsCount = Number(visitsCountEl.value || 0);
        if (allowVisits && visitsCount <= 0) { showToast('يرجى إدخال عدد زيارات صحيح', 'error'); return; }
```

With:
```javascript
        var allowVisits = true;
        var visitsCount = Number(visitsCountEl.value || 12);
        if (visitsCount <= 0) { showToast('يرجى إدخال عدد زيارات صحيح', 'error'); return; }
```

- [ ] **Step 3: Commit changes**
```bash
git add dist/part1.js
git commit -m "feat: simplify edit membership modal by removing allow_visits toggle"
```

---

### Task 3: Update Manual Renewal Modal (`openManualRenewModal`)

**Files:**
- Modify: [dist/part1.js](file:///D:/AI/Gym%20Project/Theeb-Project/dist/part1.js#L1577-L1708)

- [ ] **Step 1: Add visits field to renewal details wrap layout**

Target lines 1584-1587:
```javascript
    body += '<div id="rf_details_wrap" style="display:block;margin-top:.4rem;padding-top:.4rem;border-top:1px dashed #d1d5db">';
    body += '<div class="form-row"><div class="form-group"><label>إلى تاريخ</label><input type="date" class="form-control" id="rf_to" /></div><div class="form-group"><label>عدد الأيام</label><input type="number" class="form-control" id="rf_days" min="1" value="30" /></div></div>';
    body += '<div class="form-group"><label>المبلغ</label><input type="number" class="form-control" id="rf_fee" /></div>';
    body += '</div>';
```

With:
```javascript
    body += '<div id="rf_details_wrap" style="display:block;margin-top:.4rem;padding-top:.4rem;border-top:1px dashed #d1d5db">';
    body += '<div class="form-row"><div class="form-group"><label>إلى تاريخ</label><input type="date" class="form-control" id="rf_to" /></div><div class="form-group"><label>عدد الأيام</label><input type="number" class="form-control" id="rf_days" min="1" value="30" /></div></div>';
    body += '<div class="form-row"><div class="form-group"><label>عدد الزيارات</label><input type="number" class="form-control" id="rf_visits" min="0" value="12" /></div><div class="form-group"><label>المبلغ</label><input type="number" class="form-control" id="rf_fee" /></div></div>';
    body += '</div>';
```

- [ ] **Step 2: Initialize Visits input variable**

Add variable `renewVisitsInput` in line 1597:
```javascript
    var renewVisitsInput = document.getElementById('rf_visits');
```

- [ ] **Step 3: Update `syncRenewFormFromMembership` to auto-fill visits**

Target lines 1617-1628:
```javascript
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
        calculateRenewToDate();
    }
```

With:
```javascript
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
```

- [ ] **Step 4: Update API submission payload**

Target lines 1688-1701:
```javascript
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
                paymentType: 'تجديد'
            });
        }, function () {
```

With:
```javascript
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
```

- [ ] **Step 5: Commit changes**
```bash
git add dist/part1.js
git commit -m "feat: add visits input, prefilling, and API syncing in manual renew modal"
```

---

### Task 4: Explicit Visits in Automatic Renewal Logic

**Files:**
- Modify: [dist/part1.js](file:///D:/AI/Gym%20Project/Theeb-Project/dist/part1.js#L1557-L1570)

- [ ] **Step 1: Pass `total_visits` in `renewSubscriptionAutomatically`**

Target lines 1557-1570:
```javascript
    runApiAction(function () {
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
            paymentType: 'تجديد'
        });
    }, function () {
```

With:
```javascript
    runApiAction(function () {
        var totalVisits = membership ? (membership.visits_count != null ? membership.visits_count : 12) : 12;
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
        });
    }, function () {
```

- [ ] **Step 2: Commit changes**
```bash
git add dist/part1.js
git commit -m "feat: explicitly pass total_visits in automatic renewal function"
```

---

### Task 5: Dynamic End-Date Calculation in Add Subscriber Modal

**Files:**
- Modify: [dist/part1.js](file:///D:/AI/Gym%20Project/Theeb-Project/dist/part1.js#L1286-L1300)

- [ ] **Step 1: Listen to `input` event on `rowsWrap`**

Add an event listener for `input` on `rowsWrap` so typing days calculates dates instantly.

Target code location (after the `change` listener at line 1299):
```javascript
    });
```

With:
```javascript
    });

    rowsWrap.addEventListener('input', function (e) {
        var row = e.target.closest('.mf-subscription-row');
        if (!row) return;
        if (e.target.classList.contains('mf_days')) {
            calculateToDate(row);
        }
    });
```

- [ ] **Step 2: Commit changes**
```bash
git add dist/part1.js
git commit -m "feat: calculate subscriber subscription end date instantly on input of duration days"
```

---

### Task 6: Build and Verify Compilation

**Files:**
- None

- [ ] **Step 1: Run build script**

Run: `node build.js`
Expected output: Successful build message showing compilation of `app.js` and syncing to target folders.

- [ ] **Step 2: Run syntax verification check**

Run: `node -c dist/app.js`
Expected output: No syntax/compilation errors.

- [ ] **Step 3: Push changes**

Run: `git push`
Expected output: Clean remote push.
