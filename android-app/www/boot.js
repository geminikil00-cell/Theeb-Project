(function() {
    var SESSION_USER_KEY = 'theeb_current_user_v1';
    
    function getStoredSessionUser() {
        try {
            var raw = localStorage.getItem(SESSION_USER_KEY);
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

    function showLoginScreen() {
        var root = document.getElementById('authRoot');
        var layout = document.getElementById('layout');
        if (!root || !layout) return;

        root.style.display = 'block';
        layout.style.display = 'none';

        root.innerHTML = '<div class="auth-screen"><div class="auth-card"><div class="auth-header"><span class="auth-badge">STEP FITNESS</span><div class="auth-title">تسجيل الدخول</div><div class="auth-subtitle">يرجى تسجيل الدخول للمتابعة إلى لوحة التحكم</div></div><div class="auth-body"><form id="loginForm"><div class="form-group"><label>البريد الإلكتروني</label><input type="email" class="form-control" id="loginEmail" required autocomplete="username" /></div><div class="form-group"><label>كلمة المرور</label><input type="password" class="form-control" id="loginPassword" required autocomplete="current-password" /></div><button type="submit" class="auth-submit" id="loginSubmitBtn">دخول</button></form></div></div></div>';

        var form = document.getElementById('loginForm');
        if (form) {
            form.addEventListener('submit', function (e) {
                e.preventDefault();
                var emailInput = document.getElementById('loginEmail');
                var passwordInput = document.getElementById('loginPassword');
                var submitBtn = document.getElementById('loginSubmitBtn');

                var email = emailInput ? String(emailInput.value || '').trim() : '';
                var password = passwordInput ? String(passwordInput.value || '') : '';

                if (!email || !password) {
                    showToast('يرجى إدخال البريد الإلكتروني وكلمة المرور', 'error');
                    return;
                }

                if (!window.API || typeof window.API.login !== 'function') {
                    showToast('تعذر تهيئة تسجيل الدخول. أعد تحميل الصفحة.', 'error');
                    return;
                }

                if (submitBtn) {
                    submitBtn.disabled = true;
                    submitBtn.textContent = '...جاري الدخول';
                }

                Promise.resolve(window.API.login(email, password))
                    .then(function (res) {
                        if (!res || !res.user) throw new Error('تعذر تسجيل الدخول');
                        localStorage.setItem(SESSION_USER_KEY, JSON.stringify(res.user));
                        
                        if (submitBtn) submitBtn.textContent = 'تم الدخول، جاري التحميل...';
                        
                        loadAppJs();
                    })
                    .catch(function (err) {
                        showToast(err.message || 'خطأ في تسجيل الدخول', 'error');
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
    }

    function loadAppJs() {
        if (document.getElementById('appJsScript')) {
            // Already loaded or loading
            return;
        }
        var script = document.createElement('script');
        script.id = 'appJsScript';
        // Add random query param to bust cache just in case, but keep it simple
        script.src = 'app.js?v=' + Date.now();
        document.body.appendChild(script);
    }

    document.addEventListener('DOMContentLoaded', function() {
        var saved = getStoredSessionUser();
        if (saved && saved.email) {
            // Optimistically load app.js, it will re-validate the session
            loadAppJs();
        } else {
            showLoginScreen();
        }
    });
})();
