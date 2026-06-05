# Invoice & Voucher System Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Implement a client-side Arabic Invoice and Voucher PDF download system for both Payments Report and Subscriber Subscriptions payment confirmation.

**Architecture:** Load `html2pdf.js` from a CDN, render detailed styled RTL HTML layouts for sandboxed canvas capture, and trigger client-side file saves. Update Payments Report to include a print action, and show an invoice preview modal upon subscriber payment confirmation.

**Tech Stack:** HTML5, CSS3 (Tajawal Font), JavaScript (ES5 standard for target browser compatibility), `html2pdf.js` library via CDN.

---

### Task 1: Load html2pdf.js Library Dependency

**Files:**
- Modify: `dist/index.html`

- [ ] **Step 1: Add the script tag to head or bottom of index.html**

We will add the `html2pdf.js` script tag in [dist/index.html](file:///D:/AI/Gym%20Project/Theeb-Project/dist/index.html) before the bootstrap script:
```html
<<<<
  <script src="/env.js?v=20260531000002"></script>
  <script src="/api.js?v=20260531000002"></script>
  <script src="/boot.js?v=20260531000002"></script>
====
  <script src="https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js"></script>
  <script src="/env.js?v=20260531000002"></script>
  <script src="/api.js?v=20260531000002"></script>
  <script src="/boot.js?v=20260531000002"></script>
>>>>
```

- [ ] **Step 2: Commit changes**
```bash
git add dist/index.html
git commit -m "feat: load html2pdf.js library via CDN in index.html"
```

---

### Task 2: Implement PDF Download and Preview Logic in part1.js

**Files:**
- Modify: `dist/part1.js` (Appends logic and updates modal flow)

- [ ] **Step 1: Append downloadInvoicePdf & showInvoiceConfirmationModal functions**

We append the complete invoice generation and preview functions to the end of [dist/part1.js](file:///D:/AI/Gym%20Project/Theeb-Project/dist/part1.js).
```javascript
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
        subscription = DATA.subscriptions.find(function (x) { return String(x.id) === String(payment.subscription_id || ''); });
    }

    var el = document.createElement('div');
    el.style.position = 'absolute';
    el.style.left = '-9999px';
    el.style.top = '-9999px';
    el.style.width = '800px';
    el.style.direction = 'rtl';
    el.style.fontFamily = "'Tajawal', sans-serif";

    var title = payment.moveType === 'دائن' ? 'سند قبض / فاتورة دفع' : 'سند صرف / دفع مصروف';
    var nameLabel = payment.moveType === 'دائن' ? 'إسم المشترك' : 'الجهة المستفيدة (المستلم)';
    var payeeName = payment.name || 'غير معروف';
    var bankInfo = payment.bank && payment.bank !== 'بدون بنك' ? ' - ' + payment.bank : '';
    var payMethod = payment.type + bankInfo;

    var html = '<div style="padding: 40px; background: #fff; border: 1px solid #ddd; box-sizing: border-box;">';
    html += '  <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #e0a3b2; padding-bottom: 15px; margin-bottom: 25px;">';
    html += '    <div>';
    html += '      <h2 style="margin: 0; color: #a86c75; font-size: 1.8rem; font-weight: 700;">ستيب فتنس جيم</h2>';
    html += '      <p style="margin: 5px 0 0; font-size: 0.9rem; color: #666;">عمان، الأردن | هاتف: 079XXXXXXX</p>';
    html += '    </div>';
    html += '    <img src="/step%20fitness%20gym%20logo.png" style="height: 70px; object-fit: contain;" />';
    html += '  </div>';

    html += '  <div style="text-align: center; margin-bottom: 30px;">';
    html += '    <h3 style="display: inline-block; padding: 8px 35px; background: #f3d9df; border: 1px solid #e0a3b2; border-radius: 4px; color: #a86c75; margin: 0; font-size: 1.3rem; font-weight: 600;">' + title + '</h3>';
    html += '  </div>';

    html += '  <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; background: #fafafa; border: 1px solid #eee; border-radius: 6px; padding: 20px; margin-bottom: 30px; font-size: 0.95rem; line-height: 1.6;">';
    html += '    <div><strong>رقم الحركة / السند:</strong> ' + esc(payment.id || '') + '</div>';
    html += '    <div><strong>التاريخ والوقت:</strong> ' + esc(payment.date || '') + '</div>';
    html += '    <div><strong>' + nameLabel + ':</strong> ' + esc(payeeName) + '</div>';
    html += '    <div><strong>طريقة الدفع:</strong> ' + esc(payMethod) + '</div>';
    html += '    <div><strong>بواسطة:</strong> ' + esc(payment.by || '') + '</div>';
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
        var duration = subscription ? ('(' + subscription.from_date + ' إلى ' + subscription.to_date + ')') : '';
        html += '      <tr>';
        html += '        <td style="padding: 12px; border: 1px solid #eee;">اشتراك عضوية: ' + esc(membName) + '</td>';
        html += '        <td style="padding: 12px; border: 1px solid #eee;">' + esc(duration) + '</td>';
        html += '        <td style="padding: 12px; border: 1px solid #eee; text-align: left;">' + Number(payment.amount || 0).toFixed(2) + '</td>';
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

    el.innerHTML = html;
    document.body.appendChild(el);

    var opt = {
        margin:       10,
        filename:     'invoice_' + payment.id + '.pdf',
        image:        { type: 'jpeg', quality: 0.98 },
        html2canvas:  { scale: 2, useCORS: true, letterRendering: true },
        jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    if (typeof html2pdf !== 'undefined') {
        html2pdf().from(el).set(opt).save().then(function() {
            document.body.removeChild(el);
        }).catch(function(err) {
            console.error('PDF Generation Error:', err);
            document.body.removeChild(el);
            showToast('حدث خطأ أثناء تحميل الفاتورة', 'error');
        });
    } else {
        showToast('تعذر تحميل مكتبة PDF. يرجى التحقق من اتصال الإنترنت.', 'error');
        document.body.removeChild(el);
    }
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
    body += '    <div><strong>بواسطة:</strong> ' + esc(payment.by || '') + '</div>';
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
```

- [ ] **Step 2: Update openAddPaymentModalForSubscription success callback**

We modify the callback inside `openAddPaymentModalForSubscription()` around lines 2764-2768 in [dist/part1.js](file:///D:/AI/Gym%20Project/Theeb-Project/dist/part1.js):
```javascript
<<<<
        }, function () {
            showToast('تم تسجيل الدفعة بنجاح', 'success');
            closeModal();
            navigate(state.currentPage);
        });
====
        }, function (savedPayment) {
            showToast('تم تسجيل الدفعة بنجاح', 'success');
            closeModal();
            navigate(state.currentPage);
            showInvoiceConfirmationModal(savedPayment);
        });
>>>>
```

- [ ] **Step 3: Commit changes**
```bash
git add dist/part1.js
git commit -m "feat: add downloadInvoicePdf and showInvoiceConfirmationModal utility functions in part1.js"
```

---

### Task 3: Add Print Action to Payments Report Page

**Files:**
- Modify: `dist/part2.js`

- [ ] **Step 1: Include print action in payments table rows**

Modify line 848 in [dist/part2.js](file:///D:/AI/Gym%20Project/Theeb-Project/dist/part2.js):
```javascript
<<<<
    rows.forEach(function (r, i) { var cls = i % 2 === 1 ? ' class="row-tinted"' : ''; var createdBy = getRecordCreatorMeta(r).label; html += '<tr' + cls + ' data-type="payment" data-id="' + esc(r.id || '') + '"><td>' + esc(r.id || '') + '</td><td>' + esc(r.name || '') + '</td><td>' + esc(r.subId || '') + '</td><td>' + esc(r.source || '') + '</td><td>' + esc(r.desc || '') + '</td><td>' + Number(r.amount || 0).toFixed(2) + '</td><td>' + esc(r.type || '') + '</td><td>' + esc(r.bank || 'بدون بنك') + '</td><td>' + esc(r.payment_type || '') + '</td><td>' + esc(r.date || '') + '</td><td>' + esc(createdBy) + '</td><td>' + actionBtns(['delete'], 'data-type="payment" data-id="' + esc(r.id || '') + '"') + '</td></tr>' });
====
    rows.forEach(function (r, i) { var cls = i % 2 === 1 ? ' class="row-tinted"' : ''; var createdBy = getRecordCreatorMeta(r).label; html += '<tr' + cls + ' data-type="payment" data-id="' + esc(r.id || '') + '"><td>' + esc(r.id || '') + '</td><td>' + esc(r.name || '') + '</td><td>' + esc(r.subId || '') + '</td><td>' + esc(r.source || '') + '</td><td>' + esc(r.desc || '') + '</td><td>' + Number(r.amount || 0).toFixed(2) + '</td><td>' + esc(r.type || '') + '</td><td>' + esc(r.bank || 'بدون بنك') + '</td><td>' + esc(r.payment_type || '') + '</td><td>' + esc(r.date || '') + '</td><td>' + esc(createdBy) + '</td><td>' + actionBtns(['delete', 'print'], 'data-type="payment" data-id="' + esc(r.id || '') + '"') + '</td></tr>' });
>>>>
```

- [ ] **Step 2: Commit changes**
```bash
git add dist/part2.js
git commit -m "feat: add print action next to each payment in report-payments"
```

---

### Task 4: Route Print Action in part3.js

**Files:**
- Modify: `dist/part3.js`

- [ ] **Step 1: Add logic inside print action handler**

Modify lines 1474-1476 in [dist/part3.js](file:///D:/AI/Gym%20Project/Theeb-Project/dist/part3.js):
```javascript
<<<<
    else if (action === 'print') {
        window.print();
    }
====
    else if (action === 'print') {
        if (type === 'payment') {
            downloadInvoicePdf(id);
        } else {
            window.print();
        }
    }
>>>>
```

- [ ] **Step 2: Commit changes**
```bash
git add dist/part3.js
git commit -m "feat: route print action to downloadInvoicePdf for payments in part3.js"
```

---

### Task 5: Build App and Sync Android Assets

**Files:**
- Run scripts: `build.js`

- [ ] **Step 1: Run the build script**

Run: `node build.js`
Expected: Outputs "Combined app.js: <num> chars" and syncs files to `android-app/www`.

- [ ] **Step 2: Commit changes**
```bash
git add dist/app.js
git commit -m "build: compile app.js with updated invoice feature details"
```
