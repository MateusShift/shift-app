-- SHIFT auth migration
-- Rode este arquivo no SQL Editor se você já aplicou o schema anterior.
-- Ele:
-- 1) adiciona user_id em todas as tabelas de negócio
-- 2) troca as chaves globais por chaves compostas por usuário
-- 3) fecha as policies abertas e libera acesso somente ao próprio usuário autenticado

create extension if not exists pgcrypto;

alter table public.projects add column if not exists row_id uuid default gen_random_uuid();
alter table public.clients add column if not exists row_id uuid default gen_random_uuid();
alter table public.tasks add column if not exists row_id uuid default gen_random_uuid();
alter table public.transactions add column if not exists row_id uuid default gen_random_uuid();
alter table public.monthly_cash add column if not exists row_id uuid default gen_random_uuid();
alter table public.receipts add column if not exists row_id uuid default gen_random_uuid();

alter table public.projects add column if not exists user_id uuid references auth.users(id) on delete cascade;
alter table public.clients add column if not exists user_id uuid references auth.users(id) on delete cascade;
alter table public.tasks add column if not exists user_id uuid references auth.users(id) on delete cascade;
alter table public.transactions add column if not exists user_id uuid references auth.users(id) on delete cascade;
alter table public.monthly_cash add column if not exists user_id uuid references auth.users(id) on delete cascade;
alter table public.receipts add column if not exists user_id uuid references auth.users(id) on delete cascade;

update public.projects set row_id = gen_random_uuid() where row_id is null;
update public.clients set row_id = gen_random_uuid() where row_id is null;
update public.tasks set row_id = gen_random_uuid() where row_id is null;
update public.transactions set row_id = gen_random_uuid() where row_id is null;
update public.monthly_cash set row_id = gen_random_uuid() where row_id is null;
update public.receipts set row_id = gen_random_uuid() where row_id is null;

alter table public.projects alter column row_id set not null;
alter table public.clients alter column row_id set not null;
alter table public.tasks alter column row_id set not null;
alter table public.transactions alter column row_id set not null;
alter table public.monthly_cash alter column row_id set not null;
alter table public.receipts alter column row_id set not null;

do $$
begin
  if exists (
    select 1
    from information_schema.table_constraints
    where table_schema = 'public'
      and table_name = 'projects'
      and constraint_type = 'PRIMARY KEY'
      and constraint_name = 'projects_pkey'
  ) then
    alter table public.projects drop constraint projects_pkey;
  end if;

  if exists (
    select 1
    from information_schema.table_constraints
    where table_schema = 'public'
      and table_name = 'clients'
      and constraint_type = 'PRIMARY KEY'
      and constraint_name = 'clients_pkey'
  ) then
    alter table public.clients drop constraint clients_pkey;
  end if;

  if exists (
    select 1
    from information_schema.table_constraints
    where table_schema = 'public'
      and table_name = 'tasks'
      and constraint_type = 'PRIMARY KEY'
      and constraint_name = 'tasks_pkey'
  ) then
    alter table public.tasks drop constraint tasks_pkey;
  end if;

  if exists (
    select 1
    from information_schema.table_constraints
    where table_schema = 'public'
      and table_name = 'transactions'
      and constraint_type = 'PRIMARY KEY'
      and constraint_name = 'transactions_pkey'
  ) then
    alter table public.transactions drop constraint transactions_pkey;
  end if;

  if exists (
    select 1
    from information_schema.table_constraints
    where table_schema = 'public'
      and table_name = 'monthly_cash'
      and constraint_type = 'PRIMARY KEY'
      and constraint_name = 'monthly_cash_pkey'
  ) then
    alter table public.monthly_cash drop constraint monthly_cash_pkey;
  end if;

  if exists (
    select 1
    from information_schema.table_constraints
    where table_schema = 'public'
      and table_name = 'receipts'
      and constraint_type = 'PRIMARY KEY'
      and constraint_name = 'receipts_pkey'
  ) then
    alter table public.receipts drop constraint receipts_pkey;
  end if;
end $$;

alter table public.projects add constraint projects_pkey primary key (row_id);
alter table public.clients add constraint clients_pkey primary key (row_id);
alter table public.tasks add constraint tasks_pkey primary key (row_id);
alter table public.transactions add constraint transactions_pkey primary key (row_id);
alter table public.monthly_cash add constraint monthly_cash_pkey primary key (row_id);
alter table public.receipts add constraint receipts_pkey primary key (row_id);

create unique index if not exists projects_user_id_id_key on public.projects (user_id, id);
create unique index if not exists clients_user_id_company_key on public.clients (user_id, company);
create unique index if not exists tasks_user_id_id_key on public.tasks (user_id, id);
create unique index if not exists transactions_user_id_id_key on public.transactions (user_id, id);
create unique index if not exists monthly_cash_user_id_id_key on public.monthly_cash (user_id, id);
create unique index if not exists receipts_user_id_id_key on public.receipts (user_id, id);

do $$
declare
  table_name text;
begin
  foreach table_name in array array['projects', 'clients', 'tasks', 'transactions', 'monthly_cash', 'receipts']
  loop
    execute format('alter table public.%I enable row level security', table_name);

    execute format('drop policy if exists "shift_read" on public.%I', table_name);
    execute format('drop policy if exists "shift_insert" on public.%I', table_name);
    execute format('drop policy if exists "shift_update" on public.%I', table_name);
    execute format('drop policy if exists "shift_delete" on public.%I', table_name);
    execute format('drop policy if exists "shift_auth_read" on public.%I', table_name);
    execute format('drop policy if exists "shift_auth_insert" on public.%I', table_name);
    execute format('drop policy if exists "shift_auth_update" on public.%I', table_name);
    execute format('drop policy if exists "shift_auth_delete" on public.%I', table_name);

    execute format('create policy "shift_auth_read" on public.%I for select to authenticated using (auth.uid() = user_id)', table_name);
    execute format('create policy "shift_auth_insert" on public.%I for insert to authenticated with check (auth.uid() = user_id)', table_name);
    execute format('create policy "shift_auth_update" on public.%I for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id)', table_name);
    execute format('create policy "shift_auth_delete" on public.%I for delete to authenticated using (auth.uid() = user_id)', table_name);
  end loop;
end $$;
