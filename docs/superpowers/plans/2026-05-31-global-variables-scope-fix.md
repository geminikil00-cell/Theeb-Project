# Standalone API Layer Global Variables Scope Fix Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Declare safe, fallback global variables for `DATA` and `state` at the top of `dist/api.js` to prevent `ReferenceError` crashes during login.

**Architecture:** We will prepend defensive global variable initialization checks for both `DATA` and `state` at the top of `dist/api.js`. This guarantees that these variables exist during standalone login page execution and are preserved without any conflict when the main dashboard application (`app.js`) is loaded.

**Tech Stack:** JavaScript (ES5/Browser-compatible)

---

### Task 1: Prepend Global Variables to `dist/api.js`

**Files:**
- Modify: `dist/api.js`

- [ ] **Step 1: Edit `dist/api.js`**

Open `dist/api.js` and insert the defensive global initializations at the very top of the file (before any other declarations).

Add these lines at the beginning of the file (before line 1):
```javascript
// ============= SAFE GLOBAL FALLBACKS FOR STANDALONE SCOPE =============
var DATA = typeof DATA !== 'undefined' ? DATA : {
    memberships: [],
    visits: [],
    subscribers: [],
    checkins: [],
    debts: [],
    expenses: [],
    membershipTypes: [],
    employees: [],
    subscriptions: [],
    users: [],
    definitions: [],
    payments: [],
    roles: []
};

var state = typeof state !== 'undefined' ? state : {
    currentPage: 'home',
    charts: [],
    currentFilters: {},
    currentUser: null,
    settings: {
        nightMode: false,
        gymName: '',
        gymPhone: '',
        gymAddress: '',
        language: 'ar',
        smsEnabled: true,
        autoLogout: '30'
    }
};

// ============= API SERVICE LAYER (Supabase Only) =============
```

- [ ] **Step 2: Verify local test runner passes**

Run `node test_login.js` to ensure the API continues to function and authenticate without errors.

Run command:
```bash
node test_login.js
```

Expected Output:
```
Login success: { success: true, user: { ... } }
```

- [ ] **Step 3: Commit**

Run:
```bash
git add dist/api.js
git commit -m "fix: declare safe global fallbacks for DATA and state in api.js"
```
