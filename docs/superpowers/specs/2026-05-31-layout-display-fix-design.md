# Design Spec: Fix Empty White Screen After Login

## Problem Statement
After successful login, the application redirects the user to `/index.html`, but they are met with a completely white, empty screen.
This occurs because we hid the `#layout` element by default in `dist/index.html` (adding `style="display: none;"`) to prevent content flashes. However, in `dist/part3.js`, the `showAppAfterLogin()` function attempts to retrieve the deleted `#authRoot` overlay container (`var root = authRootEl()`).
Because `#authRoot` is null, the function triggers an early return checkpoint:
```javascript
if (!root || !layout) return;
```
As a result, the code never executes `layout.style.display = 'flex'`, leaving the dashboard layout permanently hidden.

---

## Proposed Solution
We will refactor `showAppAfterLogin()` in `dist/part3.js` to safely show the layout container (`#layout`) if it exists, without strictly requiring the `#authRoot` overlay element to be present.

### Code Diff in `dist/part3.js`
```diff
 function showAppAfterLogin() {
-    var root = authRootEl();
     var layout = layoutEl();
-    if (!root || !layout) return;
-
-    root.style.display = 'none';
-    root.innerHTML = '';
-    layout.style.display = 'flex';
+    if (layout) {
+        layout.style.display = 'flex';
+    }
+
+    var root = authRootEl();
+    if (root) {
+        root.style.display = 'none';
+        root.innerHTML = '';
+    }
```

---

## Verification Plan

### Automated Verification
After making this edit, compile the dashboard code by running `node build.js` to rebuild `dist/app.js` and verify it has no syntax errors.

### Manual Verification
1. Log in via `login.html`.
2. Confirm you are redirected to `index.html`.
3. Confirm that the dashboard layout displays immediately (no white screen) and data is synchronized correctly.
