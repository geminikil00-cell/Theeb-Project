-- Add subscription_id column to payments table to link payments directly to subscription records
ALTER TABLE public.payments ADD COLUMN IF NOT EXISTS subscription_id bigint;
