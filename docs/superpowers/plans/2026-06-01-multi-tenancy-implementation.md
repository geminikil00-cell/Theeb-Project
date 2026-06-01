# Multi-Tenancy & Gym Isolation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Implement safe, zero-downtime multi-tenant data isolation and support the new `isolated_manager` role, ensuring each gym can see and manage only its own clients, payments, and settings.

**Architecture:** Intercept all REST database requests transparently at the API layer (`dist/api.js`) by injecting `tenant_id` to query parameters (GET/PATCH/DELETE) and body payloads (POST/PATCH), mapping existing production data to a default tenant.

**Tech Stack:** Vanilla JavaScript (frontend), Postgres SQL (Supabase).

---

## File Structure & Impact Mapping

The following files will be created or modified:

| Path | Change Type | Responsibility |
|---|---|---|
| `supabase_gym_multi_tenant_migration.sql` | **Create** | DB schema update to add and backfill `tenant_id` safely. |
| `dist/api.js` | **Modify** | Transparently inject `tenant_id` filters on all Supabase queries. |
| `dist/part1.js` | **Modify** | Define role permissions for `isolated_manager` and update the user creation UI. |
| `dist/part2.js` | **Modify** | Restrict membership administration actions (add/edit/delete) for `isolated_manager`. |
| `dist/scratch/test_tenant_injection.js` | **Create** | Scratch integration test script to verify transparent API isolation. |

---

## Tasks & Steps

### Task 1: Database Migration SQL

**Files:**
- Create: `supabase_gym_multi_tenant_migration.sql`

- [ ] **Step 1: Write the database migration SQL**
  Create `D:\AI\Gym Project\Theeb-Project\supabase_gym_multi_tenant_migration.sql` with the following content:
  ```sql
  -- Add tenant_id column with default value to all operational tables
  ALTER TABLE public.subscribers ADD COLUMN IF NOT EXISTS tenant_id text DEFAULT 'default_gym';
  ALTER TABLE public.checkins ADD COLUMN IF NOT EXISTS tenant_id text DEFAULT 'default_gym';
  ALTER TABLE public.membership_types ADD COLUMN IF NOT EXISTS tenant_id text DEFAULT 'default_gym';
  ALTER TABLE public.expenses ADD COLUMN IF NOT EXISTS tenant_id text DEFAULT 'default_gym';
  ALTER TABLE public.employees ADD COLUMN IF NOT EXISTS tenant_id text DEFAULT 'default_gym';
  ALTER TABLE public.payments ADD COLUMN IF NOT EXISTS tenant_id text DEFAULT 'default_gym';
  ALTER TABLE public.subscriptions ADD COLUMN IF NOT EXISTS tenant_id text DEFAULT 'default_gym';
  ALTER TABLE public.debts ADD COLUMN IF NOT EXISTS tenant_id text DEFAULT 'default_gym';
  ALTER TABLE public.definitions ADD COLUMN IF NOT EXISTS tenant_id text DEFAULT 'default_gym';
  ALTER TABLE public.employee_salaries ADD COLUMN IF NOT EXISTS tenant_id text DEFAULT 'default_gym';

  -- Add tenant_id to app_users to link accounts to a gym
  ALTER TABLE public.app_users ADD COLUMN IF NOT EXISTS tenant_id text DEFAULT 'default_gym';

  -- Convert app_settings to compound primary key
  ALTER TABLE public.app_settings DROP CONSTRAINT IF EXISTS app_settings_pkey;
  ALTER TABLE public.app_settings ADD COLUMN IF NOT EXISTS tenant_id text DEFAULT 'default_gym';
  ALTER TABLE public.app_settings ADD PRIMARY KEY (key, tenant_id);

  -- Convert system_config to compound unique index
  ALTER TABLE public.system_config DROP CONSTRAINT IF EXISTS system_config_config_type_key;
  ALTER TABLE public.system_config ADD COLUMN IF NOT EXISTS tenant_id text DEFAULT 'default_gym';
  ALTER TABLE public.system_config ADD CONSTRAINT ux_system_config_type_tenant UNIQUE (config_type, tenant_id);
  ```

- [ ] **Step 2: Commit Migration SQL**
  Commit the file:
  ```powershell
  git add supabase_gym_multi_tenant_migration.sql
  git commit -m "migration: add multi-tenant SQL script"
  ```

---

### Task 2: Core Transparent Interceptor in `dist/api.js`

**Files:**
- Modify: `dist/api.js`

- [ ] **Step 1: Update User Normalization and Tenant Helpers**
  Open `D:\AI\Gym Project\Theeb-Project\dist\api.js` and modify `toPublicUser` and `usersFromRows` to support `tenant_id`.
  
  **Target location in `dist/api.js` (lines ~620-645):**
  ```javascript
  function toPublicUser(user) {
      return {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
          status: user.status,
          createdAt: user.createdAt,
          lastLogin: user.lastLogin || '',
          tenant_id: user.tenant_id || 'default_gym'
      };
  }

  function usersFromRows(rows) {
      return normalizeRows(rows).map(function (u) {
          return {
              id: u.id,
              name: String(u.name || u.email || ''),
              email: normalizeUserEmail(u.email),
              password: String(u.password || ''),
              role: String(u.role || 'staff').toLowerCase(),
              status: String(u.status || 'active').toLowerCase(),
              createdAt: String(u.createdAt || u.created_at || ''),
              lastLogin: String(u.lastLogin || u.last_login || ''),
              tenant_id: String(u.tenant_id || u.tenantId || 'default_gym')
          };
      });
  }
  ```

- [ ] **Step 2: Add Tenant Resolution Helper**
  Add the following helper function at the top of the API layer (~line 35):
  ```javascript
  function getCurrentUserTenantId() {
      if (typeof state !== 'undefined' && state && state.currentUser && state.currentUser.tenant_id) {
          return String(state.currentUser.tenant_id).trim();
      }
      return 'default_gym';
  }
  ```

- [ ] **Step 3: Update `supabaseRequest` to Inject `tenant_id`**
  Modify `supabaseRequest` (~line 545) to intercept and inject `tenant_id` automatically:
  ```javascript
  function supabaseRequest(method, table, query, body, options) {
      return ensureSupabaseConfigured().then(function () {
          if (TABLE_MODE[table] === 'json') {
              return jsonStoreRequest(method, table, query, body, options);
          }

          var tenantId = getCurrentUserTenantId();
          var modifiedQuery = query || '';
          var modifiedBody = body;

          // Skip partitioning for login lookup (when currentUser is not set yet)
          var isLoginLookup = (table === SUPABASE.tables.users && (!state || !state.currentUser));

          if (!isLoginLookup) {
              // 1. Inject tenant_id in GET / PATCH / DELETE query string
              if (modifiedQuery.indexOf('tenant_id=eq.') === -1) {
                  modifiedQuery += '&tenant_id=eq.' + encodeURIComponent(tenantId);
              }

              // 2. Inject tenant_id into POST / PATCH / PUT payloads
              if (modifiedBody && typeof modifiedBody === 'object') {
                  if (Array.isArray(modifiedBody)) {
                      modifiedBody = modifiedBody.map(function (item) {
                          var cloned = Object.assign({}, item);
                          cloned.tenant_id = tenantId;
                          return cloned;
                      });
                  } else {
                      modifiedBody = Object.assign({}, modifiedBody);
                      modifiedBody.tenant_id = tenantId;
                  }
              }
          }

          return nativeSupabaseRequest(method, table, modifiedQuery, modifiedBody, options)
              .catch(function (err) {
                  if (table !== JSON_STORAGE_TABLE && shouldUseJsonFallback(err)) {
                      TABLE_MODE[table] = 'json';
                      return jsonStoreRequest(method, table, modifiedQuery, modifiedBody, options);
                  }
                  throw err;
              });
      });
  }
  ```

- [ ] **Step 4: Commit API changes**
  Commit the file:
  ```powershell
  git add dist/api.js
  git commit -m "feat: add dynamic tenant_id interceptor in API layer"
  ```

---

### Task 3: UI Permissions & Role Management Changes

**Files:**
- Modify: `dist/part1.js`
- Modify: `dist/part2.js`

- [ ] **Step 1: Register `isolated_manager` Permissions**
  Open `dist/part1.js` and add `isolated_manager` handling in `inferLegacyRolePermissions` (~line 214):
  ```javascript
  function inferLegacyRolePermissions(roleName) {
      var role = normalizeText(roleName || '');
      if (role === 'مدير' || role === 'manager') {
          return getAllPermissionKeys().filter(function (key) { return key !== 'user-management.view'; });
      }
      if (role === 'موظف' || role === 'staff') {
          return ['home.view', 'home.search_subscriber', 'overview.employees', 'subscribers.view', 'checkins.view', 'checkins.add', 'reports.payments_overview'];
      }
      if (role === 'isolated_manager') {
          return [
              'home.view', 'home.search_subscriber',
              'subscribers.view', 'subscribers.add', 'subscribers.edit', 'subscribers.delete',
              'checkins.view', 'checkins.add',
              'reports.payments_overview',
              'expenses.view', 'expenses.add', 'expenses.edit', 'expenses.delete',
              'debts.view', 'debts.add', 'debts.edit', 'debts.delete',
              'memberships.view'
          ];
      }
      return [];
  }
  ```

- [ ] **Step 2: Add Option to User Creation Form**
  Open `dist/part1.js` and add `isolated_manager` in `openAddUserModal` dropdown select HTML (~line 2421):
  ```javascript
  body += '<div class="form-row"><div class="form-group"><label>كلمة المرور</label><input type="password" class="form-control" id="uf_password" /></div><div class="form-group"><label>الدور</label><select class="form-control" id="uf_role"><option value="staff">موظف</option><option value="manager">مدير</option><option value="isolated_manager">مدير معزول</option></select></div></div>';
  ```

- [ ] **Step 3: Modify Memberships Rendering for Isolated Managers**
  Open `dist/part2.js` and modify `renderMemberships` (~line 545) to hide add/edit/delete buttons for `isolated_manager`:
  ```javascript
  function renderMemberships() {
      var html = '<h2 class="page-title">العضويات</h2><div class="filter-container"><div class="simple-search"><input type="text" placeholder="إبحث عن ..." /><button class="search-btn" onclick="handleFilter()">بحث</button></div></div>';
      
      var isIsolated = state.currentUser && state.currentUser.role === 'isolated_manager';
      if (!isIsolated) {
          html += '<div style="margin-bottom:0.8rem;text-align:left"><button class="add-new-btn" onclick="openAddMembershipModal()">إضافة عضوية جديدة</button></div>';
      }
      
      html += '<div class="table-container"><div class="table-wrap"><table><thead><tr><th>#</th><th>الاسم</th><th>النوع</th><th>الأيام الإضافية</th><th>السعر الأساسي</th><th>الخصم</th><th>السعر بعد الخصم</th><th>عدد الأشهر</th><th>نظام الزيارات</th><th>إظهار للمشتركين</th><th>من تاريخ</th><th>إلى تاريخ</th><th>أضيف بواسطة (الاسم)</th><th>أضيف بواسطة (البريد)</th><th>أضيف بواسطة (البريد)</th><th>أضيف بتاريخ</th><th>العمليات</th></tr></thead><tbody>';
      var membershipRows = DATA.membershipTypes.slice().sort(function (a, b) {
          return newestFirstComparator(a, b, ['addDate', 'created_at', 'updated_at', 'from', 'from_date']);
      });
      membershipRows.forEach(function (r, i) {
          var cls = i % 2 === 1 ? ' class="row-tinted"' : '';
          var kind = String(r.membership_kind || 'normal').toLowerCase() === 'deal' ? 'عرض' : 'عادية';
          var discount = Number(r.discount_percent || 0);
          var basePrice = Number(r.price || 0);
          var finalPrice = String(r.membership_kind || 'normal').toLowerCase() === 'deal' ? Math.max(basePrice - (basePrice * discount / 100), 0) : basePrice;
          var extraDays = Number(r.extra || 0);
          var allowVisits = (r.allow_visits === true || r.allow_visits === 'true' || Number(r.allow_visits || 0) === 1);
          var showForUsers = (r.show_for_users === true || r.show_for_users === 'true' || Number(r.show_for_users || 0) === 1);
          var visitsSymbol = allowVisits ? ('✅ (' + Number(r.visits_count || 0) + ')') : '⛔';
          var showSymbol = showForUsers ? '👁️ ✅' : '🙈 ⛔';
          var fromDate = String(r.from || r.from_date || '').slice(0, 10) || '—';
          var toDate = String(r.to || r.to_date || '').slice(0, 10) || '—';
          var creatorMeta = getRecordCreatorMeta(r);
          
          var actBtns = isIsolated ? ['info'] : ['delete', 'info', 'edit'];
          
          html += '<tr' + cls + ' data-type="membership" data-id="' + r.id + '"><td>' + r.id + '</td><td>' + esc(r.name) + '</td><td>' + kind + '</td><td>' + extraDays + '</td><td>' + basePrice.toFixed(2) + '</td><td>' + discount.toFixed(2) + '%</td><td>' + finalPrice.toFixed(2) + '</td><td>' + Number(r.months || 1) + '</td><td>' + esc(visitsSymbol) + '</td><td>' + esc(showSymbol) + '</td><td>' + esc(fromDate) + '</td><td>' + esc(toDate) + '</td><td>' + esc(creatorMeta.username) + '</td><td>' + esc(creatorMeta.email) + '</td><td>' + esc(r.addDate || '') + '</td><td>' + actionBtns(actBtns, 'data-type="membership" data-id="' + r.id + '"') + '</td></tr>';
      });
      html += '</tbody></table></div>' + pagination(1, membershipRows.length, 10) + '</div>';
      return html;
  }
  ```

- [ ] **Step 4: Commit UI Changes**
  Commit the files:
  ```powershell
  git add dist/part1.js dist/part2.js
  git commit -m "feat: implement permissions and UI changes for isolated_manager"
  ```

---

### Task 4: Rebuilding & Automated Testing

**Files:**
- Create: `dist/scratch/test_tenant_injection.js`

- [ ] **Step 1: Rebuild Frontend Files**
  Run the combined app builder to create `dist/app.js`:
  ```powershell
  npm run build
  ```

- [ ] **Step 2: Create Scratch API Integration Test**
  Create `D:\AI\Gym Project\Theeb-Project\dist\scratch\test_tenant_injection.js` to mock and verify that API requests correctly inject tenant variables:
  ```javascript
  const fs = require('fs');
  const path = require('path');

  // 1. Mock minimal DOM and state
  global.window = { __ENV__: { SUPABASE_URL: 'https://test.supabase.co', SUPABASE_ANON_KEY: 'test-key' } };
  global.document = { addEventListener: () => {} };
  global.state = {
      currentUser: {
          email: 'test@gym.com',
          role: 'isolated_manager',
          tenant_id: 'gym_power_test'
      }
  };
  global.DATA = {};

  // 2. Load API file
  const apiCode = fs.readFileSync(path.join(__dirname, '..', 'api.js'), 'utf8');
  eval(apiCode);

  // 3. Mock fetch to intercept requests
  let lastRequestUrl = '';
  let lastRequestOptions = {};
  global.fetch = function (url, options) {
      lastRequestUrl = url;
      lastRequestOptions = options;
      return Promise.resolve({
          ok: true,
          status: 200,
          text: () => Promise.resolve('[]')
      });
  };

  // 4. Run tests
  console.log('Running API Interception Test...');
  API.getSubscribers().then(() => {
      const hasTenantFilter = lastRequestUrl.includes('tenant_id=eq.gym_power_test');
      console.log('GET url:', lastRequestUrl);
      if (hasTenantFilter) {
          console.log('✅ GET query parameter tenant_id injection succeeded!');
      } else {
          console.error('❌ GET query parameter tenant_id injection FAILED.');
          process.exit(1);
      }
  });
  ```

- [ ] **Step 3: Run API Integration Test**
  Run the test:
  ```powershell
  node dist/scratch/test_tenant_injection.js
  ```
  Expected output:
  `✅ GET query parameter tenant_id injection succeeded!`

- [ ] **Step 4: Commit test files**
  Commit the scratch test:
  ```powershell
  git add dist/scratch/test_tenant_injection.js
  git commit -m "test: add scratch test for api tenant injection"
  ```
