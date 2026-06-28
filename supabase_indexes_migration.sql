-- supabase_indexes_migration.sql
-- Add missing indexes for performance on frequently filtered columns

-- Tenant isolation indexes (every operational table)
create index if not exists idx_subscribers_tenant on public.subscribers(tenant_id);
create index if not exists idx_subscriptions_tenant on public.subscriptions(tenant_id);
create index if not exists idx_payments_tenant on public.payments(tenant_id);
create index if not exists idx_expenses_tenant on public.expenses(tenant_id);
create index if not exists idx_checkins_tenant on public.checkins(tenant_id);
create index if not exists idx_employees_tenant on public.employees(tenant_id);
create index if not exists idx_debts_tenant on public.debts(tenant_id);
create index if not exists idx_membership_types_tenant on public.membership_types(tenant_id);
create index if not exists idx_employee_salaries_tenant on public.employee_salaries(tenant_id);
create index if not exists idx_definitions_tenant on public.definitions(tenant_id);
create index if not exists idx_app_users_tenant on public.app_users(tenant_id);

-- Foreign key indexes
create index if not exists idx_subscriptions_subscriber on public.subscriptions(subscriber_id);
create index if not exists idx_subscriptions_membership on public.subscriptions(membership_id);
create index if not exists idx_payments_subscriber on public.payments("subId");
create index if not exists idx_payments_subscription on public.payments(subscription_id);

-- Frequently filtered columns
create index if not exists idx_checkins_date on public.checkins(date);
create index if not exists idx_expenses_date on public.expenses(date);
create index if not exists idx_expenses_category on public.expenses(category);
create index if not exists idx_subscriptions_status on public.subscriptions(status);
create index if not exists idx_app_users_email on public.app_users(email);
create index if not exists idx_employees_email on public.employees(email);
create index if not exists idx_payments_date on public.payments(date);
create index if not exists idx_payments_moveType on public.payments("moveType");
create index if not exists idx_debts_date on public.debts(date);
create index if not exists idx_app_settings_tenant on public.app_settings(tenant_id);
create index if not exists idx_system_config_tenant on public.system_config(tenant_id);
