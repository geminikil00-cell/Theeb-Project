# Design Spec: Subscription Payments Refactoring, Field Cleanup, and Safety Checks

**Date:** 2026-06-02  
**Status:** Approved  
**Author:** Antigravity (Advanced Agentic AI Pair)  

---

## 1. Executive Summary & Goals

The goal of this refactoring is to enhance the financial consistency, input safety, and interface clarity of the Step Fitness Gym dashboard.

### Key Requirements
- **Financial Refactoring (Payments CRUD):** Link payments directly to subscriptions via a new `subscription_id` column. Create a standalone `Add Payment` flow to pay off subscription debts, and support full edit/deletion of individual payments that automatically recalculate subscription balance and global budget metrics.
- **Double-Submit Prevention:** Ensure all modal form submission buttons are disabled immediately upon click, preventing duplicate subscription records.
- **Redundant Fields Cleanup:** Completely remove 6 fields from the database payloads, subscriber listing pages, creation modals, and edit screens to simplify the data entry workspace.

---

## 2. Database Schema Migration

We will add a new nullable column `subscription_id` to the `public.payments` table. This links transactions to the exact subscription.

```sql
-- Add subscription_id column to payments
ALTER TABLE public.payments ADD COLUMN IF NOT EXISTS subscription_id bigint;
```

---

## 3. Core API Updates (`dist/api.js`)

We will update the transaction CRUD operations in `api.js` to ensure two-sided updates (updating payments and the linked subscriptions):

### 3.1 `API.addPayment`
Inject `subscription_id` into payload and update subscription paid amount.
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
    ...
}
```

### 3.2 `API.deletePayment`
Deletes the payment from Supabase and subtracts the deleted amount from the linked subscription's `paid` total.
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
}
```

### 3.3 `API.updatePayment`
Updates the payment details in Supabase and adjusts the linked subscription's `paid` total based on the difference.
```javascript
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
}
```

---

## 4. UI Modals & Actions (`dist/part1.js`)

### 4.1 "Add Payment" Modal
We will add `openAddPaymentModalForSubscription(subscriptionId)` to let users pay off subscription debt cleanly.

### 4.2 "View Payments" Modal
We will add `openViewPaymentsModalForSubscription(subscriptionId)` to list, edit, and delete individual transactions securely.

---

## 5. UI Fields Cleanup

We will remove these 6 fields from the following views in `dist/part1.js` and `dist/part2.js`:
- `openAddSubscriberModal` (Creation form)
- `openEditSubscriberModal` (Edit form)
- `getDuplicateKeysForSubscriber` (Check algorithm keys)

---

## 6. Execution Plan Checkpoints
- [ ] Run database migration command to add `subscription_id` to `payments`.
- [ ] Implement robust `addPayment`, `deletePayment`, and `updatePayment` inside `dist/api.js`.
- [ ] Remove all 6 redundant fields from modals and validation functions inside `dist/part1.js`.
- [ ] Implement TDD/QA test scripts for payments CRUD.
- [ ] Rebuild combined script using `npm run build` and validate locally.
