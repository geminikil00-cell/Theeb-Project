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
