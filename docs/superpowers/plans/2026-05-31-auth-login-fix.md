# Authentication Login Fix Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Fix the gym application login and session validation failures by removing the unsupported PostgREST query cache-buster from Supabase requests.

**Architecture:** We will remove the redundant `_ts` cache-busting query parameter from GET requests in the `nativeSupabaseRequest` function within `dist/api.js`. This resolves the `PGRST100` parser error returned by Supabase, restoring full GET request functionality for login, session validation, and data loading.

**Tech Stack:** JavaScript (ES5/Browser-compatible), Node.js (for local test runner)

---

### Task 1: Remove `_ts` Query Parameter Cache-Busting

**Files:**
- Modify: `dist/api.js:283-290`
- Test: `test_login.js`

- [ ] **Step 1: Write the failing test / Run test to verify it fails**

Run the existing login verification script `test_login.js` using Node to confirm that it currently fails due to the `_ts` cache-busting parameter.

Run command:
```bash
node test_login.js
```

Expected Output:
```
Login failed: Error: Supabase GET failed (400): {"code":"PGRST100","details":"unexpected \"1\" expecting \"not\" or operator (eq, gt, ...)","hint":null,"message":"\"failed to parse filter (1780244097134)\""}
```

- [ ] **Step 2: Modify `dist/api.js` to remove `_ts` cache-busting**

Open `dist/api.js` and edit the `nativeSupabaseRequest` function to remove the conditional block adding `_ts` to GET requests.

Replace this block:
```javascript
function nativeSupabaseRequest(method, table, query, body, options) {
    var opts = options || {};
    var select = opts.select || '*';
    var url = SUPABASE.url + '/rest/v1/' + table + '?select=' + encodeURIComponent(select) + (query || '');
    
    // Add cache busting for GET requests to prevent mobile browser caching
    if (method === 'GET') {
        url += (url.indexOf('?') !== -1 ? '&' : '?') + '_ts=' + Date.now();
    }

    var headers = {
        apikey: SUPABASE.anonKey,
        Authorization: 'Bearer ' + SUPABASE.anonKey,
        'Content-Type': 'application/json'
    };
```

With this clean version:
```javascript
function nativeSupabaseRequest(method, table, query, body, options) {
    var opts = options || {};
    var select = opts.select || '*';
    var url = SUPABASE.url + '/rest/v1/' + table + '?select=' + encodeURIComponent(select) + (query || '');

    var headers = {
        apikey: SUPABASE.anonKey,
        Authorization: 'Bearer ' + SUPABASE.anonKey,
        'Content-Type': 'application/json'
    };
```

- [ ] **Step 3: Run the login test script to verify it passes**

Run `test_login.js` to verify that login now executes successfully without throwing the parser error.

Run command:
```bash
node test_login.js
```

Expected Output:
```
Login success: { success: true, user: { id: '...', name: '...', email: 'superuser@stepfitness.com', role: 'superuser', status: 'active', createdAt: '...', lastLogin: '...' } }
```

- [ ] **Step 4: Commit**

Commit the fix to Git.

Run command:
```bash
git add dist/api.js
git commit -m "fix: remove _ts cache-buster from Supabase requests to fix PGRST100 error"
```
