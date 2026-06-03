# Design: Unified Subscription Debts & Reporting Synchronization

## 1. Overview
The goal is to ensure the Dashboard, Subscribers Overview, Debts Report, and Subscriber List all display consistent subscription debt numbers. Debts should reflect unpaid active subscriptions that overlap with the current financial cycle (the current calendar month).

## 2. Architecture & Data Flow
- **Single Source of Truth**: A new helper function `getCurrentDebtsRows()` will be defined in `dist/part1.js`. It will filter subscriptions based on overlap with the current month and an unpaid balance.
- **Dashboard & Overview**: `renderHome()` and `renderSubscribersOverview()` in `dist/part2.js` will compute total debts by summing the amounts returned by `getCurrentDebtsRows()`.
- **Debts Report**: `renderReportDebts()` in `dist/part2.js` will use `getCurrentDebtsRows()` as its base row list.
- **Subscriber State Alignment**: `applySubscriberStateFromSubscriptions()` (in `dist/api.js`) and `getSubscriberDebt()` (in `dist/part1.js`) will be updated to sum debt strictly for subscriptions overlapping the current calendar month.
- **Payment Propagation**: `API.addPayment()` in `dist/api.js` will be enhanced to detect if a `subscription_id` is provided. If so, it will automatically patch the subscription's `paid` amount and refresh the local subscriptions cache. This ensures payments act as income AND reduce debts safely in a single operation.
- **UI Payment Flows**: `openPayDebtModal()` in `dist/part1.js` will be simplified to call `API.addPayment()` with the `subscription_id` included, eliminating duplicate API calls.

## 3. Implementation Details
- Add `getCurrentDebtsRows()` to `dist/part1.js`.
- Update `getSubscriberDebt(name)` in `dist/part1.js` to rely on the unified logic.
- Refactor `openPayDebtModal()` in `dist/part1.js` to inject `subscription_id` into `addPayment` and remove explicit `updateSubscriptionDebt` logic.
- In `dist/part2.js`, rewrite `debtsTotal` in `renderHome()` and `renderSubscribersOverview()`.
- In `dist/part2.js`, refactor `renderReportDebts()` to map and filter from `getCurrentDebtsRows()`.
- In `dist/api.js`, update `applySubscriberStateFromSubscriptions()` to respect the current month overlap logic.
- In `dist/api.js`, update `addPayment` to execute a `PATCH` on `SUPABASE.tables.subscriptions` when `rec.subscription_id` exists and `rec.amount > 0`.
