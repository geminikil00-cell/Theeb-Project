# Subscription Expiry Filtering Fix Design

This design document specifies the changes required to ensure that subscriptions considered "near the end" are strictly filtered by a threshold of 7 days or less, rather than by the current calendar month.

## Requirements

1. **Dashboard Subscription Expiry list ("الاشتراكات التي قاربت على الإنتهاء")**:
   - Must only display subscriptions that expire in the next 7 days (including today), meaning `0 <= remaining_days <= 7`.
   - Subscriptions expiring in 8 days or more should be hidden.
   - Subscriptions that have already expired (remaining days < 0) should be hidden.

2. **Consistency**:
   - The threshold of <= 7 days matches the logic defined in `isSubscriptionCloseToRenew()`, which is used throughout the rest of the application (e.g. notification badge and modal).

## Architecture & Changes

### 1. `dist/part2.js`

We will modify `renderHome()` to replace the calendar month/year filter logic with a days-remaining logic.

#### Code Diff

```diff
     var todayObj = new Date();
     todayObj.setHours(0, 0, 0, 0);
-    var currentMonth = todayObj.getMonth();
-    var currentYear = todayObj.getFullYear();
     var nearRows = DATA.subscriptions.map(function (sub) {
         var toDate = parseDateSafe(sub.to_date || sub.to || sub.subscription_to);
         if (!toDate) return null;
         toDate.setHours(0, 0, 0, 0);
-        if (toDate.getTime() < todayObj.getTime()) return null;
-        if (toDate.getMonth() !== currentMonth || toDate.getFullYear() !== currentYear) return null;
+        var diffDays = Math.ceil((toDate.getTime() - todayObj.getTime()) / (24 * 60 * 60 * 1000));
+        if (diffDays < 0 || diffDays > 7) return null;
         var person = DATA.subscribers.find(function (s) { return String(s.id) === String(sub.subscriber_id || sub.subId || ''); }) || {};
```

### 2. Build Pipeline

After updating `dist/part2.js`, we will execute:
```bash
node build.js
```
This builds `dist/app.js` by combining `part1.js`, `part2.js`, and `part3.js`, and copies the static assets to the `android-app/www/` directory.

## Testing Strategy

1. **Dashboard Display Test**:
   - Verify that subscriptions with 0 to 7 days remaining are displayed under "الاشتراكات التي قاربت على الإنتهاء".
   - Verify that subscriptions with 8 days remaining are not displayed.
   - Verify that already expired subscriptions are not displayed.
