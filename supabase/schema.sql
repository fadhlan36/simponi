-- =============================================================
-- Savings Tracker — skema Supabase
-- Jalankan di Supabase Dashboard > SQL Editor (satu kali).
-- gen_random_uuid() sudah bawaan Postgres 13+ (tidak perlu pgcrypto).
-- =============================================================

-- -------------------------------------------------------------
-- Tabel
-- -------------------------------------------------------------

create table if not exists public.profiles (
  id         uuid primary key references auth.users (id) on delete cascade,
  full_name  text,
  avatar_url text,
  created_at timestamptz not null default now()
);

create table if not exists public.goals (
  id            uuid primary key default gen_random_uuid(),
  user_id       uuid not null references auth.users (id) on delete cascade,
  title         text not null,
  emoji         text not null default '🎯',
  target_amount numeric(14, 2) not null check (target_amount > 0),
  saved_amount  numeric(14, 2) not null default 0 check (saved_amount >= 0),
  deadline      date,
  created_at    timestamptz not null default now()
);

create table if not exists public.transactions (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null references auth.users (id) on delete cascade,
  goal_id    uuid references public.goals (id) on delete set null,
  type       text not null check (type in ('deposit', 'withdraw')),
  amount     numeric(14, 2) not null check (amount > 0),
  note       text,
  created_at timestamptz not null default now()
);

create index if not exists goals_user_created_idx
  on public.goals (user_id, created_at);

create index if not exists transactions_user_created_idx
  on public.transactions (user_id, created_at desc);

-- -------------------------------------------------------------
-- Row Level Security
-- -------------------------------------------------------------

alter table public.profiles     enable row level security;
alter table public.goals        enable row level security;
alter table public.transactions enable row level security;

drop policy if exists "profiles_select_own" on public.profiles;
create policy "profiles_select_own" on public.profiles
  for select using (auth.uid() = id);

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own" on public.profiles
  for update using (auth.uid() = id);

drop policy if exists "goals_rw_own" on public.goals;
create policy "goals_rw_own" on public.goals
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "transactions_rw_own" on public.transactions;
create policy "transactions_rw_own" on public.transactions
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- -------------------------------------------------------------
-- Izin akses untuk role API Supabase
-- (kalau "Grant API access to new tables automatically" aktif di project,
--  baris ini hanya mengulang izin yang sudah ada — tetap aman.)
-- -------------------------------------------------------------

grant usage on schema public to authenticated;
grant select, insert, update, delete
  on public.profiles, public.goals, public.transactions
  to authenticated;

-- -------------------------------------------------------------
-- Profil otomatis saat user mendaftar
-- -------------------------------------------------------------

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, split_part(new.email, '@', 1))
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- -------------------------------------------------------------
-- Simpan transaksi + update saldo target secara atomik
-- -------------------------------------------------------------

create or replace function public.record_transaction(
  p_goal_id uuid,
  p_type    text,
  p_amount  numeric,
  p_note    text default null
)
returns uuid
language plpgsql
security invoker
set search_path = public
as $$
declare
  v_user_id uuid := auth.uid();
  v_id      uuid;
begin
  if v_user_id is null then
    raise exception 'unauthenticated';
  end if;

  if p_type not in ('deposit', 'withdraw') then
    raise exception 'invalid transaction type';
  end if;

  if p_amount is null or p_amount <= 0 then
    raise exception 'amount must be positive';
  end if;

  insert into public.transactions (user_id, goal_id, type, amount, note)
  values (v_user_id, p_goal_id, p_type, p_amount, p_note)
  returning id into v_id;

  if p_goal_id is not null then
    update public.goals
       set saved_amount = greatest(
             0,
             saved_amount + case when p_type = 'deposit' then p_amount else -p_amount end
           )
     where id = p_goal_id
       and user_id = v_user_id;
  end if;

  return v_id;
end;
$$;

grant execute on function public.record_transaction(uuid, text, numeric, text) to authenticated;

-- -------------------------------------------------------------
-- Target contoh untuk user pertama (opsional, hapus kalau tidak perlu)
-- -------------------------------------------------------------

-- insert into public.goals (user_id, title, emoji, target_amount, deadline)
-- select id, 'Tabungan Kamera', '📷', 6800000, current_date + interval '170 days'
-- from auth.users order by created_at limit 1;
