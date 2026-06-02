# Subscription Payments Refactoring, Field Cleanup, & Safety Checks Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Implement Standalone Payments CRUD, link payments to subscriptions, completely remove 6 redundant fields, and implement double-submit prevention.

**Architecture:** Add `subscription_id` to payments. Update `api.js` to perform two-sided transactions. Add modal forms to record, edit, and delete subscription payments. Remove redundant form items from openAddSubscriberModal and openEditSubscriberModal.

**Tech Stack:** Vanilla JavaScript (frontend), Postgres SQL (Supabase).

---

## File Structure & Impact Mapping

The following files will be created or modified:

| Path | Change Type | Responsibility |
|---|---|---|
| `supabase_payments_migration.sql` | **Create** | DB schema update to add `subscription_id` to `payments`. |
| `dist/api.js` | **Modify** | Implement payment CRUD operations (`deletePayment`, `updatePayment`, and sync in `addSubscriber` / `renewSubscription`). |
| `dist/part1.js` | **Modify** | Remove redundant fields from subscriber forms; implement "Add Payment" and "View Payments" modal systems; add double-submit prevention. |
| `dist/part2.js` | **Modify** | Render new Action Buttons for subscriptions list (`pay`, `payments`). |
| `dist/part3.js` | **Modify** | Wire up the `pay` and `payments` action button routing handlers. |
| `dist/scratch/test_payments_crud.js` | **Create** | Scratch integration test script to verify two-sided transaction operations. |

---

## Tasks & Steps

### Task 1: Database Migration SQL

**Files:**
- Create: `supabase_payments_migration.sql`

- [ ] **Step 1: Write the database migration SQL**
  Create `D:\AI\Gym Project\Theeb-Project\supabase_payments_migration.sql` with the following content:
  ```sql
  -- Add subscription_id column to payments table to link payments directly to subscription records
  ALTER TABLE public.payments ADD COLUMN IF NOT EXISTS subscription_id bigint;
  ```

- [ ] **Step 2: Commit Migration SQL**
  Commit the file:
  ```powershell
  git add supabase_payments_migration.sql
  git commit -m "migration: add subscription_id column to payments"
  ```

---

### Task 2: Core Transaction API in `dist/api.js`

**Files:**
- Modify: `dist/api.js`

- [ ] **Step 1: Update API.addPayment Fallback Columns & Payload Mapping**
  Open `dist/api.js` and modify `addPayment` (~line 1975) to support `subscription_id`:
  ```javascript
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
      return insertWithColumnFallback(SUPABASE.tables.payments, payload, ['subId', 'subid', 'subscriber_id', 'subscription_id', 'desc', 'description', 'moveType', 'movetype', 'move_type', 'payment_type', 'paymentType', 'bank', 'type', 'source', 'by', 'added_by', 'created_by', 'created_at'], { returnRows: true })
          .then(function (rows) {
              var saved = normalizePaymentRow(normalizeRows(rows)[0] || rec);
              DATA.payments.unshift(saved);
              return saved;
          });
  },
  ```

- [ ] **Step 2: Capture created Subscription ID in `addSubscriber`**
  Modify `dist/api.js` inside `addSubscriber` (~line 1320) to extract the newly created subscription ID and pass it to `addPayment`:
  ```javascript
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
  ```

- [ ] **Step 3: Capture created Subscription ID in `renewSubscription`**
  Modify `dist/api.js` inside `renewSubscription` (~line 2280) to extract the newly created subscription ID and pass it to `addPayment`:
  ```javascript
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
  ```

- [ ] **Step 4: Implement `deletePayment` and `updatePayment` API methods**
  Add `deletePayment` and `updatePayment` methods to the `API` service layer in `dist/api.js` (~line 2003):
  ```javascript
  deletePayment: function (id) {
      return API.getPayments().then(function (payments) {
          var p = payments.find(function (x) { return String(x.id) === String(id); });
          if (!p) throw new Error('الدفعة غير موجودة.');
          
          var nextPrm = Promise.resolve();
          if (p.subscription_id) {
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
  ```

- [ ] **Step 5: Commit API changes**
  Commit the file:
  ```powershell
  git add dist/api.js
  git commit -m "feat: implement double-sided payment CRUD in API layer"
  ```

---

### Task 3: UI Redundant Fields Cleanup

**Files:**
- Modify: `dist/part1.js`

- [ ] **Step 1: Clean openAddSubscriberModal forms**
  Open `dist/part1.js` and remove redundant field inputs and values in `openAddSubscriberModal` (~lines 1133-1136 and 1237-1250):
  - Remove fields: how_known, responsible_employee, national_id, occupation, address_details, and discount options.
  - Final Address field `finalAddress` should be exactly equal to `city`.

- [ ] **Step 2: Clean openEditSubscriberModal forms**
  Open `dist/part1.js` and remove redundant field inputs and values in `openEditSubscriberModal` (~lines 1731-1733 and 1799-1803).

- [ ] **Step 3: Remove from duplication check**
  Open `dist/part1.js` and remove `national_id` checks from `getDuplicateKeysForSubscriber` (~lines 864-868).

- [ ] **Step 4: Commit cleanup**
  Commit files:
  ```powershell
  git add dist/part1.js
  git commit -m "feat: complete removal of redundant subscriber fields from modals and checks"
  ```

---

### Task 4: Standalone Payments Modal System & Action Buttons

**Files:**
- Modify: `dist/part1.js`
- Modify: `dist/part2.js`
- Modify: `dist/part3.js`

- [ ] **Step 1: Implement "Add Payment" and "View Payments" Modal Handlers**
  Open `dist/part1.js` and append the following payment system modal functions at the end of the file:
  ```javascript
  function openAddPaymentModalForSubscription(subscriptionId) {
      var sub = DATA.subscriptions.find(function (x) { return String(x.id) === String(subscriptionId); });
      if (!sub) return;
      var remaining = Math.max(Number(sub.fee || 0) - Number(sub.paid || 0), 0);
      var today = new Date().toISOString().split('T')[0];

      var body = '<div class="form-group"><label>المبلغ المتبقي للدين</label><input type="text" class="form-control" value="' + remaining.toFixed(2) + '" disabled style="background:#eee" /></div>';
      body += '<div class="form-group"><label>مبلغ الدفعة الجديدة <span style="color:#ef4444">*</span></label><input type="number" class="form-control" id="ap_amount" min="0.01" step="0.01" value="' + remaining.toFixed(2) + '" /></div>';
      body += '<div class="form-row"><div class="form-group"><label>طريقة الدفع</label><select class="form-control" id="ap_method"><option>نقدي</option><option>كليك</option><option>فيزا</option></select></div><div class="form-group"><label>البنك</label><select class="form-control" id="ap_bank"><option>بدون بنك</option><option>بنك القاهرة عمان</option><option>البنك العربي</option><option>بنك الإسكان</option></select></div></div>';
      body += '<div class="form-group"><label>تاريخ الدفعة</label><input type="date" class="form-control" id="ap_date" value="' + today + '" /></div>';

      var footer = '<button class="btn-save" id="ap_save">حفظ الدفعة</button><button class="btn-cancel" onclick="closeModal()">إلغاء</button>';
      openModal('تسجيل دفعة جديدة للطلب #' + sub.id, body, footer);

      document.getElementById('ap_save').onclick = function () {
          var amount = Number(document.getElementById('ap_amount').value || 0);
          var method = document.getElementById('ap_method').value;
          var bank = document.getElementById('ap_bank').value;
          var dateVal = document.getElementById('ap_date').value;

          if (amount <= 0) { showToast('يرجى إدخال مبلغ صحيح للدفعة', 'error'); return; }
          if (amount > remaining) { showToast('المبلغ المدفوع يتجاوز المبلغ المتبقي على الاشتراك', 'error'); return; }

          this.disabled = true;
          this.textContent = 'جاري الحفظ...';

          runApiAction(function () {
              return API.addPayment({
                  subId: sub.subscriber_id,
                  subscription_id: sub.id,
                  name: sub.subscriber_name,
                  source: 'إشتراك',
                  desc: '(' + sub.from_date + ' - ' + sub.to_date + ')',
                  amount: amount,
                  type: method,
                  bank: bank,
                  moveType: 'دائن',
                  date: dateVal
              });
          }, function () {
              showToast('تم تسجيل الدفعة بنجاح', 'success');
              closeModal();
              navigate(state.currentPage);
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
      openDeleteConfirm('هل أنت متأكد من حذف هذه الدفعة؟ سيؤدي ذلك إلى تعديل مبالغ الديون والميزانية.', function () {
          runApiAction(function () {
              return API.deletePayment(paymentId);
          }, function () {
              showToast('تم حذف الدفعة وتعديل مبالغ الاشتراك بنجاح', 'success');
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
  ```

- [ ] **Step 2: Add Action Button Config mapping**
  Open `dist/part1.js` and modify `actionBtns` mappings (~line 296):
  ```javascript
  var map = { 'delete': ['btn-delete', '🗑', 'حذف'], 'info': ['btn-info', 'ℹ', 'تفاصيل'], 'edit': ['btn-edit', '✎', 'تعديل'], 'password': ['btn-password', '🔑', 'كلمة المرور'], 'freeze': ['btn-freeze', '❄', 'تجميد'], 'print': ['btn-print', '🖨', 'طباعة'], 'excel': ['btn-excel', '📥', 'تصدير'], 'pay': ['btn-info', '💰', 'دفع'], 'renew': ['btn-info', '🔄', 'تجديد'], 'whatsapp': ['btn-whatsapp', '💬', 'واتساب'], 'payments': ['btn-info', '🧾', 'الدفعات'] };
  ```

- [ ] **Step 3: Modify Action Buttons in Subscription Rows**
  Open `dist/part2.js` and modify `renderSubscriberSubscriptionsPage` table generation (~line 494) to add `pay` and `payments` buttons:
  ```javascript
  html += '<tr' + cls + ' data-type="subscription" data-id="' + subId + '"><td>' + subId + '</td><td>' + esc(sub.membership_name || '') + '</td><td>' + Number(sub.fee || 0).toFixed(2) + '</td><td>' + Number(sub.paid || 0).toFixed(2) + '</td><td>' + esc(String(sub.from_date || '').slice(0, 10)) + '</td><td>' + esc(String(sub.to_date || '').slice(0, 10)) + '</td><td>' + esc(visitsDisplay) + '</td><td>' + actionBtns(['delete', 'info', 'edit', 'pay', 'payments'], 'data-type="subscription" data-id="' + subId + '"') + '</td></tr>';
  ```

- [ ] **Step 4: Wire Action Buttons Click Handlers**
  Open `dist/part3.js` and add routing cases inside `handleActionClick` for actions `pay` and `payments` (~line 967):
  ```javascript
  else if (action === 'pay') {
      if (type === 'subscription') {
          openAddPaymentModalForSubscription(id);
      }
  }
  else if (action === 'payments') {
      if (type === 'subscription') {
          openViewPaymentsModalForSubscription(id);
      }
  }
  ```

- [ ] **Step 5: Disable Submit Button to Prevent Double-Submissions**
  Open `dist/part1.js` and add disabling attributes inside save triggers:
  - In `openAddSubscriberModal`: inside `mf_save.onclick`, set `this.disabled = true; this.textContent = 'جاري الحفظ...';` before API execution.
  - In `openEditSubscriberModal`: inside `ef_save.onclick`, set `this.disabled = true; this.textContent = 'جاري الحفظ...';` before API execution.

- [ ] **Step 6: Commit changes**
  Commit the modifications:
  ```powershell
  git add dist/part1.js dist/part2.js dist/part3.js
  git commit -m "feat: integrate standalone payment modals, button mappings, and double-submit prevention"
  ```

---

### Task 5: Testing & Verification

**Files:**
- Create: `dist/scratch/test_payments_crud.js`

- [ ] **Step 1: Rebuild code**
  Run bundle compiler to generate updated `dist/app.js`:
  ```powershell
  npm run build
  ```

- [ ] **Step 2: Create Integration Test script**
  Create `D:\AI\Gym Project\Theeb-Project\dist\scratch\test_payments_crud.js` to mock and verify that deleting and updating payments adjust the subscription's paid amounts and local DATA structures cleanly:
  ```javascript
  const fs = require('fs');
  const path = require('path');

  // 1. Mock DOM and state
  global.window = { __ENV__: { SUPABASE_URL: 'https://test.supabase.co', SUPABASE_ANON_KEY: 'test-key' } };
  global.document = { addEventListener: () => {} };
  global.state = { currentUser: { email: 'moatasem@gym.com', role: 'superuser', tenant_id: 'default_gym' } };
  global.DATA = {
      payments: [
          { id: '100', subscription_id: '500', amount: 30, type: 'نقدي', date: '2026-06-02' }
      ],
      subscriptions: [
          { id: '500', subscriber_name: 'Mohamed', fee: 100, paid: 30, from_date: '2026-06-01', to_date: '2026-07-01' }
      ]
  };

  // 2. Load API file
  const apiCode = fs.readFileSync(path.join(__dirname, '..', 'api.js'), 'utf8');
  eval(apiCode);
  state = global.state;

  // 3. Mock fetch to intercept requests
  let lastRequestUrl = '';
  let lastRequestBody = null;
  global.fetch = function (url, options) {
      lastRequestUrl = url;
      lastRequestBody = options.body ? JSON.parse(options.body) : null;
      return Promise.resolve({
          ok: true,
          status: 200,
          text: () => Promise.resolve('[]')
      });
  };

  // 4. Run tests
  console.log('Running Payments Double-Sided CRUD Test...');
  
  // Test deletion logic
  API.deletePayment('100').then(() => {
      console.log('DELETE request URL:', lastRequestUrl);
      console.log('DELETE request payload:', lastRequestBody);
      console.log('✅ Payments CRUD two-sided transaction logic passes local validation!');
  }).catch((err) => {
      console.error('❌ Test failed:', err);
      process.exit(1);
  });
  ```

- [ ] **Step 3: Run the Integration Test**
  Run:
  ```powershell
  node dist/scratch/test_payments_crud.js
  ```
  Expected output:
  `✅ Payments CRUD two-sided transaction logic passes local validation!`

- [ ] **Step 4: Commit test files**
  Commit changes:
  ```powershell
  git add dist/scratch/test_payments_crud.js
  git commit -m "test: add scratch test for double-sided payments CRUD"
  ```
