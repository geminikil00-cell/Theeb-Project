// ============= THEME MANAGEMENT =============
var THEMES = {
    blush_rose: {
        light: {
            '--accent-primary': '#DB2777',
            '--accent-secondary': '#9061F9',
            '--accent-soft': '#FCE7F3',
            '--accent-glow': 'rgba(219, 39, 119, 0.08)',
            '--bg-main': '#FFF8F9',
            '--bg-surface': '#FFFFFF',
            '--bg-sidebar': '#FFF0F3',
            '--text-primary': '#4C2834',
            '--text-muted': '#9C858C',
            '--border-color': '#FFE4E6'
        },
        dark: {
            '--accent-primary': '#DB2777',
            '--accent-secondary': '#9061F9',
            '--accent-soft': '#4C2834',
            '--accent-glow': 'rgba(219, 39, 119, 0.12)',
            '--bg-main': '#251219',
            '--bg-surface': '#331A24',
            '--bg-sidebar': '#200D14',
            '--text-primary': '#FCE7F3',
            '--text-muted': '#BFA5B0',
            '--border-color': '#492835'
        }
    },
    lavender_mist: {
        light: {
            '--accent-primary': '#7C3AED',
            '--accent-secondary': '#C026D3',
            '--accent-soft': '#F3E8FF',
            '--accent-glow': 'rgba(124, 58, 237, 0.08)',
            '--bg-main': '#FAF5FF',
            '--bg-surface': '#FFFFFF',
            '--bg-sidebar': '#F5F3FF',
            '--text-primary': '#2D1F3D',
            '--text-muted': '#8B7A9E',
            '--border-color': '#E9D5FF'
        },
        dark: {
            '--accent-primary': '#A78BFA',
            '--accent-secondary': '#D946EF',
            '--accent-soft': '#2D1F3D',
            '--accent-glow': 'rgba(167, 139, 250, 0.12)',
            '--bg-main': '#120B1E',
            '--bg-surface': '#1C122B',
            '--bg-sidebar': '#0F0A1A',
            '--text-primary': '#F3E8FF',
            '--text-muted': '#A89DB8',
            '--border-color': '#2D1F3D'
        }
    },
    fresh_mint: {
        light: {
            '--accent-primary': '#059669',
            '--accent-secondary': '#06B6D4',
            '--accent-soft': '#D1FAE5',
            '--accent-glow': 'rgba(5, 150, 105, 0.08)',
            '--bg-main': '#F0FDF4',
            '--bg-surface': '#FFFFFF',
            '--bg-sidebar': '#E6FDF0',
            '--text-primary': '#0F2D24',
            '--text-muted': '#7CA095',
            '--border-color': '#D1FAE5'
        },
        dark: {
            '--accent-primary': '#34D399',
            '--accent-secondary': '#22D3EE',
            '--accent-soft': '#0F2D24',
            '--accent-glow': 'rgba(52, 211, 153, 0.12)',
            '--bg-main': '#081C15',
            '--bg-surface': '#122A21',
            '--bg-sidebar': '#051510',
            '--text-primary': '#ECFDF5',
            '--text-muted': '#7CA095',
            '--border-color': '#1B3E32'
        }
    },
    sky_breeze: {
        light: {
            '--accent-primary': '#2563EB',
            '--accent-secondary': '#3B82F6',
            '--accent-soft': '#DBEAFE',
            '--accent-glow': 'rgba(37, 99, 235, 0.08)',
            '--bg-main': '#EFF6FF',
            '--bg-surface': '#FFFFFF',
            '--bg-sidebar': '#E0F2FE',
            '--text-primary': '#1E293B',
            '--text-muted': '#64748B',
            '--border-color': '#E2E8F0'
        },
        dark: {
            '--accent-primary': '#60A5FA',
            '--accent-secondary': '#93C5FD',
            '--accent-soft': '#1E293B',
            '--accent-glow': 'rgba(96, 165, 250, 0.12)',
            '--bg-main': '#0F172A',
            '--bg-surface': '#1E293B',
            '--bg-sidebar': '#0B0F19',
            '--text-primary': '#F8FAFC',
            '--text-muted': '#94A3B8',
            '--border-color': '#334155'
        }
    },
    peach_sorbet: {
        light: {
            '--accent-primary': '#EA580C',
            '--accent-secondary': '#F43F5E',
            '--accent-soft': '#FFEDD5',
            '--accent-glow': 'rgba(234, 88, 12, 0.08)',
            '--bg-main': '#FFF8F6',
            '--bg-surface': '#FFFFFF',
            '--bg-sidebar': '#FFF1EC',
            '--text-primary': '#4A2015',
            '--text-muted': '#9C8078',
            '--border-color': '#FFEDD5'
        },
        dark: {
            '--accent-primary': '#FB923C',
            '--accent-secondary': '#FB7185',
            '--accent-soft': '#4A2015',
            '--accent-glow': 'rgba(251, 146, 60, 0.12)',
            '--bg-main': '#2A120B',
            '--bg-surface': '#3A1E14',
            '--bg-sidebar': '#200D08',
            '--text-primary': '#FFEDD5',
            '--text-muted': '#BFA59D',
            '--border-color': '#4E2A1F'
        }
    },
    strawberry_cream: {
        light: {
            '--accent-primary': '#E11D48',
            '--accent-secondary': '#DB2777',
            '--accent-soft': '#FFE4E6',
            '--accent-glow': 'rgba(225, 29, 72, 0.08)',
            '--bg-main': '#FFF5F6',
            '--bg-surface': '#FFFFFF',
            '--bg-sidebar': '#FFEAEB',
            '--text-primary': '#4C101E',
            '--text-muted': '#9C7E85',
            '--border-color': '#FFE4E6'
        },
        dark: {
            '--accent-primary': '#FB7185',
            '--accent-secondary': '#F472B6',
            '--accent-soft': '#4C101E',
            '--accent-glow': 'rgba(251, 113, 133, 0.12)',
            '--bg-main': '#280811',
            '--bg-surface': '#38141F',
            '--bg-sidebar': '#20040A',
            '--text-primary': '#FFE4E6',
            '--text-muted': '#C4A5AC',
            '--border-color': '#4E1B29'
        }
    },
    cocoa_orchid: {
        light: {
            '--accent-primary': '#854D0E',
            '--accent-secondary': '#C026D3',
            '--accent-soft': '#FEF9C3',
            '--accent-glow': 'rgba(133, 77, 14, 0.08)',
            '--bg-main': '#FCFAF2',
            '--bg-surface': '#FFFFFF',
            '--bg-sidebar': '#F9F6EA',
            '--text-primary': '#37250E',
            '--text-muted': '#8E7E6E',
            '--border-color': '#FEF08A'
        },
        dark: {
            '--accent-primary': '#FACC15',
            '--accent-secondary': '#D946EF',
            '--accent-soft': '#37250E',
            '--accent-glow': 'rgba(250, 204, 21, 0.12)',
            '--bg-main': '#201405',
            '--bg-surface': '#2E1E0F',
            '--bg-sidebar': '#170D03',
            '--text-primary': '#FEF08A',
            '--text-muted': '#BCAFA1',
            '--border-color': '#422F1E'
        }
    },
    matcha_latte: {
        light: {
            '--accent-primary': '#65A30D',
            '--accent-secondary': '#16A34A',
            '--accent-soft': '#ECFCCB',
            '--accent-glow': 'rgba(101, 163, 13, 0.08)',
            '--bg-main': '#F7FDF0',
            '--bg-surface': '#FFFFFF',
            '--bg-sidebar': '#EEF9E4',
            '--text-primary': '#22350C',
            '--text-muted': '#7E906E',
            '--border-color': '#D9F99D'
        },
        dark: {
            '--accent-primary': '#A3E635',
            '--accent-secondary': '#4ADE80',
            '--accent-soft': '#22350C',
            '--accent-glow': 'rgba(163, 230, 53, 0.12)',
            '--bg-main': '#121E06',
            '--bg-surface': '#1E2F10',
            '--bg-sidebar': '#0E1603',
            '--text-primary': '#ECFCCB',
            '--text-muted': '#9AA58E',
            '--border-color': '#2F481B'
        }
    },
    golden_coral: {
        light: {
            '--accent-primary': '#EA580C',
            '--accent-secondary': '#F59E0B',
            '--accent-soft': '#FFEDD5',
            '--accent-glow': 'rgba(234, 88, 12, 0.08)',
            '--bg-main': '#FFFBF7',
            '--bg-surface': '#FFFFFF',
            '--bg-sidebar': '#FFF5E9',
            '--text-primary': '#451E0E',
            '--text-muted': '#967A6D',
            '--border-color': '#FED7AA'
        },
        dark: {
            '--accent-primary': '#F97316',
            '--accent-secondary': '#F59E0B',
            '--accent-soft': '#451E0E',
            '--accent-glow': 'rgba(249, 115, 22, 0.12)',
            '--bg-main': '#240F05',
            '--bg-surface': '#331C0E',
            '--bg-sidebar': '#190902',
            '--text-primary': '#FFE7D9',
            '--text-muted': '#BFA497',
            '--border-color': '#4C2915'
        }
    },
    velvet_night: {
        light: {
            '--accent-primary': '#9333EA',
            '--accent-secondary': '#DB2777',
            '--accent-soft': '#F3E8FF',
            '--accent-glow': 'rgba(147, 51, 234, 0.08)',
            '--bg-main': '#FAF7FD',
            '--bg-surface': '#FFFFFF',
            '--bg-sidebar': '#F5EDFC',
            '--text-primary': '#3B1A5C',
            '--text-muted': '#8F7CA0',
            '--border-color': '#E9D5FF'
        },
        dark: {
            '--accent-primary': '#C084FC',
            '--accent-secondary': '#F472B6',
            '--accent-soft': '#3B1A5C',
            '--accent-glow': 'rgba(192, 132, 252, 0.12)',
            '--bg-main': '#170D22',
            '--bg-surface': '#251735',
            '--bg-sidebar': '#11081A',
            '--text-primary': '#F3E8FF',
            '--text-muted': '#B5A5C7',
            '--border-color': '#3D2456'
        }
    }
};

function applyTheme(themeName) {
    var baseTheme = THEMES[themeName] || THEMES['blush_rose'];
    var isDark = document.documentElement.classList.contains('dark-mode');
    var vars = isDark ? baseTheme.dark : baseTheme.light;
    for (var key in vars) {
        document.documentElement.style.setProperty(key, vars[key]);
    }
}

function changeTheme(themeName) {
    if (!state.settings) state.settings = {};
    state.settings.activeTheme = themeName;
    applyTheme(themeName);
    API.updateSetting('activeTheme', themeName).then(function () {
        showToast('تم تطبيق وحفظ المظهر الجديد', 'success');
    }).catch(handleApiError);
}

// ============= SETTINGS PAGE =============
function renderSettings() {
    var settings = state.settings || {
        nightMode: false,
        gymName: '',
        gymPhone: '',
        gymAddress: '',
        language: 'ar',
        smsEnabled: true,
        autoLogout: '30',
        profileFirstName: '',
        profileLastName: '',
        profilePhone: '',
        profileNationalId: '',
        profileAvatar: '',
        activeTheme: 'blush_rose'
    };
    var html = '<h2 class="page-title">الإعدادات</h2>';

    // Appearance
    html += '<div class="settings-section"><div class="settings-section-title">🎨 المظهر</div>';
    html += '<div class="settings-row"><div><div class="settings-row-label">الوضع الليلي</div><div class="settings-row-desc">تبديل بين الوضع الفاتح والداكن</div></div><div class="settings-row-value"><label class="toggle-switch"><input type="checkbox" id="set_nightMode" ' + (settings.nightMode ? 'checked' : '') + ' onchange="toggleNightMode(this.checked)" /><span class="toggle-slider"></span></label></div></div>';
    html += '<div class="settings-row"><div><div class="settings-row-label">سمة الألوان</div><div class="settings-row-desc">اختر السمة التي تفضلها للوحة التحكم</div></div><div class="settings-row-value"><select class="settings-select" id="set_theme" onchange="changeTheme(this.value)"><option value="blush_rose" ' + (settings.activeTheme === 'blush_rose' ? 'selected' : '') + '>بلش روز (الافتراضي)</option><option value="lavender_mist" ' + (settings.activeTheme === 'lavender_mist' ? 'selected' : '') + '>الخزامى الملكي</option><option value="fresh_mint" ' + (settings.activeTheme === 'fresh_mint' ? 'selected' : '') + '>نعناع منعش</option><option value="sky_breeze" ' + (settings.activeTheme === 'sky_breeze' ? 'selected' : '') + '>نسيم السماء</option><option value="peach_sorbet" ' + (settings.activeTheme === 'peach_sorbet' ? 'selected' : '') + '>خوخ دافئ</option><option value="strawberry_cream" ' + (settings.activeTheme === 'strawberry_cream' ? 'selected' : '') + '>كريم الفراولة</option><option value="cocoa_orchid" ' + (settings.activeTheme === 'cocoa_orchid' ? 'selected' : '') + '>شوكولاتة هادئة</option><option value="matcha_latte" ' + (settings.activeTheme === 'matcha_latte' ? 'selected' : '') + '>شاي الماتشا</option><option value="golden_coral" ' + (settings.activeTheme === 'golden_coral' ? 'selected' : '') + '>مرجان ذهبي</option><option value="velvet_night" ' + (settings.activeTheme === 'velvet_night' ? 'selected' : '') + '>مخمل داكن</option></select></div></div>';
    html += '<div class="settings-row"><div><div class="settings-row-label">اللغة</div><div class="settings-row-desc">لغة واجهة المستخدم</div></div><div class="settings-row-value"><select class="settings-select" id="set_language" onchange="state.settings.language=this.value;debounceSettingSave(\'language\',this.value)"><option value="ar" ' + (settings.language === 'ar' ? 'selected' : '') + '>العربية</option><option value="en" ' + (settings.language === 'en' ? 'selected' : '') + '>English</option></select></div></div>';
    html += '</div>';

    // Gym Info
    html += '<div class="settings-section"><div class="settings-section-title">🏢 معلومات النادي</div>';
    html += '<div class="settings-row"><div><div class="settings-row-label">اسم النادي</div></div><div class="settings-row-value"><input class="settings-input" id="set_gymName" value="' + esc(settings.gymName) + '" oninput="state.settings.gymName=this.value;debounceSettingSave(\'gymName\',this.value)" /></div></div>';
    html += '<div class="settings-row"><div><div class="settings-row-label">رقم الهاتف</div></div><div class="settings-row-value"><input class="settings-input" id="set_gymPhone" value="' + esc(settings.gymPhone) + '" oninput="state.settings.gymPhone=this.value;debounceSettingSave(\'gymPhone\',this.value)" /></div></div>';
    html += '<div class="settings-row"><div><div class="settings-row-label">العنوان</div></div><div class="settings-row-value"><input class="settings-input" id="set_gymAddress" value="' + esc(settings.gymAddress) + '" oninput="state.settings.gymAddress=this.value;debounceSettingSave(\'gymAddress\',this.value)" /></div></div>';
    html += '</div>';

    // System
    html += '<div class="settings-section"><div class="settings-section-title">⚙ إعدادات النظام</div>';
    html += '<div class="settings-row"><div><div class="settings-row-label">قالب رسالة واتساب</div><div class="settings-row-desc">الرسالة التلقائية عند إرسال تنبيه انتهاء الاشتراك ({name} سيعوض باسم المشترك)</div></div><div class="settings-row-value"><textarea class="settings-input" style="min-height:80px;padding:0.5rem" id="set_whatsappTemplate" oninput="state.settings.whatsappTemplate=this.value;debounceSettingSave(\'whatsappTemplate\',this.value)">' + esc(settings.whatsappTemplate || 'عزيزي {name}، نود تذكيرك بأن اشتراكك في النادي قد انتهى أو قارب على الانتهاء. يرجى مراجعة الإدارة للتجديد.') + '</textarea></div></div>';
    html += '<div class="settings-row"><div><div class="settings-row-label">إرسال SMS</div><div class="settings-row-desc">إرسال رسائل نصية للمشتركين</div></div><div class="settings-row-value"><label class="toggle-switch"><input type="checkbox" id="set_sms" ' + (settings.smsEnabled ? 'checked' : '') + ' onchange="state.settings.smsEnabled=this.checked;debounceSettingSave(\'smsEnabled\',this.checked)" /><span class="toggle-slider"></span></label></div></div>';
    if (typeof window !== 'undefined' && window.AndroidNative && typeof window.AndroidNative.getAppVersion === 'function') {
        html += '<div class="settings-row"><div><div class="settings-row-label">تطبيق الأندرويد</div><div class="settings-row-desc">نسخة تطبيق الأندرويد المثبتة حالياً</div></div><div class="settings-row-value"><span style="font-size:0.85rem;color:var(--success-green);font-weight:700">الإصدار v' + esc(window.AndroidNative.getAppVersion()) + '</span></div></div>';
    } else {
        html += '<div class="settings-row"><div><div class="settings-row-label">تطبيق الأندرويد</div><div class="settings-row-desc">تحميل نسخة الأندرويد من لوحة التحكم</div></div><div class="settings-row-value"><a href="StepFitness.apk" class="btn-save" style="text-decoration:none;display:inline-block;text-align:center" download>📥 تحميل APK</a></div></div>';
    }
    html += '<div class="settings-row"><div><div class="settings-row-label">تسجيل الخروج التلقائي</div><div class="settings-row-desc">مدة عدم النشاط قبل تسجيل الخروج (بالدقائق)</div></div><div class="settings-row-value"><input type="number" class="settings-input" style="width:80px" id="set_autoLogout" value="' + esc(settings.autoLogout) + '" min="5" max="120" onchange="state.settings.autoLogout=this.value;API.updateSetting(\'autoLogout\',this.value).then(function(){showToast(\'تم الحفظ\',\'success\')}).catch(handleApiError)" /></div></div>';
    html += '</div>';

    // Account
    html += '<div class="settings-section"><div class="settings-section-title">👤 الحساب</div>';
    html += '<div class="settings-row"><div><div class="settings-row-label">تغيير كلمة المرور</div><div class="settings-row-desc">تحديث كلمة مرور حسابك</div></div><div class="settings-row-value"><button class="btn-save" onclick="openChangePasswordModal()">تغيير كلمة المرور</button></div></div>';
    html += '<div class="settings-row"><div><div class="settings-row-label">معلومات الجلسة</div><div class="settings-row-desc">آخر دخول: ' + new Date().toLocaleDateString('ar-EG') + ' ' + new Date().toLocaleTimeString('ar-EG') + '</div></div><div class="settings-row-value"><span style="font-size:0.8rem;color:var(--success-green);font-weight:700">● متصل</span></div></div>';
    html += '</div>';

    // Logout
    html += '<div class="settings-section" style="text-align:center;padding:1.5rem"><button class="logout-btn" style="margin:0 auto" onclick="handleLogout()">⏻ تسجيل الخروج</button></div>';
    return html;
}

function getCurrentProfileEmployee() {
    if (!state.currentUser) return null;
    var currentEmail = normalizeText(state.currentUser.email || '');
    if (!currentEmail) return null;
    return (DATA.employees || []).find(function (e) {
        return normalizeText(e.email || '') === currentEmail;
    }) || null;
}

function renderProfile() {
    var settings = state.settings || {};
    var currentUser = state.currentUser || {};
    var employee = getCurrentProfileEmployee();

    var firstName = String(settings.profileFirstName || '').trim();
    var lastName = String(settings.profileLastName || '').trim();
    if (!firstName && currentUser.name) {
        var parts = String(currentUser.name || '').trim().split(/\s+/);
        firstName = parts[0] || '';
        lastName = parts.slice(1).join(' ');
    }

    var phone = String(settings.profilePhone || employee && employee.phone || '').trim();
    var nationalId = String(settings.profileNationalId || employee && employee.national_id || '').trim();
    var avatar = String(settings.profileAvatar || '').trim();
    var email = String(currentUser.email || '').trim();

    var html = '<div class="profile-page">';
    html += '<h2 class="page-title">الملف الشخصي</h2>';
    html += '<div class="profile-card">';
    html += '<div class="profile-row"><label class="profile-label">اسم المستخدم</label><input class="form-control" value="' + esc(email || '—') + '" disabled /></div>';
    html += '<div class="profile-avatar-wrap">';
    html += '<img id="profileAvatarPreview" class="profile-avatar" src="' + esc(avatar || '/profile.png') + '" onerror="this.src=\'/profile.png\'" alt="الصورة الشخصية" />';
    html += '<label class="profile-label">الصورة الشخصية</label>';
    html += '<input type="file" class="form-control" id="profileAvatarInput" accept="image/*" onchange="handleProfileAvatarChange(event)" />';
    html += '</div>';
    html += '<div class="profile-row"><label class="profile-label">الإسم الأول <span style="color:#ef4444">*</span></label><input class="form-control" id="profileFirstName" value="' + esc(firstName) + '" /></div>';
    html += '<div class="profile-row"><label class="profile-label">إسم العائلة <span style="color:#ef4444">*</span></label><input class="form-control" id="profileLastName" value="' + esc(lastName) + '" /></div>';
    html += '<div class="profile-row"><label class="profile-label">رقم الهاتف <span style="color:#ef4444">*</span></label><input class="form-control" id="profilePhone" value="' + esc(phone) + '" /></div>';
    html += '<div class="profile-row"><label class="profile-label">رقم الهوية</label><input class="form-control" id="profileNationalId" value="' + esc(nationalId) + '" /></div>';
    html += '<div class="profile-actions"><button class="btn-save" id="profileSaveBtn" onclick="saveProfilePage()">حفظ</button></div>';
    html += '</div></div>';
    return html;
}

function handleProfileAvatarChange(event) {
    var input = event && event.target;
    if (!input || !input.files || !input.files[0]) return;
    var file = input.files[0];
    if (!String(file.type || '').toLowerCase().startsWith('image/')) {
        showToast('يرجى اختيار صورة فقط', 'error');
        input.value = '';
        return;
    }
    var reader = new FileReader();
    reader.onload = function (ev) {
        var dataUrl = String(ev && ev.target && ev.target.result || '');
        if (!dataUrl) return;
        state.settings.profileAvatar = dataUrl;
        var preview = document.getElementById('profileAvatarPreview');
        if (preview) preview.src = dataUrl;
    };
    reader.readAsDataURL(file);
}

function saveProfilePage() {
    var firstName = String(document.getElementById('profileFirstName') && document.getElementById('profileFirstName').value || '').trim();
    var lastName = String(document.getElementById('profileLastName') && document.getElementById('profileLastName').value || '').trim();
    var phone = String(document.getElementById('profilePhone') && document.getElementById('profilePhone').value || '').trim();
    var nationalId = String(document.getElementById('profileNationalId') && document.getElementById('profileNationalId').value || '').trim();
    var avatar = String(state.settings && state.settings.profileAvatar || '').trim();

    if (!firstName) {
        showToast('يرجى إدخال الإسم الأول', 'error');
        return;
    }
    if (!lastName) {
        showToast('يرجى إدخال إسم العائلة', 'error');
        return;
    }
    if (!phone) {
        showToast('يرجى إدخال رقم الهاتف', 'error');
        return;
    }

    var fullName = (firstName + ' ' + lastName).trim();
    if (state.currentUser) {
        state.currentUser.name = fullName;
        setStoredSessionUser(state.currentUser);
        updateCurrentUserLabel();
    }

    state.settings.profileFirstName = firstName;
    state.settings.profileLastName = lastName;
    state.settings.profilePhone = phone;
    state.settings.profileNationalId = nationalId;
    state.settings.profileAvatar = avatar;

    runApiAction(function () {
        var tasks = [
            API.updateSetting('profileFirstName', firstName),
            API.updateSetting('profileLastName', lastName),
            API.updateSetting('profilePhone', phone),
            API.updateSetting('profileNationalId', nationalId),
            API.updateSetting('profileAvatar', avatar)
        ];

        var employee = getCurrentProfileEmployee();
        if (employee && employee.id != null) {
            tasks.push(API.updateEmployee(employee.id, { name: fullName, phone: phone }));
        }

        return Promise.all(tasks);
    }, function () {
        showToast('تم حفظ الملف الشخصي', 'success');
        navigate('profile');
    });
}

function renderReportAccounting() {
    return '<h2 class="page-title">تقارير المحاسبة</h2><p style="color:#999;padding:2rem;text-align:center">إختر أحد التقارير من القائمة الجانبية</p>';
}

var SESSION_USER_KEY = 'theeb_current_user_v1';

function authRootEl() {
    return document.getElementById('authRoot');
}

function layoutEl() {
    return document.getElementById('layout');
}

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

function setCurrentUser(user) {
    state.currentUser = user || null;
    setStoredSessionUser(state.currentUser);
    updateCurrentUserLabel();
    updateSuperuserTabVisibility();
}

function updateCurrentUserLabel() {
    var el = document.getElementById('currentUserLabel');
    if (!el) return;
    if (!state.currentUser) {
        el.textContent = '—';
        return;
    }
    var name = String(state.currentUser.name || state.currentUser.email || '—').trim();
    el.textContent = name;
    
    // Also update notification system here if needed
    updateExpiryNotificationBadge();
}

function updateExpiryNotificationBadge() {
    var expiredOrNear = DATA.subscribers.filter(function(s) {
        return String(s.status || '') !== 'فعال' || isSubscriptionCloseToRenew(s);
    });
    
    var trigger = document.getElementById('expiryNotifications');
    var countEl = document.getElementById('expiryCount');
    
    if (trigger && countEl) {
        if (expiredOrNear.length > 0) {
            trigger.style.display = 'inline-block';
            countEl.textContent = expiredOrNear.length;
        } else {
            trigger.style.display = 'none';
        }
    }
}

function showExpiryNotificationModal() {
    var expiredOrNear = DATA.subscribers.filter(function(s) {
        return String(s.status || '') !== 'فعال' || isSubscriptionCloseToRenew(s);
    });
    
    var body = '<div class="notification-list" style="max-height:400px;overflow-y:auto">';
    if (expiredOrNear.length === 0) {
        body += '<p style="text-align:center;color:#999;padding:1rem">لا توجد اشتراكات منتهية حالياً</p>';
    } else {
        expiredOrNear.forEach(function(s) {
            var statusLabel = String(s.status || '') !== 'فعال' ? '<span style="color:#ef4444">(منتهي)</span>' : '<span style="color:#f59e0b">(قارب على الانتهاء)</span>';
            body += '<div style="padding:0.8rem;border-bottom:1px solid #eee;display:flex;justify-content:space-between;align-items:center">';
            body += '<div><strong>' + esc(s.name) + '</strong> ' + statusLabel + '<div style="font-size:0.8rem;color:#666">' + esc(s.phone || 'بدون هاتف') + '</div></div>';
            body += '<div style="display:flex;gap:0.5rem">';
            body += '<button class="action-btn-sm btn-info" onclick="closeModal();showSubscriberInfo(\'' + esc(s.id) + '\')">ℹ</button>';
            if (s.phone) {
                body += '<button class="action-btn-sm btn-whatsapp" onclick="handleActionClick({dataset:{action:\'whatsapp\',type:\'subscriber\',id:\'' + esc(s.id) + '\'}})">💬</button>';
            }
            body += '<button class="action-btn-sm btn-info" onclick="closeModal();openRenewModal({subId:\'' + esc(s.id) + '\'})">🔄</button>';
            body += '</div></div>';
        });
    }
    body += '</div>';
    
    openModal('تنبيهات انتهاء الاشتراك', body, '<button class="btn-cancel" onclick="closeModal()">إغلاق</button>');
}

function getAddedByLabel(record) {
    return getRecordCreatorMeta(record).label;
}

function updateSuperuserTabVisibility() {
    var tab = document.getElementById('navUserManagement');
    if (!tab) return;

    var show = isCurrentUserSuperuser();
    tab.style.display = show ? 'flex' : 'none';

    if (!show && state.currentPage === 'user-management') {
        navigate('home');
    }
}

function syncCurrentUserRoleFromEmployeeRecord() {
    if (!state.currentUser || isCurrentUserSuperuser()) return;
    var appUserRole = String(state.currentUser.role || '').toLowerCase();
    if (appUserRole && appUserRole !== 'staff') return;
    var currentEmail = normalizeText(state.currentUser.email || '');
    if (!currentEmail) return;
    var employee = (DATA.employees || []).find(function (e) {
        return normalizeText(e.email || '') === currentEmail;
    });
    if (!employee) return;
    var roleName = String(employee.role || '').trim();
    if (!roleName) return;
    state.currentUser.role = roleName;
    setStoredSessionUser(state.currentUser);
}

function showLoginScreen() {
    window.location.replace('/login.html');
}

function showAppAfterLogin() {
    var bootLoader = document.getElementById('bootLoader');
    if (bootLoader) {
        bootLoader.style.display = 'none';
    }
    var layout = layoutEl();
    if (layout) {
        layout.style.display = 'flex';
    }

    var root = authRootEl();
    if (root) {
        root.style.display = 'none';
        root.innerHTML = '';
    }

    Promise.all([
        API.getSettings().then(function (settings) {
            state.settings = Object.assign({}, state.settings, settings || {});
            applyNightModeOnLoad();
        }).catch(function () {
            applyNightModeOnLoad();
        }),
        API.syncAllData().then(function (res) {
            if (!res || !res.success) {
                throw new Error((res && res.error) ? res.error : 'تعذر مزامنة البيانات من Supabase');
            }
        }),
        API.getUsers().catch(function () {
            DATA.users = [];
            return [];
        })
    ]).then(function () {
        syncCurrentUserRoleFromEmployeeRecord();
        return processEmployeeSalaries(true).catch(function () {
            return { added: 0 };
        }).then(function () {
            var page = getInitialPage();
            if (typeof history !== 'undefined' && history.replaceState && !isFileProtocol) {
                try {
                    var urlPath = page === 'home' ? APP_BASE_PATH : APP_BASE_PATH + page;
                    history.replaceState({ page: page }, '', urlPath);
                } catch (historyErr) {
                    console.error(historyErr);
                }
            }
            navigate(page, true);
        });
    }).catch(function (e) {
        handleApiError(e);
        var page = getInitialPage();
        if (typeof history !== 'undefined' && history.replaceState && !isFileProtocol) {
            try {
                var urlPath = page === 'home' ? APP_BASE_PATH : APP_BASE_PATH + page;
                history.replaceState({ page: page }, '', urlPath);
            } catch (historyErr) {
                console.error(historyErr);
            }
        }
        navigate(page, true);
    });
}

function initAuthFlow() {
    return API.ensureSuperuser().then(function () {
        var saved = getStoredSessionUser();
        if (saved && saved.email) {
            return API.validateSessionUser(saved).then(function (validUser) {
                if (validUser) {
                    setCurrentUser(validUser);
                    showAppAfterLogin();
                    return;
                }

                setCurrentUser(null);
                showLoginScreen();
            }).catch(function () {
                setCurrentUser(null);
                showLoginScreen();
            });
        }

        setCurrentUser(null);
        showLoginScreen();
    }).catch(function (err) {
        setCurrentUser(null);
        showLoginScreen();
        handleApiError(err);
    });
}

// ============= NIGHT MODE =============
function toggleNightMode(on) {
    document.documentElement.classList.toggle('dark-mode', on);
    state.settings.nightMode = !!on;
    API.updateSetting('nightMode', on).catch(handleApiError);
    
    var currentTheme = (state.settings && state.settings.activeTheme) ? state.settings.activeTheme : 'blush_rose';
    applyTheme(currentTheme);
    
    showToast(on ? 'تم تفعيل الوضع الليلي' : 'تم إيقاف الوضع الليلي', 'success');
}

function applyNightModeOnLoad() {
    if (state.settings && state.settings.nightMode) {
        document.documentElement.classList.add('dark-mode');
    } else {
        document.documentElement.classList.remove('dark-mode');
    }
    var currentTheme = (state.settings && state.settings.activeTheme) ? state.settings.activeTheme : 'blush_rose';
    applyTheme(currentTheme);
}

// ============= CHANGE PASSWORD MODAL =============
function openChangePasswordModal() {
    var body = '<div class="form-group"><label>كلمة المرور الحالية</label><input type="password" class="form-control" id="cp_current" /></div>';
    body += '<div class="form-group"><label>كلمة المرور الجديدة</label><input type="password" class="form-control" id="cp_new" /></div>';
    body += '<div class="form-group"><label>تأكيد كلمة المرور</label><input type="password" class="form-control" id="cp_confirm" /></div>';
    var footer = '<button class="btn-save" id="cp_save">حفظ</button><button class="btn-cancel" onclick="closeModal()">إلغاء</button>';
    openModal('تغيير كلمة المرور', body, footer);
    document.getElementById('cp_save').onclick = function () {
        var saveBtn = this;
        var n = document.getElementById('cp_new').value, c = document.getElementById('cp_confirm').value;
        if (!n) { showToast('يرجى إدخال كلمة المرور', 'error'); return; }
        if (n !== c) { showToast('كلمة المرور غير متطابقة', 'error'); return; }
        saveBtn.disabled = true;
        saveBtn.textContent = 'جاري الحفظ...';
        API.updateUserPassword(state.currentUser.id, n).then(function () {
            showToast('تم تغيير كلمة المرور بنجاح', 'success');
            closeModal();
        }).catch(function (err) {
            showToast('فشل تغيير كلمة المرور: ' + (err.message || ''), 'error');
            saveBtn.disabled = false;
            saveBtn.textContent = 'حفظ';
        });
    };
}

// ============= LOGOUT =============
function handleLogout() {
    var body = '<p style="font-size:0.9rem;text-align:center;padding:0.5rem 0">هل أنت متأكد من تسجيل الخروج؟</p>';
    var footer = '<button class="btn-danger" id="logout_yes">نعم، تسجيل الخروج</button><button class="btn-cancel" onclick="closeModal()">إلغاء</button>';
    openModal('تأكيد تسجيل الخروج', body, footer);
    document.getElementById('logout_yes').onclick = function () {
        API.logout().then(function () {
            setCurrentUser(null);
            DATA.users = [];
            showToast('تم تسجيل الخروج', 'success');
            window.location.replace('/login.html');
        }).catch(handleApiError);
        closeModal();
    };
}

// ============= FILTER HANDLER =============
function handleFilter() {
    var filters = {};
    document.querySelectorAll('#pageContent .filter-select').forEach(function (s) {
        if (s.value && s.value !== 'الكل') filters[s.dataset.filter || 'filter'] = s.value;
    });
    document.querySelectorAll('#pageContent .filter-input').forEach(function (inp) {
        if (!inp.value) return;
        var key = inp.dataset.filter || '';
        if (!key) {
            key = String(inp.placeholder || '').indexOf('إبحث') !== -1 ? 'search' : 'search';
        }
        filters[key] = inp.value;
    });

    Object.keys(filters).forEach(function (k) {
        if (!/Preset$/i.test(k)) return;
        var preset = String(filters[k] || '').trim().toLowerCase();
        var rangeKey = k.replace(/Preset$/i, '');
        if (!rangeKey) return;
        if (preset === 'all') {
            delete filters[rangeKey];
            return;
        }
        if (preset && preset !== 'custom') {
            var autoRange = buildDateRangeFromPreset(preset);
            if (autoRange) filters[rangeKey] = autoRange;
        }
    });

    if (state.currentPage === 'report-budget') {
        var m = parseInt(filters.budgetMonth) || (new Date().getMonth() + 1);
        var y = parseInt(filters.budgetYear) || new Date().getFullYear();
        filters.dateRange = buildMonthRangeString(m, y);
        filters._budgetFilterTouched = '1';
    }

    state.currentFilters[state.currentPage] = filters;
    navigate(state.currentPage);
    showToast('تم تطبيق الفلتر', 'success');
}

// ============= SUBSCRIBER INFO =============
function showSubscriberInfo(id) {
    var s = DATA.subscribers.find(function (s) { return String(s.id) === String(id); });
    if (!s) return;
    openInfoModal('تفاصيل المشترك', { 'رقم المشترك': s.id, 'الاسم': s.name, 'الهاتف': s.phone, 'العنوان': s.addr, 'الحالة': s.status, 'تاريخ الإنضمام': s.date, 'عدد الاشتراكات': getSubscriberSubscriptionCount(s.id), 'أضيف بواسطة': getAddedByLabel(s) });
}

// ============= TOPBAR SEARCH =============
function getActiveSubscription(subscriberId) {
    var today = new Date();
    today.setHours(0, 0, 0, 0);
    
    var subs = DATA.subscriptions.filter(function (sub) {
        var sid = String(sub.subscriber_id || sub.subId || '');
        if (sid !== String(subscriberId)) return false;

        var fromDate = parseDateSafe(sub.from_date || sub.from || '');
        var toDate = parseDateSafe(sub.to_date || sub.to || '');
        if (fromDate && toDate) {
            fromDate.setHours(0, 0, 0, 0);
            toDate.setHours(0, 0, 0, 0);
            
            // Grace period: extend end date to 5:00 AM the next day
            var graceEnd = new Date(toDate.getTime());
            graceEnd.setDate(graceEnd.getDate() + 1);
            graceEnd.setHours(5, 0, 0, 0);
            
            var nowTime = new Date().getTime();
            if (nowTime < fromDate.getTime() || nowTime > graceEnd.getTime()) return false;
        }

        var statusText = normalizeText(sub.status || '');
        if (statusText && statusText !== normalizeText('فعال')) return false;
        return true;
    });
    
    subs.sort(function (a, b) {
        return String(b.to_date || b.to || '').localeCompare(String(a.to_date || a.to || ''));
    });
    
    return subs[0] || null;
}

function handleTopbarSearchInput(val) {
    var query = val.trim().toLowerCase();
    var dropdown = document.getElementById('topbar-search-suggestions');
    if (!dropdown) return;
    
    if (query.length < 2) {
        dropdown.style.display = 'none';
        return;
    }
    
    var found = DATA.subscribers.filter(function (s) {
        var name = String(s.name || '').toLowerCase();
        var phone = String(s.phone || '');
        return name.indexOf(query) !== -1 || phone.indexOf(query) !== -1;
    });
    
    if (found.length === 0) {
        dropdown.innerHTML = '<div style="padding: 0.75rem; color: var(--text-muted); text-align: center; font-size: 0.85rem;">لا توجد نتائج مطابقة</div>';
        dropdown.style.display = 'block';
        return;
    }
    
    var html = '';
    found.slice(0, 15).forEach(function (sub) {
        var activeSub = getActiveSubscription(sub.id);
        var details = sub.phone || '';
        if (activeSub && activeSub.membership_name) {
            details += (details ? ' - ' : '') + activeSub.membership_name;
        } else {
            details += (details ? ' - ' : '') + 'بدون اشتراك فعال';
        }
        
        html += '<div class="checkin-suggestion-item" onclick="selectTopbarSearchSubscriber(' + sub.id + ', \'' + esc(sub.name).replace(/'/g, "\\'") + '\')" style="text-align: right; padding: 0.6rem 0.85rem; border-bottom: 1px solid var(--border-color); cursor: pointer;">';
        html += '  <div class="checkin-suggestion-name" style="font-weight: 700; font-size: 0.85rem; color: var(--text-primary);">' + esc(sub.name) + '</div>';
        html += '  <div class="checkin-suggestion-details" style="font-size: 0.75rem; color: var(--text-muted); margin-top: 0.15rem;">' + esc(details) + '</div>';
        html += '</div>';
    });
    
    dropdown.innerHTML = html;
    dropdown.style.display = 'block';
}

function selectTopbarSearchSubscriber(id, name) {
    var dropdown = document.getElementById('topbar-search-suggestions');
    if (dropdown) dropdown.style.display = 'none';
    
    var input = document.querySelector('.topbar-search-input');
    if (input) input.value = name;
    
    showTopbarSearchCheckinModal(id);
}

function showTopbarSearchCheckinModal(subscriberId) {
    var s = DATA.subscribers.find(function (x) { return String(x.id) === String(subscriberId); });
    if (!s) return;
    openTopbarSearchCheckinResultsModal([s]);
}

function openTopbarSearchCheckinResultsModal(subscribers) {
    var title = 'تسجيل الدخول للمشتركين (' + subscribers.length + ')';
    var body = '<div style="max-height:400px;overflow-y:auto;direction:rtl;padding:0.5rem;">';
    
    subscribers.forEach(function (s) {
        var activeSub = getActiveSubscription(s.id);
        var membershipText = '';
        var statusText = '';
        var statusColor = '#ef4444'; // red
        
        if (activeSub) {
            membershipText = activeSub.membership_name || activeSub.membership || '';
            var toDateStr = activeSub.to_date || activeSub.to || '';
            if (toDateStr) {
                membershipText += ' (ينتهي بتاريخ: ' + toDateStr + ')';
            }
            var isVisitBased = activeSub.remaining_visits != null || activeSub.total_visits != null;
            if (isVisitBased) {
                var rem = activeSub.remaining_visits != null ? activeSub.remaining_visits : activeSub.total_visits;
                membershipText += ' - الزيارات المتبقية: ' + rem;
            }
            statusText = 'فعال';
            statusColor = '#22c55e'; // green
        } else {
            membershipText = 'لا يوجد اشتراك فعال';
            statusText = 'غير فعال';
        }
        
        body += '<div style="padding: 1rem; border: 1px solid var(--border-color); border-radius: var(--radius-sm); margin-bottom: 0.75rem; background: var(--bg-main); display: flex; justify-content: space-between; align-items: center; gap: 1rem; flex-wrap: wrap;">';
        body += '  <div style="text-align: right;">';
        body += '    <div style="font-weight: 800; font-size: 1.05rem; color: var(--text-primary);">' + esc(s.name) + '</div>';
        body += '    <div style="font-size: 0.85rem; color: var(--text-muted); margin-top: 0.2rem;"><strong>الهاتف:</strong> ' + esc(s.phone || '—') + '</div>';
        body += '    <div style="font-size: 0.85rem; color: var(--text-muted); margin-top: 0.1rem;"><strong>العضوية:</strong> ' + esc(membershipText) + '</div>';
        body += '  </div>';
        body += '  <div style="display: flex; align-items: center; gap: 0.75rem;">';
        body += '    <span style="background: ' + statusColor + '15; color: ' + statusColor + '; padding: 0.25rem 0.6rem; border-radius: 9999px; font-size: 0.75rem; font-weight: bold;">' + esc(statusText) + '</span>';
        body += '    <button onclick="performTopbarClockIn(' + s.id + ', this)" class="btn-save" style="background: var(--accent-primary); color: white; padding: 0.5rem 1rem; font-size: 0.85rem; margin: 0; border: none; border-radius: 6px; cursor: pointer; font-weight: bold;">تسجيل الدخول ⏱</button>';
        body += '    <button onclick="closeModal(); openRenewModal({ subId: ' + s.id + ' })" class="btn-save" style="background: var(--accent-secondary); color: white; padding: 0.5rem 1rem; font-size: 0.85rem; margin: 0; border: none; border-radius: 6px; cursor: pointer; font-weight: bold;">تجديد الاشتراك 🔄</button>';
        body += '  </div>';
        body += '</div>';
    });
    body += '</div>';
    
    openModal(title, body, '<button class="btn-cancel" onclick="closeModal()">إغلاق</button>');
}

function performTopbarClockIn(subscriberId, btn) {
    var subscriber = DATA.subscribers.find(function (s) { return String(s.id) === String(subscriberId); });
    if (!subscriber) {
        showToast('تعذر العثور على المشترك', 'error');
        return;
    }
    
    var activeSub = getActiveSubscription(subscriberId);
    
    if (btn) {
        btn.disabled = true;
        btn.innerHTML = 'جاري...';
    }
    
    runApiAction(function () {
        var now = new Date();
        var localTime = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
        var dateStr = localTime.toISOString().replace('T', ' ').substring(0, 19);
        
        return API.addCheckin({
            subId: subscriber.id,
            name: subscriber.name,
            membership: activeSub ? (activeSub.membership_name || activeSub.membership || '') : 'بدون اشتراك فعال',
            date: dateStr,
            exit_date: ''
        });
    }, function () {
        showToast('تم تسجيل الدخول بنجاح', 'success');
        
        // Clear search input
        var input = document.querySelector('.topbar-search-input');
        if (input) input.value = '';
        
        closeModal();
        
        // Refresh data and re-open the fast selector so the user can record
        // the next entrance immediately without redoing any steps.
        API.syncAllData().then(function () {
            openTopbarCheckinSelectorModal();
        }, function () {
            openTopbarCheckinSelectorModal();
        });
    }, function (err) {
        if (btn) {
            btn.disabled = false;
            btn.innerHTML = 'تسجيل الدخول ⏱';
        }
    });
}

function openTopbarCheckinSelectorModal() {
    var body = '<div class="form-group"><label style="font-weight:bold;display:block;margin-bottom:0.5rem">ابحث عن المشترك لتسجيل الدخول:</label>';
    body += '<input type="text" class="form-control" id="modal_checkin_search" placeholder="اكتب الاسم أو رقم الهاتف للبحث السريع..." autocomplete="off" style="width:100%;margin-bottom:1rem;padding:0.6rem;border-radius:6px;border:1px solid var(--border-color);" /></div>';
    body += '<div id="modal_checkin_list" style="max-height:300px;overflow-y:auto;display:flex;flex-direction:column;gap:8px;"></div>';
    
    var footer = '<button class="btn-cancel" onclick="closeModal()">إلغاء</button>';
    openModal('تسجيل دخول مشترك', body, footer);
    
    var searchInput = document.getElementById('modal_checkin_search');
    var listContainer = document.getElementById('modal_checkin_list');
    
    function renderList(query) {
        var q = (query || '').trim().toLowerCase();
        var filtered = DATA.subscribers;
        if (q) {
            filtered = DATA.subscribers.filter(function (s) {
                var name = String(s.name || '').toLowerCase();
                var phone = String(s.phone || '');
                return name.indexOf(q) !== -1 || phone.indexOf(q) !== -1;
            });
        }
        
        if (filtered.length === 0) {
            listContainer.innerHTML = '<div style="padding:1rem;text-align:center;color:var(--text-muted);">لا توجد نتائج مطابقة</div>';
            return;
        }
        
        var html = '';
        filtered.forEach(function (s) {
            var activeSub = getActiveSubscription(s.id);
            var statusText = activeSub ? 'اشتراك فعال' : 'بدون اشتراك فعال';
            var statusColor = activeSub ? '#22c55e' : '#ef4444';
            
            html += '<div class="checkin-suggestion-item" onclick="confirmTopbarCheckinOnly(' + s.id + ')" style="text-align:right;padding:0.75rem;border:1px solid var(--border-color);border-radius:8px;background:var(--bg-main);cursor:pointer;display:flex;justify-content:space-between;align-items:center;">';
            html += '  <div>';
            html += '    <div style="font-weight:bold;color:var(--text-primary);">' + esc(s.name) + '</div>';
            html += '    <div style="font-size:0.8rem;color:var(--text-muted);margin-top:2px;">الهاتف: ' + esc(s.phone || '—') + '</div>';
            html += '  </div>';
            html += '  <span style="background:' + statusColor + '15;color:' + statusColor + ';padding:0.25rem 0.6rem;border-radius:9999px;font-size:0.75rem;font-weight:bold;">' + statusText + '</span>';
            html += '</div>';
        });
        listContainer.innerHTML = html;
    }
    
    renderList('');
    
    searchInput.oninput = function () {
        renderList(this.value);
    };
    
    if (searchInput) { try { searchInput.focus(); } catch (e) {} }
}

function confirmTopbarCheckinOnly(subscriberId) {
    var s = DATA.subscribers.find(function (x) { return String(x.id) === String(subscriberId); });
    if (!s) return;
    
    var activeSub = getActiveSubscription(subscriberId);
    var membershipText = '';
    var remainingVisitsText = '';
    
    if (activeSub) {
        membershipText = activeSub.membership_name || activeSub.membership || '';
        var toDateStr = activeSub.to_date || activeSub.to || '';
        if (toDateStr) {
            membershipText += ' (ينتهي بتاريخ: ' + toDateStr + ')';
        }
        
        // Calculate remaining visits
        if (activeSub.remaining_visits != null) {
            remainingVisitsText = 'الزيارات المتبقية: ' + activeSub.remaining_visits;
        } else {
            var memb = getMembershipByAny(activeSub.membership_id, activeSub.membership_name);
            if (memb && (memb.allow_visits === true || memb.allow_visits === 'true' || Number(memb.allow_visits || 0) === 1)) {
                var totalVis = Number(activeSub.total_visits != null ? activeSub.total_visits : (memb.visits_count || memb.allowed_visits || 0));
                var usedVis = Number(activeSub.used_visits != null ? activeSub.used_visits : 0);
                var rem = Math.max(totalVis - usedVis, 0);
                remainingVisitsText = 'الزيارات المتبقية: ' + rem;
            } else {
                remainingVisitsText = 'الزيارات المتبقية: غير محدودة ♾️';
            }
        }
    } else {
        membershipText = 'لا يوجد اشتراك فعال';
        remainingVisitsText = 'الزيارات المتبقية: 0';
    }
    
    var body = '<div style="text-align:center;padding:1rem 0;">';
    body += '  <div style="font-size:1.2rem;font-weight:bold;color:var(--text-primary);margin-bottom:0.5rem;">هل تريد تسجيل الدخول للمشترك؟</div>';
    body += '  <div style="font-size:1.4rem;font-weight:800;color:var(--accent-primary);">' + esc(s.name) + '</div>';
    body += '  <div style="font-size:0.9rem;color:var(--text-muted);margin-top:0.5rem;">العضوية الحالية: ' + esc(membershipText) + '</div>';
    body += '  <div style="font-size:1.1rem;font-weight:bold;color:#22c55e;margin-top:0.5rem;background:#22c55e10;padding:0.4rem 0.8rem;border-radius:6px;display:inline-block;">' + esc(remainingVisitsText) + '</div>';
    body += '</div>';
    
    var footer = '<button class="btn-save" id="btn_modal_do_checkin" style="background:var(--accent-primary);color:white;width:100%;font-weight:bold;padding:0.75rem;margin-bottom:0.5rem;">تسجيل الدخول ⏱</button>';
    footer += '<button class="btn-cancel" onclick="closeModal()" style="width:100%;">إلغاء</button>';
    
    openModal('تأكيد تسجيل الدخول', body, footer);
    
    document.getElementById('btn_modal_do_checkin').onclick = function () {
        performTopbarClockIn(subscriberId, this);
    };
}

function openRenewSubscriberSelectorModal() {
    var body = '<div class="form-group"><label style="font-weight:bold;display:block;margin-bottom:0.5rem">ابحث عن المشترك لتجديد اشتراكه:</label>';
    body += '<input type="text" class="form-control" id="modal_renew_search" placeholder="اكتب الاسم أو رقم الهاتف للبحث السريع..." autocomplete="off" style="width:100%;margin-bottom:1rem;padding:0.6rem;border-radius:6px;border:1px solid var(--border-color);" /></div>';
    body += '<div id="modal_renew_list" style="max-height:300px;overflow-y:auto;display:flex;flex-direction:column;gap:8px;"></div>';
    
    var footer = '<button class="btn-cancel" onclick="closeModal()">إلغاء</button>';
    openModal('تجديد الاشتراك - اختيار المشترك', body, footer);
    
    var searchInput = document.getElementById('modal_renew_search');
    var listContainer = document.getElementById('modal_renew_list');
    
    function renderList(query) {
        var q = (query || '').trim().toLowerCase();
        var filtered = DATA.subscribers;
        if (q) {
            filtered = DATA.subscribers.filter(function (s) {
                var name = String(s.name || '').toLowerCase();
                var phone = String(s.phone || '');
                return name.indexOf(q) !== -1 || phone.indexOf(q) !== -1;
            });
        }
        
        if (filtered.length === 0) {
            listContainer.innerHTML = '<div style="padding:1rem;text-align:center;color:var(--text-muted);">لا توجد نتائج مطابقة</div>';
            return;
        }
        
        var html = '';
        filtered.forEach(function (s) {
            var activeSub = getActiveSubscription(s.id);
            var statusText = activeSub ? 'اشتراك فعال' : 'بدون اشتراك فعال';
            var statusColor = activeSub ? '#22c55e' : '#ef4444';
            
            html += '<div class="checkin-suggestion-item" onclick="closeModal(); openRenewModal({ subId: ' + s.id + ' })" style="text-align:right;padding:0.75rem;border:1px solid var(--border-color);border-radius:8px;background:var(--bg-main);cursor:pointer;display:flex;justify-content:space-between;align-items:center;">';
            html += '  <div>';
            html += '    <div style="font-weight:bold;color:var(--text-primary);">' + esc(s.name) + '</div>';
            html += '    <div style="font-size:0.8rem;color:var(--text-muted);margin-top:2px;">الهاتف: ' + esc(s.phone || '—') + '</div>';
            html += '  </div>';
            html += '  <span style="background:' + statusColor + '15;color:' + statusColor + ';padding:0.25rem 0.6rem;border-radius:9999px;font-size:0.75rem;font-weight:bold;">' + statusText + '</span>';
            html += '</div>';
        });
        listContainer.innerHTML = html;
    }
    
    renderList('');
    
    searchInput.oninput = function () {
        renderList(this.value);
    };
}

function handleTopbarSearch() {
    var input = document.querySelector('.topbar-search-input');
    if (!input) return;
    var q = input.value.trim().toLowerCase();
    if (!q) { showToast('يرجى إدخال اسم للبحث', 'error'); return; }
    
    var found = DATA.subscribers.filter(function (s) {
        var name = String(s.name || '').toLowerCase();
        var phone = String(s.phone || '');
        return name.indexOf(q) !== -1 || phone.indexOf(q) !== -1;
    });
    
    if (found.length === 0) { showToast('لم يتم العثور على نتائج', 'error'); return; }
    
    // Hide suggestions dropdown
    var dropdown = document.getElementById('topbar-search-suggestions');
    if (dropdown) dropdown.style.display = 'none';
    
    openTopbarSearchCheckinResultsModal(found);
}

// ============= ROUTING =============
var PAGE_MAP = {
    'home': renderHome,
    'subscribers-overview': renderSubscribersOverview,
    'subscribers-list': renderSubscribersList,
    'subscriber-subscriptions': renderSubscriberSubscriptionsPage,
    'subscribers-checkin': renderCheckins,
    'accounting-overview': renderAccountingOverview,
    'memberships': renderMemberships,
    'expenses': renderExpenses,
    'report-accounting': renderReportAccounting,
    'report-debts': renderReportDebts,
    'report-sales': renderReportSales,
    'report-salaries': renderReportSalaries,
    'report-payments': renderReportPayments,
    'report-budget': renderReportBudget,
    'report-subscribers': renderReportSubscribers,
    'report-subscribers-inactive': renderReportInactiveSubscribers,
    'report-subscribers-operations': renderReportSubscribers,
    'report-subscribers-subscriptions': renderReportSubscriptions,
    'report-subscribers-frozen': renderReportFrozenSubscriptions,
    'report-memberships': renderReportMemberships,
    'employees-overview': renderEmployeesOverview,
    'employees': renderEmployees,
    'roles': renderRoles,
    'user-management': renderUserManagement,
    'definitions': renderDefinitions,
    'settings': renderSettings,
    'profile': renderProfile
};

var APP_BASE_PATH = '/';
var isFileProtocol = typeof window !== 'undefined' && window.location && window.location.protocol === 'file:';

function initAppBasePath() {
    var path = window.location.pathname || '/';
    if (path.slice(-11) === '/index.html') {
        path = path.slice(0, -10);
    }
    var segments = path.split('/').filter(Boolean);
    if (segments.length > 0) {
        var lastSeg = segments[segments.length - 1];
        if (PAGE_MAP && PAGE_MAP[lastSeg]) {
            var pageIndex = path.lastIndexOf(lastSeg);
            APP_BASE_PATH = path.slice(0, pageIndex);
        } else {
            APP_BASE_PATH = path.endsWith('/') ? path : path + '/';
        }
    } else {
        APP_BASE_PATH = '/';
    }
}

function getInitialPage() {
    var path = window.location.pathname || '/';
    if (path.slice(-11) === '/index.html') {
        path = path.slice(0, -10);
    }
    var segments = path.split('/').filter(Boolean);
    if (segments.length > 0) {
        var lastSeg = segments[segments.length - 1];
        if (PAGE_MAP && PAGE_MAP[lastSeg]) {
            return lastSeg;
        }
    }
    return 'home';
}

initAppBasePath();

var PAGE_PERMISSION_MAP = {
    'home': 'home.view',
    'subscribers-overview': 'overview.subscribers',
    'subscribers-list': 'subscribers.view',
    'subscriber-subscriptions': 'subscriptions.view',
    'subscribers-checkin': 'checkins.view',
    'accounting-overview': 'overview.accounting',
    'memberships': 'memberships.view',
    'expenses': 'expenses.view',
    'report-debts': 'reports.debts',
    'report-sales': 'reports.sales_expenses',
    'report-salaries': 'reports.employee_salaries',
    'report-payments': 'reports.payments_overview',
    'report-budget': 'reports.budget',
    'report-subscribers': 'reports.active_subscribers',
    'report-subscribers-operations': 'reports.active_subscribers',
    'report-subscribers-inactive': 'reports.inactive_subscribers',
    'report-subscribers-subscriptions': 'reports.subscriptions',
    'report-subscribers-frozen': 'reports.frozen_subscriptions',
    'report-memberships': 'reports.memberships',
    'employees-overview': 'overview.employees',
    'employees': 'employees.view',
    'roles': 'roles.view',
    'definitions': 'definitions.view',
    'settings': 'settings.view',
    'profile': 'settings.view'
};

function canAccessPage(page) {
    if (!state.currentUser) return false;
    if (isCurrentUserSuperuser()) return true;
    if (page === 'user-management') return false;
    var needed = PAGE_PERMISSION_MAP[page];
    if (!needed) return true;
    return userCan(needed);
}

function canRunAction(action, type) {
    if (isCurrentUserSuperuser()) return true;
    var actionPermissionMap = {
        'subscriber:delete': 'subscribers.delete',
        'subscriber:edit': 'subscribers.edit',
        'subscriber:info': 'subscribers.view',
        'subscriber:freeze': 'subscriptions.freeze',
        'checkin:add': 'checkins.add',
        'checkin:delete': 'checkins.delete',
        'checkin:edit': 'checkins.edit',
        'checkin:info': 'checkins.view',
        'expense:delete': 'expenses.delete',
        'expense:edit': 'expenses.edit',
        'expense:info': 'expenses.view',
        'expense:pay': 'expenses.edit',
        'employee:delete': 'employees.delete',
        'employee:edit': 'employees.edit',
        'employee:info': 'employees.view',
        'employee:password': 'employees.change_password',
        'employee:pay': 'salaries.add',
        'membership:delete': 'memberships.delete',
        'membership:edit': 'memberships.edit',
        'membership:info': 'memberships.view',
        'subscription:delete': 'subscriptions.delete',
        'subscription:edit': 'subscriptions.edit',
        'subscription:info': 'subscriptions.view',
        'subscription:visit': 'checkins.add',
        'role:info': 'roles.view',
        'role:edit': 'roles.edit'
    };
    var lookup = String(type || '') + ':' + String(action || '');
    var needed = actionPermissionMap[lookup];
    return needed ? userCan(needed) : true;
}

function refreshSidebarByPermissions() {
    var nav = document.getElementById('sidebarNav');
    if (!nav) return;
    nav.querySelectorAll('.nav-item[data-page]').forEach(function (btn) {
        var page = btn.dataset.page;
        if (!page) return;
        btn.style.display = canAccessPage(page) ? 'flex' : 'none';
    });
}

function destroyCharts() { state.charts.forEach(function (c) { c.destroy() }); state.charts = []; }

function openAncestorMenus(navItem) {
    var submenu = navItem ? navItem.closest('.nav-submenu') : null;
    while (submenu) {
        submenu.classList.add('open');
        var parentBtn = submenu.previousElementSibling;
        if (parentBtn && parentBtn.classList.contains('nav-item')) {
            parentBtn.classList.add('open');
            submenu = parentBtn.closest('.nav-submenu');
        } else {
            submenu = null;
        }
    }
}

function navigate(page, skipPushState) {
    if (!state.currentUser) return;

    var requestedPage = page;
    if (page === 'user-management' && !isCurrentUserSuperuser()) {
        showToast('هذه الصفحة متاحة للمشرف العام فقط', 'error');
        page = 'home';
    }
    if (!canAccessPage(page)) {
        showToast('ليس لديك صلاحية فتح هذه الصفحة', 'error');
        page = 'home';
    }

    if (typeof history !== 'undefined' && history.pushState && !isFileProtocol) {
        if (!skipPushState || page !== requestedPage) {
            try {
                var urlPath = page === 'home' ? APP_BASE_PATH : APP_BASE_PATH + page;
                if (page !== requestedPage) {
                    history.replaceState({ page: page }, '', urlPath);
                } else {
                    history.pushState({ page: page }, '', urlPath);
                }
            } catch (historyErr) {
                console.error('History API error:', historyErr);
            }
        }
    }

    var pageContent = document.getElementById('pageContent');
    try {
        destroyCharts();
        state.currentPage = page;
        var fn = PAGE_MAP[page] || renderHome;
        pageContent.innerHTML = fn();
        initializeTablePagination();
        if (typeof lucide !== 'undefined' && lucide.createIcons) {
            try { lucide.createIcons(); } catch(e) {}
        }
        refreshSidebarByPermissions();
        document.querySelectorAll('#sidebarNav .nav-item').forEach(function (el) { el.classList.remove('active'); if (el.dataset.page === page) el.classList.add('active') });
        document.querySelectorAll('#sidebarNav .nav-item.sub').forEach(function (el) {
            if (el.dataset.page === page) {
                openAncestorMenus(el);
            }
        });
        setTimeout(function () {
            try {
                renderCharts(page);
            } catch (chartErr) {
                console.error(chartErr);
            }
        }, 100);
    } catch (err) {
        console.error(err);
        if (pageContent) {
            pageContent.innerHTML = '<div style="padding:2rem;text-align:center;color:#b91c1c;background:#fff3f3;border:1px solid #fecaca;border-radius:12px;margin:1rem">حدث خطأ أثناء فتح الصفحة. يرجى تحديث الصفحة.</div>';
        }
        showToast('حدث خطأ أثناء تحميل الصفحة', 'error');
    }
    var sidebar = document.getElementById('sidebar');
    var sidebarOverlay = document.getElementById('sidebarOverlay');
    if (sidebar) sidebar.classList.remove('open');
    if (sidebarOverlay) sidebarOverlay.classList.remove('show');
    var tb = document.getElementById('toggleSidebar');
    if (tb) { tb.innerHTML = '\u2630'; tb.setAttribute('aria-expanded', 'false'); tb.setAttribute('aria-label', 'فتح القائمة'); }
}

// ============= CHARTS =============
function renderCharts(page) {
    if (typeof Chart === 'undefined') return;
    Chart.defaults.font.family = 'Tajawal';
    var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    var colors = ['rgba(244,63,94,0.82)', 'rgba(37,99,235,0.82)', 'rgba(234,179,8,0.86)', 'rgba(14,165,233,0.82)', 'rgba(99,102,241,0.86)', 'rgba(249,115,22,0.86)', 'rgba(202,138,4,0.88)', 'rgba(29,78,216,0.84)', 'rgba(225,29,72,0.82)', 'rgba(8,145,178,0.84)', 'rgba(124,58,237,0.86)', 'rgba(217,119,6,0.88)'];

    function monthIndexFromDate(v) {
        if (!v) return -1;
        var dateStr = String(v).trim();
        var ymdMatch = dateStr.match(/^(\d{4})-(\d{2})-(\d{2})/);
        if (ymdMatch) {
            var monthNum = Number(ymdMatch[2]);
            if (monthNum >= 1 && monthNum <= 12) return monthNum - 1;
        }
        var d = parseDateSafe(v);
        if (!d || isNaN(d.getTime())) return -1;
        return d.getMonth();
    }

    function buildMonthTotals(rows, dateFields) {
        var totals = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
        rows.forEach(function (row) {
            var idx = -1;
            if (!row) return;
            for (var i = 0; i < dateFields.length; i++) {
                var fieldVal = row[dateFields[i]];
                if (!fieldVal) continue;
                idx = monthIndexFromDate(fieldVal);
                if (idx !== -1) break;
            }
            if (idx !== -1 && idx >= 0 && idx < 12) totals[idx] += 1;
        });
        return totals;
    }

    function buildExpensesMonthTotals() {
        var totals = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
        DATA.expenses.forEach(function (e) {
            var idx = monthIndexFromDate(e.date || e.addDate);
            if (idx !== -1) totals[idx] += Number(e.amount || 0);
        });
        return totals;
    }

    function buildGenderCounts() {
        var female = 0;
        var male = 0;
        DATA.subscribers.forEach(function (s) {
            var g = normalizeText(s.gender);
            if (g === 'ذكر') male += 1;
            else if (g === 'أنثى') female += 1;
        });
        return [female, male];
    }

    function buildAgeBuckets() {
        var buckets = { female: [0, 0, 0, 0, 0, 0], male: [0, 0, 0, 0, 0, 0] };
        var bucketLabels = ['0-10', '11-20', '21-30', '31-40', '41-50', '51+'];

        function parseBirthDate(v) {
            if (!v) return null;
            var s = String(v).trim().replace(/\u200f|\u200e/g, '');
            if (!s) return null;
            var iso = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
            if (iso) {
                var id = new Date(Number(iso[1]), Number(iso[2]) - 1, Number(iso[3]));
                return isNaN(id.getTime()) ? null : id;
            }
            var dmy = s.match(/^(\d{1,2})[\/-](\d{1,2})[\/-](\d{4})/);
            if (dmy) {
                var dd = Number(dmy[1]);
                var mm = Number(dmy[2]);
                if (dd >= 1 && dd <= 31 && mm >= 1 && mm <= 12) {
                    var d = new Date(Number(dmy[3]), mm - 1, dd);
                    if (!isNaN(d.getTime())) return d;
                }
            }
            return parseDateSafe(s);
        }

        DATA.subscribers.forEach(function (s) {
            var dob = parseBirthDate(s.birthDate || s.birthdate || s.date_of_birth || s.birth_date);
            if (!dob) return;
            var age = Math.floor((Date.now() - dob.getTime()) / (365.25 * 24 * 60 * 60 * 1000));
            if (!isFinite(age) || age < 0 || age > 120) return;
            var idx = age <= 10 ? 0 : age <= 20 ? 1 : age <= 30 ? 2 : age <= 40 ? 3 : age <= 50 ? 4 : 5;
            if (normalizeText(s.gender) === 'ذكر') buckets.male[idx] += 1;
            else buckets.female[idx] += 1;
        });
        return { labels: bucketLabels, female: buckets.female, male: buckets.male };
    }

    function isCreditMoveType(value) {
        var v = normalizeText(value || 'دائن');
        return v === normalizeText('دائن') || v === 'credit' || v === 'in' || v === '1';
    }

    if (page === 'subscribers-overview') {
        var genderCounts = buildGenderCounts();
        var ageBuckets = buildAgeBuckets();
        var subscriberMonthTotals = buildMonthTotals(DATA.subscribers, ['date', 'created_at']);
        var subscriptionMonthTotals = buildMonthTotals(DATA.subscriptions, ['from_date', 'created_at']);
        var visitMonthTotals = buildMonthTotals(DATA.checkins, ['date']);
        var profitTotals = months.map(function (_, idx) {
            var monthIncome = 0;
            var monthExpense = 0;
            DATA.payments.forEach(function (p) {
                if (monthIndexFromDate(p.date) === idx && isCreditMoveType(p.moveType)) monthIncome += Number(p.amount || 0);
            });
            DATA.expenses.forEach(function (e) {
                if (monthIndexFromDate(e.date || e.addDate) === idx) monthExpense += Number(e.amount || 0);
            });
            return Math.max(monthIncome - monthExpense, 0);
        });

        var pe = document.getElementById('pieChart');
        if (pe) {
            state.charts.push(new Chart(pe, {
                type: 'pie',
                data: { labels: ['إناث', 'ذكور'], datasets: [{ data: genderCounts, backgroundColor: ['#EC4899', '#2563EB'], borderColor: ['#BE185D', '#1D4ED8'], borderWidth: 1 }] },
                options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'top' } } }
            }));
        }

        var ae = document.getElementById('ageChart');
        if (ae) {
            state.charts.push(new Chart(ae, {
                type: 'bar',
                data: { labels: ageBuckets.labels, datasets: [{ label: 'إناث', data: ageBuckets.female, backgroundColor: 'rgba(236,72,153,0.9)', borderColor: 'rgba(190,24,93,1)', borderWidth: 1 }, { label: 'ذكور', data: ageBuckets.male, backgroundColor: 'rgba(37,99,235,0.9)', borderColor: 'rgba(29,78,216,1)', borderWidth: 1 }] },
                options: { responsive: true, maintainAspectRatio: false, scales: { y: { beginAtZero: true } } }
            }));
        }

        var c1 = document.getElementById('monthSubsChart');
        if (c1) {
            state.charts.push(new Chart(c1, {
                type: 'bar',
                data: { labels: months, datasets: [{ label: 'المشتركين', data: subscriberMonthTotals, backgroundColor: colors }] },
                options: { responsive: true, maintainAspectRatio: false, scales: { y: { beginAtZero: true } } }
            }));
        }

        var c2 = document.getElementById('monthSubsChart2');
        if (c2) {
            state.charts.push(new Chart(c2, {
                type: 'bar',
                data: { labels: months, datasets: [{ label: 'الاشتراكات', data: subscriptionMonthTotals, backgroundColor: colors }] },
                options: { responsive: true, maintainAspectRatio: false, scales: { y: { beginAtZero: true } } }
            }));
        }

        var c3 = document.getElementById('visitsChart');
        if (c3) {
            state.charts.push(new Chart(c3, {
                type: 'bar',
                data: { labels: months, datasets: [{ label: 'زيارات', data: visitMonthTotals, backgroundColor: colors }] },
                options: { responsive: true, maintainAspectRatio: false, scales: { y: { beginAtZero: true } } }
            }));
        }

        var c4 = document.getElementById('profitChart');
        if (c4) {
            state.charts.push(new Chart(c4, {
                type: 'bar',
                data: { labels: months, datasets: [{ label: 'ربح', data: profitTotals, backgroundColor: colors }] },
                options: { responsive: true, maintainAspectRatio: false, scales: { y: { beginAtZero: true } } }
            }));
        }
    }
    if (page === 'accounting-overview') {
        var ec = document.getElementById('expensesMonthChart');
        var expensesMonthTotals = buildExpensesMonthTotals();
        if (ec) {
            state.charts.push(new Chart(ec, {
                type: 'bar',
                data: { labels: months, datasets: [{ label: 'المصاريف', data: expensesMonthTotals, backgroundColor: colors }] },
                options: { responsive: true, maintainAspectRatio: false, scales: { y: { beginAtZero: true } } }
            }));
        }
    }
    if (page === 'employees-overview') {
        var empChart = document.getElementById('employeesOverviewChart');
        if (empChart) {
            var employeesMonthTotals = buildMonthTotals(DATA.employees, ['addDate', 'created_at']);
            state.charts.push(new Chart(empChart, {
                type: 'bar',
                data: { labels: months, datasets: [{ label: 'الموظفين', data: employeesMonthTotals, backgroundColor: colors }] },
                options: { responsive: true, maintainAspectRatio: false, scales: { y: { beginAtZero: true } } }
            }));
        }
    }
}

// ============= ACTION BUTTON DELEGATION =============
function handleActionClick(btn) {
    var action = btn.dataset.action;
    var type = btn.dataset.type;
    var id = btn.dataset.id != null ? String(btn.dataset.id) : null;
    var row = btn.closest('tr');

    if (!canRunAction(action, type)) {
        showToast('ليس لديك صلاحية لهذا الإجراء', 'error');
        return;
    }

    if (action === 'visit' && type === 'subscription') {
        openAddCheckinForSubscriptionModal(id);
        return;
    }

    if (action === 'delete') {
        if (type === 'payment') {
            openPaymentDeleteConfirm(
                function() { runApiAction(function () { return API.deletePayment(id, true); }, function () { showToast('تم الحذف وإعادة كدين', 'success'); navigate(state.currentPage); }); },
                function() { runApiAction(function () { return API.deletePayment(id, false); }, function () { showToast('تم الحذف فقط', 'success'); navigate(state.currentPage); }); }
            );
            return;
        }
        openDeleteConfirm('هل أنت متأكد من حذف هذا العنصر؟', function () {
            if (type === 'subscriber') runApiAction(function () { return API.deleteSubscriber(id); }, function () { showToast('تم الحذف', 'success'); navigate(state.currentPage); });
            else if (type === 'checkin') runApiAction(function () { return API.deleteCheckin(id); }, function () { showToast('تم الحذف', 'success'); navigate(state.currentPage); });
            else if (type === 'expense') runApiAction(function () { return API.deleteExpense(id); }, function () { showToast('تم الحذف', 'success'); navigate(state.currentPage); });
            else if (type === 'employee') runApiAction(function () { return API.deleteEmployee(id); }, function () { showToast('تم الحذف', 'success'); navigate(state.currentPage); });
            else if (type === 'membership') runApiAction(function () { return API.deleteMembership(id); }, function () { showToast('تم الحذف', 'success'); navigate(state.currentPage); });
            else if (type === 'user') runApiAction(function () { return API.deleteUser(id); }, function () { showToast('تم حذف المستخدم', 'success'); navigate('user-management'); });
            else if (type === 'subscription') runApiAction(function () { return API.deleteSubscriptionRecord(id); }, function () { showToast('تم حذف الاشتراك', 'success'); navigate(state.currentPage); });
            else { showToast('تم الحذف', 'success'); if (row) row.remove(); }
        });
    }
    else if (action === 'info') {
        if (type === 'subscriber') { var s = DATA.subscribers.find(function (s) { return String(s.id) === String(id); }); if (s) openInfoModal('تفاصيل المشترك', { 'رقم المشترك': s.id, 'الاسم': s.name, 'الهاتف': s.phone, 'العنوان': s.addr, 'الحالة': s.status, 'تاريخ الإنضمام': s.date, 'أضيف بواسطة': getAddedByLabel(s) }); }
        else if (type === 'checkin') {
            var c = DATA.checkins.find(function (c) { return String(c.id) === String(id); });
            if (c) {
                var latestByName = DATA.subscriptions.find(function (sub) {
                    return normalizeText(sub.subscriber_name || sub.name || '') === normalizeText(c.name || '');
                });
                var subDateText = c.subDate;
                if (!subDateText && latestByName) {
                    subDateText = '(' + String(latestByName.from_date || latestByName.from || '').slice(0, 10) + ' - ' + String(latestByName.to_date || latestByName.to || '').slice(0, 10) + ')';
                }
                openInfoModal('تفاصيل الدخول', {
                    'الرقم': c.id,
                    'المشترك': c.name,
                    'تاريخ الدخول': c.date,
                    'الاشتراك': subDateText || '—',
                    'العضوية': c.membership,
                    'الحالة': c.status,
                    'أضيف بواسطة': c.by || '—'
                });
            }
        }
        else if (type === 'expense') { var e = DATA.expenses.find(function (x) { return String(x.id) === String(id); }); if (e) { var expState = getExpensePaymentState(e); openInfoModal('تفاصيل المصروف', { 'الاسم': e.name, 'المبلغ': Number(e.amount || 0).toFixed(2), 'النوع': e.expense_type || e.type || '—', 'الحالة': expState.label, 'تاريخ الاستحقاق': e.next_due_date || '—', 'الفئة': e.category, 'التاريخ': e.date, 'الوصف': e.description || e.desc || '—', 'أضيف بتاريخ': e.addDate, 'أضيف بواسطة': getAddedByLabel(e) }); } }
        else if (type === 'employee') { var emp = DATA.employees.find(function (e) { return String(e.id) === String(id); }); if (emp) openInfoModal('تفاصيل الموظف', { 'رقم الموظف': emp.id, 'الاسم': emp.name, 'الهاتف': emp.phone, 'البريد': emp.email, 'أضيف بتاريخ': emp.addDate, 'آخر دخول': emp.lastLogin || '—', 'أضيف بواسطة': emp.by || '—' }); }
        else if (type === 'membership') {
            var m = DATA.membershipTypes.find(function (m) { return String(m.id) === String(id); });
            if (m) {
                var creatorMeta = getRecordCreatorMeta(m);
                openInfoModal('تفاصيل العضوية', {
                    'الرقم': m.id,
                    'الاسم': m.name,
                    'السعر': Number(m.price || 0).toFixed(2),
                    'عدد الأيام': Number(m.months || 0) * 30 + Number(m.extra || 0),
                    'من تاريخ': String(m.from || m.from_date || '').slice(0, 10) || '—',
                    'إلى تاريخ': String(m.to || m.to_date || '').slice(0, 10) || '—',
                    'أضيف بواسطة (الاسم)': creatorMeta.username,
                    'أضيف بواسطة (البريد)': creatorMeta.email,
                    'أضيف بواسطة': creatorMeta.label
                });
            }
        }
        else if (type === 'subscription') {
            var sub = DATA.subscriptions.find(function (x) { return String(x.id) === String(id); });
            if (sub) {
                openInfoModal('تفاصيل الاشتراك', {
                    'رقم الاشتراك': sub.id,
                    'المشترك': sub.subscriber_name || '',
                    'العضوية': sub.membership_name || '',
                    'من تاريخ': String(sub.from_date || '').slice(0, 10),
                    'إلى تاريخ': String(sub.to_date || '').slice(0, 10),
                    'السعر': Number(sub.fee || 0).toFixed(2),
                    'المدفوع': Number(sub.paid || 0).toFixed(2),
                    'الحالة': sub.status || '',
                    'أضيف بواسطة': sub.by || '—'
                });
            }
        }
        else if (type === 'user') {
            var u = DATA.users.find(function (x) { return String(x.id) === String(id); });
            if (u) openInfoModal('تفاصيل المستخدم', {
                'الاسم': u.name || '',
                'البريد': u.email || '',
                'الدور': u.role || '',
                'الحالة': u.status || '',
                'تاريخ الإنشاء': u.createdAt || '',
                'آخر دخول': u.lastLogin || '—'
            });
        }
        else if (type === 'definition') { var cells = row.querySelectorAll('td'); openInfoModal('تعريف', { 'الكود': cells[0].textContent, 'الاسم': cells[1].textContent, 'التاريخ': cells[2].textContent }); }
        else if (type === 'role') {
            var cells = row.querySelectorAll('td');
            var roleName = cells[0] ? cells[0].textContent : '';
            var role = getRoleByName(roleName);
            var permissionsText = role && Array.isArray(role.permissions) && role.permissions.length
                ? role.permissions.map(getPermissionLabel).join('، ')
                : '—';
            openInfoModal('دور', { 'الإسم': roleName, 'الوصف': cells[1] ? cells[1].textContent : '', 'الصلاحيات': permissionsText });
        }
        else { showToast('عرض التفاصيل', 'success'); }
    }
    else if (action === 'edit') {
        if (type === 'subscriber') { var s = DATA.subscribers.find(function (s) { return String(s.id) === String(id); }); if (s) openEditSubscriberModal(s); }
        else if (type === 'checkin') {
            openEditCheckinModal(id);
        }
        else if (type === 'debt') {
            openEditDebtModal(id);
        }
        else if (type === 'subscription') {
            openEditSubscriptionModal(id);
        }
        else if (type === 'membership') {
            var membership = DATA.membershipTypes.find(function (m) { return String(m.id) === String(id); });
            if (membership) openEditMembershipModal(membership);
        }
        else if (type === 'expense') {
            openEditExpenseModal(id);
        }
        else if (type === 'employee') {
            var emp = DATA.employees.find(function (e) { return String(e.id) === String(id); }); if (!emp) return;
            var body = '<div class="form-row"><div class="form-group"><label>الاسم</label><input class="form-control" id="eef_name" value="' + esc(emp.name) + '" /></div><div class="form-group"><label>الهاتف</label><input class="form-control" id="eef_phone" value="' + esc(emp.phone) + '" /></div></div>';
            body += '<div class="form-row"><div class="form-group"><label>البريد الإلكتروني</label><input class="form-control" id="eef_email" value="' + esc(emp.email) + '" readonly style="background:#eee" /></div><div class="form-group"><label>كلمة المرور (اتركها فارغة لعدم التغيير)</label><input type="password" class="form-control" id="eef_password" autocomplete="new-password" /></div></div>';
            body += '<div class="form-row"><div class="form-group"><label>الدور</label><select class="form-control" id="eef_role">' + buildRoleOptionsHtml(String(emp.role || 'موظف')) + '</select></div><div class="form-group"><label>نوع الوظيفة</label><select class="form-control" id="eef_job"><option' + (String(emp.job_title || '') === 'مدرب' ? ' selected' : '') + '>مدرب</option><option' + (String(emp.job_title || '') === 'موظف استقبال' ? ' selected' : '') + '>موظف استقبال</option><option' + (String(emp.job_title || '') === 'مدير' ? ' selected' : '') + '>مدير</option><option' + (String(emp.job_title || '') === 'فني صيانة' ? ' selected' : '') + '>فني صيانة</option><option' + (String(emp.job_title || '') === 'تنظيف' ? ' selected' : '') + '>تنظيف</option><option' + (String(emp.job_title || '') === 'مبيعات' ? ' selected' : '') + '>مبيعات</option></select></div></div>';
            body += '<div class="form-group"><label>الراتب الشهري</label><input type="number" class="form-control" id="eef_salary" min="0" step="0.01" value="' + Number(emp.salary || emp.monthly_salary || emp.salary_amount || 0) + '" /></div>';
            openModal('تعديل الموظف - ' + emp.name, body, '<button class="btn-save" id="eef_save">حفظ</button><button class="btn-cancel" onclick="closeModal()">إلغاء</button>');
            document.getElementById('eef_save').onclick = function () {
                runApiAction(function () {
                    var newPass = document.getElementById('eef_password').value.trim();
                    var prm = API.updateEmployee(id, { name: document.getElementById('eef_name').value, phone: document.getElementById('eef_phone').value, role: document.getElementById('eef_role').value, job_title: document.getElementById('eef_job').value, salary: document.getElementById('eef_salary').value });
                    if (newPass.length > 0) {
                        prm = prm.then(function () { return API.updateEmployeeLogin(id, newPass); });
                    }
                    return prm;
                }, function () {
                    showToast('تم التعديل', 'success');
                    closeModal();
                    navigate(state.currentPage);
                });
            };
        }
        else if (type === 'role') {
            var cells = row ? row.querySelectorAll('td') : [];
            var roleName = cells[0] ? cells[0].textContent : '';
            if (roleName) openEditRoleModal(roleName);
        }
        else { showToast('فتح نموذج التعديل', 'success'); }
    }
    else if (action === 'password') {
        openChangePasswordModal();
    }
    else if (action === 'freeze') {
        if (type === 'subscriber') {
            var freezeBody = '<p style="font-size:0.9rem;text-align:center;padding:0.5rem 0">هل تريد تجميد هذا الاشتراك؟</p>';
            var freezeFooter = '<button class="btn-danger" id="freeze_yes">نعم، تجميد</button><button class="btn-cancel" onclick="closeModal()">إلغاء</button>';
            openModal('تأكيد التجميد', freezeBody, freezeFooter);
            document.getElementById('freeze_yes').onclick = function () {
                closeModal();
                runApiAction(function () {
                    return API.freezeSubscription(id, true);
                }, function () {
                    showToast('تم تجميد الاشتراك', 'success');
                    navigate(state.currentPage);
                });
            };
        } else {
            showToast('تجميد غير متاح', 'warning');
        }
    }
    else if (action === 'pay') {
        if (type === 'subscription') {
            openAddPaymentModalForSubscription(id);
        } else if (type === 'debt') {
            openPayDebtModal(id);
        } else if (type === 'employee') {
            openPayEmployeeSalaryModal(id);
        } else if (type === 'expense') {
            var expense = DATA.expenses.find(function (x) { return String(x.id) === String(id); });
            if (!expense) { showToast('تعذر العثور على المصروف', 'error'); return; }
            var expenseState = getExpensePaymentState(expense);
            if (expenseState.isPaid) { showToast('المصروف مدفوع بالفعل', 'warning'); return; }
            openModal('تأكيد الدفع', '<p style="font-size:0.95rem;text-align:center;padding:0.5rem 0">هل تريد تسجيل هذا المصروف كمدفوع؟</p>', '<button class="btn-save" id="expense_pay_yes">نعم، دفع</button><button class="btn-cancel" onclick="closeModal()">إلغاء</button>');
            document.getElementById('expense_pay_yes').onclick = function () {
                closeModal();
                runApiAction(function () {
                    return API.updateExpense(id, {
                        payment_status: 'مدفوع',
                        status: 'مدفوع',
                        paid_at: new Date().toISOString(),
                        next_due_date: getExpenseRenewalDate(expense, expense.paid_at || expense.date || expense.addDate)
                    });
                }, function () {
                    showToast('تم دفع المصروف', 'success');
                    navigate(state.currentPage);
                });
            };
        } else {
            showToast('خيار الدفع غير متاح لهذا العنصر', 'warning');
        }
    }
    else if (action === 'payments') {
        if (type === 'subscription') {
            openViewPaymentsModalForSubscription(id);
        } else {
            showToast('خيار الدفعات غير متاح لهذا العنصر', 'warning');
        }
    }
    else if (action === 'renew') {
        if (type === 'subscriber') {
            openRenewModal({ subId: id });
        } else {
            showToast('خيار التجديد غير متاح لهذا العنصر', 'warning');
        }
    }
    else if (action === 'whatsapp') {
        if (type === 'subscriber') {
            var sub = DATA.subscribers.find(function (s) { return String(s.id) === String(id); });
            if (!sub) {
                showToast('تعذر العثور على المشترك', 'error');
                return;
            }
            if (!sub.phone) {
                showToast('المشترك ليس لديه رقم هاتف مسجل', 'error');
                return;
            }
            
            var template = state.settings.whatsappTemplate || 'عزيزي {name}، نود تذكيرك بأن اشتراكك في النادي قد انتهى أو قارب على الانتهاء. يرجى مراجعة الإدارة للتجديد.';
            var msg = template.replace(/{name}/g, sub.name || '');
            
            // Clean phone number to prefill with standard international format
            var rawPhone = sub.phone || '';
            var phone = rawPhone.replace(/\D/g, '');
            if (phone.substring(0, 2) === '00') {
                phone = phone.substring(2);
            }
            if (phone.substring(0, 1) === '0') {
                phone = phone.substring(1);
                phone = '962' + phone; // Default country code for Jordan
            } else if (phone.length > 0 && phone.length < 9) {
                phone = '962' + phone;
            }
            
            var url = 'https://api.whatsapp.com/send/?phone=' + phone + '&text=' + encodeURIComponent(msg);
            
            if (typeof window !== 'undefined' && window.AndroidNative && typeof window.AndroidNative.openExternalUrl === 'function') {
                var externalOk = window.AndroidNative.openExternalUrl(url);
                if (!externalOk) {
                    showToast('تعذر فتح تطبيق واتساب أو المتصفح', 'error');
                }
            } else {
                window.open(url, '_blank');
            }
        }
    }
    else if (action === 'print') {
        if (type === 'payment') {
            downloadInvoicePdf(id);
        } else {
            window.print();
        }
    }
    else if (action === 'excel') {
        exportTableCSV();
    }
}

// ============= INIT =============
function initAppUI() {
    // Listen to history navigation (back/forward)
    window.addEventListener('popstate', function (event) {
        var page = 'home';
        if (event.state && event.state.page) {
            page = event.state.page;
        } else {
            page = getInitialPage();
        }
        navigate(page, true);
    });

    // Date
    var todayEl = document.getElementById('today');
    if (todayEl) todayEl.textContent = new Date().toLocaleDateString('ar-EG');

    // Sidebar toggle
    var toggleSidebar = document.getElementById('toggleSidebar');
    if (toggleSidebar) {
        toggleSidebar.addEventListener('click', function () {
            var sidebar = document.getElementById('sidebar');
            var isOpen = !sidebar.classList.contains('open');
            sidebar.classList.toggle('open');
            document.getElementById('sidebarOverlay').classList.toggle('show');
            this.innerHTML = isOpen ? '\u2715' : '\u2630';
            this.setAttribute('aria-expanded', String(isOpen));
            this.setAttribute('aria-label', isOpen ? 'إغلاق القائمة' : 'فتح القائمة');
        });
    }
    var sidebarOverlay = document.getElementById('sidebarOverlay');
    if (sidebarOverlay) {
        sidebarOverlay.addEventListener('click', function () {
            document.getElementById('sidebar').classList.remove('open');
            document.getElementById('sidebarOverlay').classList.remove('show');
        });
    }

    // Sidebar nav
    var sidebarNav = document.getElementById('sidebarNav');
    if (sidebarNav) {
        sidebarNav.addEventListener('click', function (e) {
            var btn = e.target.closest('.nav-item'); if (!btn) return;
            var tid = btn.dataset.toggle; if (tid) { var sm = document.getElementById(tid); if (sm) { var isOpen = !sm.classList.contains('open'); sm.classList.toggle('open'); btn.classList.toggle('open'); btn.setAttribute('aria-expanded', String(isOpen)); } return; }
            var page = btn.dataset.page; if (page) navigate(page);
        });
    }

    // Topbar buttons
    var topbarCheckinBtn = document.getElementById('topbarCheckinBtn');
    if (topbarCheckinBtn) topbarCheckinBtn.addEventListener('click', openTopbarCheckinSelectorModal);

    var addSubBtn = document.getElementById('addSubscriberBtn');
    if (addSubBtn) addSubBtn.addEventListener('click', openAddSubscriberModal);
    
    var renewBtn = document.getElementById('renewBtn');
    if (renewBtn) renewBtn.addEventListener('click', openRenewSubscriberSelectorModal);
    
    var topbar = document.querySelector('.topbar');
    var topbarToolsToggle = document.getElementById('topbarToolsToggle');
    if (topbar && topbarToolsToggle) {
        topbar.classList.add('tools-collapsed');
        topbarToolsToggle.setAttribute('aria-expanded', 'false');
        topbarToolsToggle.addEventListener('click', function () {
            var nowCollapsed = !topbar.classList.contains('tools-collapsed');
            topbar.classList.toggle('tools-collapsed', nowCollapsed);
            topbarToolsToggle.setAttribute('aria-expanded', nowCollapsed ? 'false' : 'true');
        });

        document.addEventListener('click', function (e) {
            var insideTopbar = e.target && e.target.closest ? e.target.closest('.topbar') : null;
            if (insideTopbar) return;
            topbar.classList.add('tools-collapsed');
            topbarToolsToggle.setAttribute('aria-expanded', 'false');
        });
    }

    // Topbar search
    var searchInput = document.querySelector('.topbar-search-input');
    if (searchInput) {
        searchInput.addEventListener('keyup', function (e) { if (e.key === 'Enter') handleTopbarSearch(); });
        searchInput.addEventListener('input', function (e) { handleTopbarSearchInput(e.target.value); });
    }

    // Document listener to close topbar suggestions when clicking away
    document.addEventListener('click', function (e) {
        var dropdown = document.getElementById('topbar-search-suggestions');
        var input = document.querySelector('.topbar-search-input');
        if (dropdown && input && !dropdown.contains(e.target) && e.target !== input) {
            dropdown.style.display = 'none';
        }
    });

    // Sidebar quick action buttons
    var sidebarBtns = document.querySelectorAll('.sidebar-action-btn');
    sidebarBtns.forEach(function (btn) {
        var quickAction = String(btn.dataset.quickAction || '').trim();
        if (quickAction === 'signout') btn.onclick = handleLogout;
        if (quickAction === 'profile') btn.onclick = function () { navigate('profile'); };
        if (quickAction === 'change-password') btn.onclick = openChangePasswordModal;
    });

    // Action button delegation (delete, edit, info, etc.)
    var pageContent = document.getElementById('pageContent');
    if (pageContent) {
        pageContent.addEventListener('click', function (e) {
            var btn = e.target.closest('.action-btn-sm');
            if (btn && btn.dataset.action) { handleActionClick(btn); return; }
            var pageBtn = e.target.closest('.page-btn');
            if (pageBtn) { handlePaginationClick(pageBtn); }
        });
    }

    // Topbar right container (where welcome text is)
    var topbarRight = document.querySelector('.topbar-right');
    if (topbarRight && !document.getElementById('expiryNotifications')) {
        var notificationTrigger = document.createElement('div');
        notificationTrigger.id = 'expiryNotifications';
        notificationTrigger.className = 'notification-trigger';
        notificationTrigger.onclick = showExpiryNotificationModal;
        notificationTrigger.style.cssText = 'cursor:pointer;margin-right:1rem;position:relative;font-size:1.2rem;display:none';
        notificationTrigger.title = 'تنبيهات انتهاء الاشتراك';
        notificationTrigger.innerHTML = '<i data-lucide="bell"></i><span id="expiryCount" style="position:absolute;top:-5px;right:-5px;background:#f43f5e;color:white;font-size:0.7rem;padding:2px 5px;border-radius:50%;font-weight:bold">0</span>';
        topbarRight.appendChild(notificationTrigger);
    }

    if (typeof lucide !== 'undefined' && lucide.createIcons) {
        try { lucide.createIcons(); } catch(e) {}
    }

    initAuthFlow();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAppUI);
} else {
    initAppUI();
}
