# Subscription Expiry Filtering Fix Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Modify the dashboard's subscription expiry list to strictly display active subscriptions expiring in the next 7 days (0 to 7 days left) instead of calendar month-based filtering.

**Architecture:** Modify the `renderHome()` function inside `dist/part2.js` to calculate the exact remaining days (`diffDays`) for each subscription. Filter out subscriptions that are already expired (`diffDays < 0`) or have more than 7 days left (`diffDays > 7`). Run the build script to compile and deploy.

**Tech Stack:** JavaScript, HTML/CSS, Node.js (build script)

---

### Task 1: Update Expiry Filter Logic in part2.js

**Files:**
- Modify: `D:/AI/Gym Project/Theeb-Project/dist/part2.js:266-273`

- [ ] **Step 1: Write the minimal implementation change**

Modify [part2.js](file:///D:/AI/Gym%20Project/Theeb-Project/dist/part2.js#L266-L272) to replace current-month checking with a 0-to-7 days remaining filter.

```javascript
    var todayObj = new Date();
    todayObj.setHours(0, 0, 0, 0);
    var nearRows = DATA.subscriptions.map(function (sub) {
        var toDate = parseDateSafe(sub.to_date || sub.to || sub.subscription_to);
        if (!toDate) return null;
        toDate.setHours(0, 0, 0, 0);
        var diffDays = Math.ceil((toDate.getTime() - todayObj.getTime()) / (24 * 60 * 60 * 1000));
        if (diffDays < 0 || diffDays > 7) return null;
        var person = DATA.subscribers.find(function (s) { return String(s.id) === String(sub.subscriber_id || sub.subId || ''); }) || {};
```

- [ ] **Step 2: Commit changes to git**

Run:
```bash
git add dist/part2.js
git commit -m "fix: update dashboard subscription expiry list filter to 7 days threshold"
```

---

### Task 2: Build and Rebuild dist/app.js

**Files:**
- Modify: `D:/AI/Gym Project/Theeb-Project/dist/app.js` (compiled output)

- [ ] **Step 1: Run build script to compile parts into app.js**

Run command in terminal (directory: `D:/AI/Gym Project/Theeb-Project`):
```powershell
node build.js
```
Expected: output `Combined app.js: <number> chars` and `Synced files to android-app/www`.

- [ ] **Step 2: Verify diff in app.js**

Ensure `dist/app.js` is updated with the new code from `dist/part2.js`.

- [ ] **Step 3: Commit build artifacts to git**

Run:
```bash
git add dist/app.js android-app/www/app.js
git commit -m "build: compile app.js after subscription expiry filter fix"
```
