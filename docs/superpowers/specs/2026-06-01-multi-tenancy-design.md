# Design Spec: Multi-Tenant Architecture for Gym & Data Isolation

**Date:** 2026-06-01  
**Status:** Approved  
**Author:** Antigravity (Advanced Agentic AI Pair)  

---

## 1. Executive Summary & Goals

The goal is to scale the Step Fitness Gym dashboard to support multiple gyms (tenants) securely while retaining 100% of the current production features and data without any UI code changes.

### Key Requirements
- **Data Isolation:** Each gym can see and manage only its own clients (subscribers), memberships, checkins, expenses, employee records, payments, and settings.
- **Cross-Gym Invisibility:** No gym user (even an `isolated_manager` or a `superuser` within their tenant) can view another gym's data or accounts.
- **Production Safety:** All existing production data must be preserved flawlessly and mapped to a default tenant (`'default_gym'`) with zero downtime.
- **Transparent API Layer:** Data isolation is enforced at the client API layer (`dist/api.js`) by intercepting queries to inject `tenant_id` dynamically.

---

## 2. Architecture & Data Flow

### Before Multi-Tenancy (Current)
```mermaid
graph TD
    UI[Frontend app.js] -->|Fetches all rows| API[api.js Client]
    API -->|Direct Rest call via Anon key| DB[(Single Shared Database)]
```

### After Multi-Tenancy (Multi-Tenant SaaS)
```mermaid
graph TD
    UI[Frontend app.js] -->|Standard GET/POST/PATCH/DELETE| API[api.js Client]
    subgraph API Interceptor
        T[Resolve tenant_id from Session]
        F{Is Login/Auth query?}
        F -->|Yes| P[Bypass tenant filter]
        F -->|No| I[Inject tenant_id filter & payload]
    end
    API --> T
    I -->|GET /table?tenant_id=eq.X| DB[(Shared Partitioned DB)]
    P -->|GET /app_users?email=eq.Y| DB
```

---

## 3. Database Schema Migration

To partition the data safely without losing existing production rows, we will run the following SQL migration script. This script adds a `tenant_id` column with a default value of `'default_gym'`, ensuring all current data belongs to the existing gym automatically.

```sql
-- 1. Create tenant_id columns with safe default values for existing production data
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

-- 2. Modify app_users to support partitioning
ALTER TABLE public.app_users ADD COLUMN IF NOT EXISTS tenant_id text DEFAULT 'default_gym';

-- 3. Update app_settings to a compound primary key to support multi-tenant settings
ALTER TABLE public.app_settings DROP CONSTRAINT IF EXISTS app_settings_pkey;
ALTER TABLE public.app_settings ADD COLUMN IF NOT EXISTS tenant_id text DEFAULT 'default_gym';
ALTER TABLE public.app_settings ADD PRIMARY KEY (key, tenant_id);

-- 4. Update system_config to a compound unique constraint to support multi-tenant fallbacks/roles
ALTER TABLE public.system_config DROP CONSTRAINT IF EXISTS system_config_config_type_key;
ALTER TABLE public.system_config ADD COLUMN IF NOT EXISTS tenant_id text DEFAULT 'default_gym';
ALTER TABLE public.system_config ADD CONSTRAINT ux_system_config_type_tenant UNIQUE (config_type, tenant_id);
```

---

## 4. API Layer Interceptor (`dist/api.js`)

We will modify `dist/api.js` to dynamically intercept all database operations. 

### 4.1 Resolving current tenant
```javascript
function getCurrentUserTenantId() {
    if (state && state.currentUser && state.currentUser.tenant_id) {
        return String(state.currentUser.tenant_id).trim();
    }
    return 'default_gym';
}
```

### 4.2 Intercepting `supabaseRequest`
We will rewrite `supabaseRequest` to dynamically inject the `tenant_id` parameter:

```javascript
function supabaseRequest(method, table, query, body, options) {
    return ensureSupabaseConfigured().then(function () {
        if (TABLE_MODE[table] === 'json') {
            return jsonStoreRequest(method, table, query, body, options);
        }

        // Resolve active tenant
        var tenantId = getCurrentUserTenantId();
        var modifiedQuery = query || '';
        var modifiedBody = body;

        // Skip partitioning for login lookup (when currentUser is not set yet)
        var isLoginLookup = (table === SUPABASE.tables.users && !state.currentUser);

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

---

## 5. UI Role Configuration & User Management

### 5.1 Introducing `isolated_manager` Role
We will register `isolated_manager` in the system and define its legacy permissions in `dist/part1.js`:

```javascript
// Inside inferLegacyRolePermissions(roleName)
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
```

### 5.2 Restricting UI Creation & View Controls
We will add `isolated_manager` to the Add User dropdown in `dist/part1.js`:
```html
<select class="form-control" id="uf_role">
    <option value="staff">موظف</option>
    <option value="manager">مدير</option>
    <option value="isolated_manager">مدير معزول</option>
</select>
```

We will also update `renderMemberships` in `dist/part2.js` to block edit/delete capabilities for `isolated_manager` while permitting viewing:
```javascript
var isIsolated = state.currentUser && state.currentUser.role === 'isolated_manager';
if (!isIsolated) {
    html += '<div style="margin-bottom:0.8rem;text-align:left"><button class="add-new-btn" onclick="openAddMembershipModal()">إضافة عضوية جديدة</button></div>';
}
...
var actBtns = isIsolated ? ['info'] : ['delete', 'info', 'edit'];
```

---

## 6. Testing & Validation Strategy

1. **Verify No Data Loss:** Inspect the production database post-migration to confirm all existing records are retained and correctly backfilled with `'default_gym'`.
2. **Verify Cross-Gym Isolation:**
   - Log in as user A (`default_gym`), create a subscriber `Client A`.
   - Log in as user B (`gym_elite`), verify `Client A` is **not visible**.
   - Create `Client B` under user B, verify user A **cannot see** it.
3. **Verify Superuser Invisibility:**
   - Confirm that a superuser logged in for one gym does *not* see records from any other gym because the `tenant_id` filter is strictly applied.

---

## 7. Execution Plan Checkpoints
- [ ] Run the SQL migration script in Supabase SQL editor.
- [ ] Implement multi-tenant changes in `dist/api.js`.
- [ ] Implement UI role settings and membership restriction changes in `dist/part1.js` and `dist/part2.js`.
- [ ] Rebuild the combined `dist/app.js` using `node build.js`.
- [ ] Run comprehensive manual validation.
