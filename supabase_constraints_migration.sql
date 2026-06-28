-- supabase_constraints_migration.sql
-- Add foreign key constraints, CHECK constraints, and NOT NULL enforcement

-- Foreign keys with appropriate ON DELETE behavior (idempotent via DO blocks)
do $$ begin
  if not exists (select 1 from pg_constraint where conname = 'fk_subscriptions_subscriber') then
    alter table public.subscriptions add constraint fk_subscriptions_subscriber foreign key (subscriber_id) references public.subscribers(id) on delete cascade;
  end if;
end $$;

do $$ begin
  if not exists (select 1 from pg_constraint where conname = 'fk_subscriptions_membership') then
    alter table public.subscriptions add constraint fk_subscriptions_membership foreign key (membership_id) references public.membership_types(id);
  end if;
end $$;

do $$ begin
  if not exists (select 1 from pg_constraint where conname = 'fk_payments_subscriber') then
    alter table public.payments add constraint fk_payments_subscriber foreign key ("subId") references public.subscribers(id) on delete cascade;
  end if;
end $$;

do $$ begin
  if not exists (select 1 from pg_constraint where conname = 'fk_payments_subscription') then
    alter table public.payments add constraint fk_payments_subscription foreign key (subscription_id) references public.subscriptions(id) on delete set null;
  end if;
end $$;

-- CHECK constraints (idempotent)
do $$ begin
  if not exists (select 1 from pg_constraint where conname = 'chk_sub_dates') then
    alter table public.subscriptions add constraint chk_sub_dates check ("from_date" <= "to_date");
  end if;
end $$;

do $$ begin
  if not exists (select 1 from pg_constraint where conname = 'chk_fee_paid') then
    alter table public.subscriptions add constraint chk_fee_paid check (paid <= fee);
  end if;
end $$;

do $$ begin
  if not exists (select 1 from pg_constraint where conname = 'chk_visits_nonnegative') then
    alter table public.subscriptions add constraint chk_visits_nonnegative check (coalesce(remaining_visits, 0) >= 0 and coalesce(used_visits, 0) >= 0);
  end if;
end $$;

do $$ begin
  if not exists (select 1 from pg_constraint where conname = 'chk_expense_amount') then
    alter table public.expenses add constraint chk_expense_amount check (amount >= 0);
  end if;
end $$;

do $$ begin
  if not exists (select 1 from pg_constraint where conname = 'chk_payment_amount') then
    alter table public.payments add constraint chk_payment_amount check (amount >= 0);
  end if;
end $$;

do $$ begin
  if not exists (select 1 from pg_constraint where conname = 'chk_employee_salary') then
    alter table public.employees add constraint chk_employee_salary check (salary >= 0);
  end if;
end $$;

do $$ begin
  if not exists (select 1 from pg_constraint where conname = 'chk_price_nonnegative') then
    alter table public.membership_types add constraint chk_price_nonnegative check (price >= 0);
  end if;
end $$;

do $$ begin
  if not exists (select 1 from pg_constraint where conname = 'chk_months_positive') then
    alter table public.membership_types add constraint chk_months_positive check (months > 0);
  end if;
end $$;

-- NOT NULL constraints (only add where safe)
do $$ begin
  alter table public.subscriptions alter column subscriber_id set not null;
exception when others then null;
end $$;

do $$ begin
  alter table public.subscriptions alter column "from_date" set not null;
exception when others then null;
end $$;

do $$ begin
  alter table public.subscriptions alter column "to_date" set not null;
exception when others then null;
end $$;

do $$ begin
  alter table public.checkins alter column date set not null;
exception when others then null;
end $$;

do $$ begin
  alter table public.membership_types alter column price set not null;
exception when others then null;
end $$;

do $$ begin
  alter table public.membership_types alter column months set not null;
exception when others then null;
end $$;
