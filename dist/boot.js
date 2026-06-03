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
        script.src = '/app.js?v=' + Date.now();
        document.body.appendChild(script);
    }

    function initBoot() {
        var saved = getStoredSessionUser();
        if (saved && saved.email) {
            loadAppJs();
        } else {
            window.location.replace('/login.html');
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initBoot);
    } else {
        initBoot();
    }
})();
