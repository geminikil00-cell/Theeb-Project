# Design Spec: Fix Global Variables Scope (`DATA` and `state`) in standalone API Layer

## Problem Statement
When accessing the standalone `/login.html` page, the browser throws a `ReferenceError: DATA is not defined` or `ReferenceError: state is not defined` when attempting to authenticate.
This happens because `api.js` relies on global variables `DATA` (the database cache) and `state` (the application state), which are declared in `part1.js` (inside `app.js`). Because `app.js` is loaded *only after successful authentication* on the dashboard, these variables are completely undeclared in the scope of `login.html`, leading to fatal runtime crashes.

---

## Proposed Solution
We will declare safe, fallback global variables for both `DATA` and `state` at the top of `dist/api.js`. This guarantees that they are always defined in every context (including the standalone login page and any offline test runners) without overwriting them if they have already been initialized by `app.js`.

### Declarations in `dist/api.js`
```javascript
var DATA = typeof DATA !== 'undefined' ? DATA : {
    subscribers: [],
    checkins: [],
    membershipTypes: [],
    expenses: [],
    employees: [],
    payments: [],
    debts: [],
    definitions: [],
    users: [],
    subscriptions: []
};

var state = typeof state !== 'undefined' ? state : {
    currentUser: null,
    settings: {}
};
```

---

## Verification Plan

### Automated Verification
Update the test runner or run `node test_login.js` to ensure the API layer behaves correctly.

### Manual Verification
1. Open `/login.html` in a private browser window.
2. Open the browser Developer Console.
3. Log in with the standard credentials.
4. Verify that the login completes successfully without throwing `ReferenceError: DATA is not defined` or `ReferenceError: state is not defined` in the console.
