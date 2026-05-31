# Standalone Authentication Page and Session Routing Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Completely eliminate the dynamic auth overlay from the DOM and refactor a standalone `/login.html` page with strict session routing and a "Remember Me" toggle.

**Architecture:** We will create `login.html` as the central security portal, redirecting unauthenticated users from `index.html` via client-side boot gates. Session persistence preferences will be handled natively using `localStorage` (if Remember Me is checked) or `sessionStorage` (if unchecked).

**Tech Stack:** HTML5, CSS3, ES5/Browser-compatible JavaScript, Supabase Client Layer

---

### Task 1: Modify `dist/index.html` to Remove Dynamic Auth Overlay

**Files:**
- Modify: `dist/index.html:17-18`

- [ ] **Step 1: Edit `dist/index.html`**

Open `dist/index.html`. Remove `<div id="authRoot"></div>` and hide the dashboard layout by default to prevent a "flash of unauthenticated content" (FOUC) during boot checks.

Replace this section:
```html
  <div id="authRoot"></div>
  <div class="layout" id="layout">
```

With this section:
```html
  <div class="layout" id="layout" style="display: none;">
```

- [ ] **Step 2: Commit**

Run:
```bash
git add dist/index.html
git commit -m "refactor: remove authRoot overlay container from index.html"
```

---

### Task 2: Refactor `dist/boot.js` for Router Redirection

**Files:**
- Modify: `dist/boot.js`

- [ ] **Step 1: Update `getStoredSessionUser` and redirection logic**

Modify `dist/boot.js` to look for user sessions in both `localStorage` and `sessionStorage`. Remove the dynamic overlay injection (`showLoginScreen`), and redirect to `login.html` if unauthenticated.

Replace the entire contents of `dist/boot.js` with this clean implementation:
```javascript
(function() {
    var SESSION_USER_KEY = 'theeb_current_user_v1';
    
    function getStoredSessionUser() {
        try {
            var raw = localStorage.getItem(SESSION_USER_KEY) || sessionStorage.getItem(SESSION_USER_KEY);
            if (!raw) return null;
            var user = JSON.parse(raw);
            return user && user.email ? user : null;
        } catch (e) {
            return null;
        }
    }

    function showToast(msg, type) {
        var t = document.getElementById('toast');
        if (!t) return;
        t.textContent = msg;
        t.className = 'toast show ' + (type || 'info');
        setTimeout(function () {
            t.className = 'toast';
        }, 3000);
    }

    function loadAppJs() {
        if (document.getElementById('appJsScript')) {
            return;
        }
        var script = document.createElement('script');
        script.id = 'appJsScript';
        script.src = 'app.js?v=' + Date.now();
        document.body.appendChild(script);
    }

    function initBoot() {
        var saved = getStoredSessionUser();
        if (saved && saved.email) {
            loadAppJs();
        } else {
            window.location.replace('login.html');
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initBoot);
    } else {
        initBoot();
    }
})();
```

- [ ] **Step 2: Commit**

Run:
```bash
git add dist/boot.js
git commit -m "refactor: boot.js to check dual session storage and redirect to login.html"
```

---

### Task 3: Refactor `dist/part3.js` and Rebuild `dist/app.js`

**Files:**
- Modify: `dist/part3.js`
- Test: `build.js`

- [ ] **Step 1: Refactor `getStoredSessionUser`, `setStoredSessionUser`, `initAuthFlow`, and `handleLogout`**

We will update the core application logic to use both session scopes, replace `showLoginScreen` with router redirection, and completely remove the dynamic modal injection.

Modify the storage handlers and auth flows in `dist/part3.js`:

1. Replace `setStoredSessionUser` and `getStoredSessionUser` (around line 184-201):
```javascript
function setStoredSessionUser(user) {
    if (!user) {
        localStorage.removeItem(SESSION_USER_KEY);
        sessionStorage.removeItem(SESSION_USER_KEY);
        return;
    }
    if (sessionStorage.getItem(SESSION_USER_KEY)) {
        sessionStorage.setItem(SESSION_USER_KEY, JSON.stringify(user));
    } else {
        localStorage.setItem(SESSION_USER_KEY, JSON.stringify(user));
    }
}

function getStoredSessionUser() {
    try {
        var raw = localStorage.getItem(SESSION_USER_KEY) || sessionStorage.getItem(SESSION_USER_KEY);
        if (!raw) return null;
        var user = JSON.parse(raw);
        return user && user.email ? user : null;
    } catch (e) {
        return null;
    }
}
```

2. Replace the entire `showLoginScreen` function (around line 299-353) with:
```javascript
function showLoginScreen() {
    window.location.replace('login.html');
}
```

3. In `handleLogout` (around line 453-466), ensure it redirects:
```javascript
function handleLogout() {
    var body = '<p style="font-size:0.9rem;text-align:center;padding:0.5rem 0">هل أنت متأكد من تسجيل الخروج؟</p>';
    var footer = '<button class="btn-danger" id="logout_yes">نعم، تسجيل الخروج</button><button class="btn-cancel" onclick="closeModal()">إلغاء</button>';
    openModal('تأكيد تسجيل الخروج', body, footer);
    document.getElementById('logout_yes').onclick = function () {
        API.logout().then(function () {
            setCurrentUser(null);
            DATA.users = [];
            showToast('تم تسجيل الخروج', 'success');
            window.location.replace('login.html');
        }).catch(handleApiError);
        closeModal();
    };
}
```

- [ ] **Step 2: Build the combined dashboard code**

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
git commit -m "refactor: update part3.js routing, logout handlers, and rebuild app.js"
```

---

### Task 4: Create Standalone `dist/login.html` Page

**Files:**
- Create: `dist/login.html`

- [ ] **Step 1: Write `dist/login.html`**

Create a beautifully crafted, standalone login page that integrates smoothly with the existing design system and features the "Remember Me" toggle.

Write file contents:
```html
<!doctype html>
<html lang="ar" dir="rtl">

<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Step Fitness Gym - تسجيل الدخول</title>
  <meta name="description" content="تسجيل الدخول لوحة إدارة صالة ستيب فتنس" />
  <link rel="icon" type="image/svg+xml" href="favicon.svg" />
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;500;600;700;800;900&display=swap"
    rel="stylesheet" />
  <link rel="stylesheet" href="styles.css?v=20260531000002" />
  <style>
    .form-checkbox-group {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      margin-top: 1rem;
      margin-bottom: 1.2rem;
      user-select: none;
      cursor: pointer;
    }
    .form-checkbox-group input {
      width: 1.1rem;
      height: 1.1rem;
      margin: 0;
      cursor: pointer;
    }
    .form-checkbox-group label {
      font-size: 0.85rem;
      color: #4b5563;
      margin: 0;
      cursor: pointer;
    }
    .logo-container {
      text-align: center;
      margin-bottom: 1rem;
    }
    .logo-container img {
      height: 80px;
      object-fit: contain;
    }
  </style>
</head>

<body>
  <div class="auth-screen">
    <div class="auth-card">
      <div class="auth-header">
        <div class="logo-container">
          <img src="step%20fitness%20gym%20logo.png" alt="Step Fitness Gym Logo" />
        </div>
        <span class="auth-badge">STEP FITNESS</span>
        <div class="auth-title">تسجيل الدخول</div>
        <div class="auth-subtitle">يرجى تسجيل الدخول للمتابعة إلى لوحة التحكم</div>
      </div>
      <div class="auth-body">
        <form id="loginForm">
          <div class="form-group">
            <label>البريد الإلكتروني</label>
            <input type="email" class="form-control" id="loginEmail" required autocomplete="username" />
          </div>
          <div class="form-group">
            <label>كلمة المرور</label>
            <input type="password" class="form-control" id="loginPassword" required autocomplete="current-password" />
          </div>
          <div class="form-checkbox-group">
            <input type="checkbox" id="rememberMe" checked />
            <label for="rememberMe">تذكرني على هذا الجهاز</label>
          </div>
          <button type="submit" class="auth-submit" id="loginSubmitBtn">دخول</button>
        </form>
      </div>
    </div>
  </div>

  <div class="toast" id="toast"></div>

  <script src="env.js?v=20260531000002"></script>
  <script src="api.js?v=20260531000002"></script>
  <script>
    (function () {
      var SESSION_USER_KEY = 'theeb_current_user_v1';

      // 1. Gate: if already logged in, redirect to index.html immediately
      var saved = localStorage.getItem(SESSION_USER_KEY) || sessionStorage.getItem(SESSION_USER_KEY);
      if (saved) {
        try {
          var u = JSON.parse(saved);
          if (u && u.email) {
            window.location.replace('index.html');
            return;
          }
        } catch(e) {}
      }

      // 2. Submit Handler
      document.addEventListener('DOMContentLoaded', function () {
        var form = document.getElementById('loginForm');
        var toast = document.getElementById('toast');
        
        function showToast(msg, type) {
          toast.textContent = msg;
          toast.className = 'toast show ' + (type || 'info');
          setTimeout(function () {
            toast.className = 'toast';
          }, 3000);
        }

        if (form) {
          form.addEventListener('submit', function (e) {
            e.preventDefault();
            var emailInput = document.getElementById('loginEmail');
            var passwordInput = document.getElementById('loginPassword');
            var rememberCheck = document.getElementById('rememberMe');
            var submitBtn = document.getElementById('loginSubmitBtn');

            var email = emailInput ? String(emailInput.value || '').trim() : '';
            var password = passwordInput ? String(passwordInput.value || '') : '';
            var remember = rememberCheck ? rememberCheck.checked : false;

            if (!email || !password) {
              showToast('يرجى إدخال البريد الإلكتروني وكلمة المرور', 'error');
              return;
            }

            if (!window.API || typeof window.API.login !== 'function') {
              showToast('تعذر الاتصال بالخادم. يرجى المحاولة مرة أخرى.', 'error');
              return;
            }

            if (submitBtn) {
              submitBtn.disabled = true;
              submitBtn.textContent = '...جاري التحقق';
            }

            Promise.resolve(window.API.login(email, password))
              .then(function (res) {
                if (!res || !res.user) throw new Error('بيانات المستخدم غير موجودة');
                
                if (remember) {
                  localStorage.setItem(SESSION_USER_KEY, JSON.stringify(res.user));
                  sessionStorage.removeItem(SESSION_USER_KEY);
                } else {
                  sessionStorage.setItem(SESSION_USER_KEY, JSON.stringify(res.user));
                  localStorage.removeItem(SESSION_USER_KEY);
                }

                if (submitBtn) submitBtn.textContent = 'تم الدخول، جاري التحميل...';
                
                window.location.replace('index.html');
              })
              .catch(function (err) {
                var msg = err && err.message ? err.message : 'البريد الإلكتروني أو كلمة المرور غير صحيحة';
                if (msg.indexOf('Failed to fetch') !== -1) msg = 'فشل الاتصال بقاعدة البيانات. تحقق من الإنترنت.';
                showToast(msg, 'error');
                console.error('Login error:', err);
              })
              .finally(function () {
                if (submitBtn) {
                  submitBtn.disabled = false;
                  if (submitBtn.textContent !== 'تم الدخول، جاري التحميل...') {
                    submitBtn.textContent = 'دخول';
                  }
                }
              });
          });
        }
      });
    })();
  </script>
</body>

</html>
```

- [ ] **Step 2: Commit**

Run:
```bash
git add dist/login.html
git commit -m "feat: add standalone beautiful login.html page with Remember Me functionality"
```
