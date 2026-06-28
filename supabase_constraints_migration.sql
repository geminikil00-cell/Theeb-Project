-- supabase_constraints_migration.sql
-- Add foreign key constraints, CHECK constraints, and NOT NULL enforcement

-- Foreign keys with appropriate ON DELETE behavior
alter table public.subscriptions
  add constraint if not exists fk_subscriptions_subscriber foreign key (subscriber_id) references public.subscribers(id) on delete cascade;

alter table public.subscriptions
  add constraint if not exists fk_subscriptions_membership foreign key (membership_id) references public.membership_types(id);

alter table public.payments
  add constraint if not exists fk_payments_subscriber foreign key ("subId") references public.subscribers(id) on delete cascade;

alter table public.payments
  add constraint if not exists fk_payments_subscription foreign key (subscription_id) references public.subscriptions(id) on delete set null;

-- CHECK constraints to prevent invalid data
alter table public.subscriptions add constraint if not exists chk_sub_dates check ("from_date" <= "to_date");
alter table public.subscriptions add constraint if not exists chk_fee_paid check (paid <= fee);
alter table public.subscriptions add constraint if not exists chk_visits_nonnegative check (coalesce(remaining_visits, 0) >= 0 and coalesce(used_visits, 0) >= 0);
alter table public.expenses add constraint if not exists chk_expense_amount check (amount >= 0);
alter table public.payments add constraint if not exists chk_payment_amount check (amount >= 0);
alter table public.employees add constraint if not exists chk_employee_salary check (salary >= 0);
alter table public.membership_types add constraint if not exists chk_price_nonnegative check (price >= 0);
alter table public.membership_types add constraint if not exists chk_months_positive check (months > 0);

-- NOT NULL constraints (only add where safe — columns that always have values)
alter table public.subscriptions alter column subscriber_id set not null;
alter table public.subscriptions alter column "from_date" set not null;
alter table public.subscriptions alter column "to_date" set not null;
alter table public.checkins alter column date set not null;
alter table public.membership_types alter column price set not null;
alter table public.membership_types alter column months set not null;
