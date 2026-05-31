# Standalone Dashboard Layout Display Fix Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Fix the blank white screen issue after login by decoupling `#layout` display logic from the deleted `#authRoot` element inside `dist/part3.js`.

**Architecture:** We will modify `showAppAfterLogin()` inside `dist/part3.js` to dynamically show the layout if it exists, without returning early if the `#authRoot` overlay container is absent. We will then rebuild `dist/app.js`.

**Tech Stack:** JavaScript (ES5/Browser-compatible)

---

### Task 1: Decouple Overlay Check in `dist/part3.js` and Rebuild `dist/app.js`

**Files:**
- Modify: `dist/part3.js`
- Test/Run: `build.js`

- [ ] **Step 1: Edit `dist/part3.js`**

Open `dist/part3.js` and update `showAppAfterLogin()` (around line 308-315) to separate the display transitions.

Replace this block:
```javascript
function showAppAfterLogin() {
    var root = authRootEl();
    var layout = layoutEl();
    if (!root || !layout) return;

    root.style.display = 'none';
    root.innerHTML = '';
    layout.style.display = 'flex';
```

With this safe decoupled implementation:
```javascript
function showAppAfterLogin() {
    var layout = layoutEl();
    if (layout) {
        layout.style.display = 'flex';
    }

    var root = authRootEl();
    if (root) {
        root.style.display = 'none';
        root.innerHTML = '';
    }
```

- [ ] **Step 2: Rebuild the integrated `dist/app.js`**

Run the build script to compile `part1.js`, `part2.js`, and `part3.js` into `dist/app.js`.

Run command:
```bash
node build.js
```

Expected Output:
```
Combined app.js: [N] chars
```

- [ ] **Step 3: Commit**

Run:
```bash
git add dist/part3.js dist/app.js
git commit -m "fix: decouple layout display from missing authRoot container in showAppAfterLogin"
```
