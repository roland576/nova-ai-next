
-- NOVA AI: Initial permanent database schema
-- PostgreSQL / Supabase

create extension if not exists pgcrypto;

-- Automatically maintain updated_at.
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- USER PROFILES
-- Authentication credentials remain managed by Supabase Auth.
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  email text not null unique,
  subscription_plan text not null default 'free'
    check (subscription_plan in ('free', 'pro', 'builder', 'enterprise')),
  credits_balance bigint not null default 50
    check (credits_balance >= 0),
  account_status text not null default 'active'
    check (account_status in ('active', 'suspended', 'closed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- PROJECTS
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  department text not null
    check (department in ('movie', 'music', 'author', 'development')),
  title text not null,
  description text,
  project_data jsonb not null default '{}'::jsonb,
  status text not null default 'draft'
    check (status in ('draft', 'processing', 'completed', 'failed', 'archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- CREDIT TRANSACTIONS
create table if not exists public.credit_transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete restrict,
  transaction_type text not null
    check (transaction_type in ('purchase', 'usage', 'refund', 'adjustment', 'monthly_allocation')),
  amount bigint not null check (amount <> 0),
  balance_after bigint not null check (balance_after >= 0),
  description text,
  reference_id text,
  created_at timestamptz not null default now()
);

-- AI USAGE HISTORY
create table if not exists public.usage_records (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete restrict,
  department text not null,
  action text not null,
  credits_used bigint not null check (credits_used >= 0),
  provider text,
  model text,
  created_at timestamptz not null default now()
);

-- PAYMENT RECORDS
create table if not exists public.payment_transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete restrict,
  plan text not null
    check (plan in ('pro', 'builder', 'enterprise')),
  amount_minor bigint not null check (amount_minor > 0),
  currency text not null check (currency in ('USD', 'UGX')),
  payment_method text not null
    check (payment_method in ('mtn_mobile_money', 'airtel_money', 'visa', 'mastercard')),
  provider_reference text unique,
  status text not null default 'pending'
    check (status in ('pending', 'processing', 'successful', 'failed', 'refunded')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- UPLOADED ASSETS
create table if not exists public.uploaded_assets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  project_id uuid references public.projects(id) on delete set null,
  storage_path text not null unique,
  original_filename text not null,
  mime_type text not null,
  file_size bigint not null check (file_size > 0),
  created_at timestamptz not null default now()
);

-- SECURITY AUDIT LOG
create table if not exists public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete set null,
  event_type text not null,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

-- INDEXES
create index if not exists projects_user_created_idx
  on public.projects(user_id, created_at desc);

create index if not exists credits_user_created_idx
  on public.credit_transactions(user_id, created_at desc);

create index if not exists usage_user_created_idx
  on public.usage_records(user_id, created_at desc);

create index if not exists payments_user_created_idx
  on public.payment_transactions(user_id, created_at desc);

create index if not exists assets_user_created_idx
  on public.uploaded_assets(user_id, created_at desc);

create index if not exists audit_user_created_idx
  on public.audit_logs(user_id, created_at desc);

-- ENABLE ROW LEVEL SECURITY
alter table public.profiles enable row level security;
alter table public.projects enable row level security;
alter table public.credit_transactions enable row level security;
alter table public.usage_records enable row level security;
alter table public.payment_transactions enable row level security;
alter table public.uploaded_assets enable row level security;
alter table public.audit_logs enable row level security;

-- Users can read their own profile.
create policy "Users read own profile"
on public.profiles for select
to authenticated
using (auth.uid() = id);

-- Users can update their own basic profile.
create policy "Users update own profile"
on public.profiles for update
to authenticated
using (auth.uid() = id)
with check (auth.uid() = id);

-- Users can access only their own projects.
create policy "Users manage own projects"
on public.projects for all
to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

-- Users can read their own transaction history.
create policy "Users read own credit transactions"
on public.credit_transactions for select
to authenticated
using (auth.uid() = user_id);

create policy "Users read own usage"
on public.usage_records for select
to authenticated
using (auth.uid() = user_id);

create policy "Users read own payments"
on public.payment_transactions for select
to authenticated
using (auth.uid() = user_id);

create policy "Users read own assets"
on public.uploaded_assets for select
to authenticated
using (auth.uid() = user_id);

-- No client policies for audit_logs:
-- audit records are managed by trusted backend operations.

-- UPDATED_AT TRIGGERS
create trigger profiles_updated_at
before update on public.profiles
for each row execute function public.set_updated_at();

create trigger projects_updated_at
before update on public.projects
for each row execute function public.set_updated_at();

create trigger payments_updated_at
before update on public.payment_transactions
for each row execute function public.set_updated_at();
