-- ═══════════════════════════════════════════════════════
-- MACRO FIRE — Supabase Database Schema
-- Ejecuta este SQL en: Supabase → SQL Editor → New query
--
-- Todo vive en el schema "macrofire" (no en "public") a propósito: así este
-- proyecto de Supabase puede compartirse con otra app (ej. FireChat) sin que
-- choquen nombres de tabla, funciones o triggers con lo que esa otra app ya
-- tenga. Auth sí se comparte entre ambas apps (es del proyecto, no del
-- schema) — un usuario que se registre en cualquiera de las dos apps queda
-- en auth.users para ambas, pero solo tendrá filas en macrofire.* si usa
-- Macro Fire.
-- ═══════════════════════════════════════════════════════

create schema if not exists macrofire;

-- ─── Habilitar UUID ──────────────────────────────────────
create extension if not exists "uuid-ossp";

-- ─── TABLA: profiles ─────────────────────────────────────
create table if not exists macrofire.profiles (
  id            uuid primary key default uuid_generate_v4(),
  user_id       uuid references auth.users(id) on delete cascade unique not null,
  name          text,
  height        numeric,
  age           integer,
  sex           text default 'male',
  activity      text default 'moderado',
  goal          text default 'Mantenimiento',
  start_weight  numeric,
  target_weight numeric,
  start_date    date,
  restrictions  text,
  conditions    text,
  meals_per_day integer default 4,
  updated_at    timestamptz default now()
);

-- ─── TABLA: goals ────────────────────────────────────────
create table if not exists macrofire.goals (
  id          uuid primary key default uuid_generate_v4(),
  user_id     uuid references auth.users(id) on delete cascade unique not null,
  target_cal  integer,
  prot        integer,
  carbs       integer,
  fat         integer,
  cal_fixed   integer default 0,
  tdee        integer,
  bmr         integer,
  water       integer,
  dist        text,
  note        text,
  prot_range  text,
  carb_range  text,
  fat_range   text,
  updated_at  timestamptz default now()
);

-- ─── TABLA: meals ────────────────────────────────────────
create table if not exists macrofire.meals (
  id          uuid primary key default uuid_generate_v4(),
  user_id     uuid references auth.users(id) on delete cascade not null,
  date        date not null default current_date,
  name        text not null,
  grams       numeric,
  cal         numeric,
  prot        numeric,
  carbs       numeric,
  fat         numeric,
  fiber       numeric default 0,
  meal_type   text default 'Almuerzo',
  created_at  timestamptz default now()
);

create index if not exists meals_user_date_idx on macrofire.meals(user_id, date);

-- ─── TABLA: weight_log ───────────────────────────────────
create table if not exists macrofire.weight_log (
  id          uuid primary key default uuid_generate_v4(),
  user_id     uuid references auth.users(id) on delete cascade not null,
  weight      numeric not null,
  note        text,
  date        text,
  created_at  timestamptz default now()
);

create index if not exists weight_log_user_idx on macrofire.weight_log(user_id, created_at desc);

-- ─── TABLA: nutrition_plans ──────────────────────────────
create table if not exists macrofire.nutrition_plans (
  id          uuid primary key default uuid_generate_v4(),
  user_id     uuid references auth.users(id) on delete cascade not null,
  plan_data   jsonb,
  context     jsonb,
  created_at  timestamptz default now()
);

create index if not exists nutrition_plans_user_idx on macrofire.nutrition_plans(user_id, created_at desc);

-- ═══════════════════════════════════════════════════════
-- ROW LEVEL SECURITY — Cada usuario solo ve sus datos
-- ═══════════════════════════════════════════════════════

alter table macrofire.profiles        enable row level security;
alter table macrofire.goals           enable row level security;
alter table macrofire.meals           enable row level security;
alter table macrofire.weight_log      enable row level security;
alter table macrofire.nutrition_plans enable row level security;

-- Profiles
create policy "Users manage own profile"
  on macrofire.profiles for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Goals
create policy "Users manage own goals"
  on macrofire.goals for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Meals
create policy "Users manage own meals"
  on macrofire.meals for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Weight log
create policy "Users manage own weight"
  on macrofire.weight_log for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Nutrition plans
create policy "Users manage own plans"
  on macrofire.nutrition_plans for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- ═══════════════════════════════════════════════════════
-- Función: crear perfil automáticamente al registrarse
--
-- Nombre de función y de trigger con prefijo macrofire_ a propósito: si
-- FireChat (u otra app) ya tiene su propio trigger "on_auth_user_created"
-- sobre auth.users, un nombre genérico aquí lo sobreescribiría en vez de
-- coexistir con él.
-- ═══════════════════════════════════════════════════════
create or replace function macrofire.handle_new_user()
returns trigger as $$
begin
  insert into macrofire.profiles (user_id)
  values (new.id);
  return new;
end;
$$ language plpgsql security definer set search_path = macrofire, public;

create trigger macrofire_on_auth_user_created
  after insert on auth.users
  for each row execute procedure macrofire.handle_new_user();
