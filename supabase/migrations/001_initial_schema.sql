-- Multi-tenant schema for Clean Eat (NutriGenie AI)
-- Enforces gym-level data isolation via Postgres Row-Level Security (RLS).

create extension if not exists "pgcrypto";

create type user_role as enum ('platform_owner', 'gym_owner', 'trainer', 'member');
create type subscription_status as enum ('active', 'past_due', 'cancelled', 'expired');

create table gyms (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  logo_url text,
  primary_color text default '#059669',
  gstin text,
  billing_address text,
  created_at timestamptz not null default now()
);

create table memberships (
  id uuid primary key default gen_random_uuid(),
  gym_id uuid not null references gyms(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role user_role not null default 'member',
  created_at timestamptz not null default now(),
  unique (gym_id, user_id)
);

create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  gym_id uuid not null references gyms(id) on delete cascade,
  full_name text not null,
  gender text not null check (gender in ('male', 'female')),
  age int not null check (age >= 18 and age <= 100),
  height_cm numeric(5,2) not null,
  weight_kg numeric(5,2) not null,
  target_weight_kg numeric(5,2),
  diet_style text not null check (diet_style in ('vegan', 'pure-veg', 'eggetarian', 'non-veg')),
  allergies text[] not null default '{}',
  dislikes text not null default '',
  health_conditions text[] not null default '{}',
  dpdp_consent_at timestamptz,
  created_at timestamptz not null default now()
);

create table meal_plans (
  id uuid primary key default gen_random_uuid(),
  gym_id uuid not null references gyms(id) on delete cascade,
  member_id uuid not null references profiles(id) on delete cascade,
  trainer_id uuid references profiles(id),
  plan_json jsonb not null,
  trainer_notes text,
  locked boolean not null default false,
  approved_at timestamptz,
  created_at timestamptz not null default now()
);

create table weight_logs (
  id uuid primary key default gen_random_uuid(),
  gym_id uuid not null references gyms(id) on delete cascade,
  member_id uuid not null references profiles(id) on delete cascade,
  weight_kg numeric(5,2) not null,
  logged_at date not null default current_date
);

create table subscriptions (
  id uuid primary key default gen_random_uuid(),
  gym_id uuid not null references gyms(id) on delete cascade,
  razorpay_subscription_id text unique,
  plan_type text not null check (plan_type in ('monthly', 'lifetime')),
  member_limit int not null default 50,
  status subscription_status not null default 'active',
  current_period_end timestamptz,
  updated_at timestamptz not null default now()
);

create table ai_usage (
  id uuid primary key default gen_random_uuid(),
  gym_id uuid not null references gyms(id) on delete cascade,
  month_key text not null,
  request_count int not null default 0,
  unique (gym_id, month_key)
);

-- Enable RLS on all tenant tables
alter table gyms enable row level security;
alter table memberships enable row level security;
alter table profiles enable row level security;
alter table meal_plans enable row level security;
alter table weight_logs enable row level security;
alter table subscriptions enable row level security;
alter table ai_usage enable row level security;

-- Helper: check if current user belongs to a gym
create or replace function is_gym_member(target_gym_id uuid)
returns boolean language sql stable security definer as $$
  select exists (
    select 1 from memberships
    where gym_id = target_gym_id and user_id = auth.uid()
  );
$$;

-- Helper: check if current user is trainer or owner in a gym
create or replace function is_gym_staff(target_gym_id uuid)
returns boolean language sql stable security definer as $$
  select exists (
    select 1 from memberships
    where gym_id = target_gym_id
      and user_id = auth.uid()
      and role in ('gym_owner', 'trainer', 'platform_owner')
  );
$$;

-- Policies
create policy "gym_read_own" on gyms
  for select using (is_gym_member(id));

create policy "membership_read_own_gym" on memberships
  for select using (is_gym_member(gym_id));

create policy "profile_read_own_or_staff" on profiles
  for select using (id = auth.uid() or is_gym_staff(gym_id));

create policy "profile_update_own" on profiles
  for update using (id = auth.uid());

create policy "meal_plans_read_own_or_staff" on meal_plans
  for select using (member_id = auth.uid() or is_gym_staff(gym_id));

create policy "meal_plans_staff_write" on meal_plans
  for all using (is_gym_staff(gym_id));

create policy "weight_logs_own_or_staff" on weight_logs
  for all using (member_id = auth.uid() or is_gym_staff(gym_id));

create policy "subscriptions_staff_read" on subscriptions
  for select using (is_gym_staff(gym_id));

create policy "ai_usage_staff_read" on ai_usage
  for select using (is_gym_staff(gym_id));
