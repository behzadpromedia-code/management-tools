-- Management Tools: initial Supabase/PostgreSQL schema
-- Run this migration in a new Supabase project before enabling cloud sync.

begin;

create extension if not exists pgcrypto;

create or replace function public.touch_updated_at()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create table if not exists public.profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  locale text not null default 'ru' check (locale in ('ru','en','de','fa')),
  currency text not null default 'RUB' check (currency in ('RUB','USD','EUR','IRR')),
  timezone text not null default 'UTC',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.workspaces (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null default 'Основная рабочая область',
  period_type text not null default 'year' check (period_type in ('month','quarter','year','custom')),
  date_from date,
  date_to date,
  currency text not null default 'RUB' check (currency in ('RUB','USD','EUR','IRR')),
  data jsonb not null default '{}'::jsonb,
  version bigint not null default 1 check (version > 0),
  client_updated_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint workspace_custom_dates check (
    period_type <> 'custom'
    or (date_from is not null and date_to is not null and date_from <= date_to)
  )
);

create table if not exists public.workspace_versions (
  id bigint generated always as identity primary key,
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  version bigint not null,
  data jsonb not null,
  created_at timestamptz not null default now(),
  unique (workspace_id, version)
);

create table if not exists public.user_roles (
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('admin','editor','user')),
  created_at timestamptz not null default now(),
  primary key (user_id, role)
);

create table if not exists public.content_items (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  kind text not null default 'tool' check (kind in ('tool','test','template','reference')),
  category text not null,
  status text not null default 'draft' check (status in ('draft','published','archived')),
  sort_order integer not null default 0,
  settings jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.content_translations (
  item_id uuid not null references public.content_items(id) on delete cascade,
  locale text not null check (locale in ('ru','en','de','fa')),
  title text not null,
  description text not null default '',
  content jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  primary key (item_id, locale)
);

create table if not exists public.exchange_rates (
  base_currency text not null check (base_currency in ('RUB','USD','EUR','IRR')),
  quote_currency text not null check (quote_currency in ('RUB','USD','EUR','IRR')),
  rate numeric(30,12) not null check (rate > 0),
  source text not null,
  rate_type text not null default 'reference' check (rate_type in ('reference','official','market')),
  observed_at timestamptz not null,
  fetched_at timestamptz not null default now(),
  primary key (base_currency, quote_currency, rate_type, observed_at),
  check (base_currency <> quote_currency)
);

create table if not exists public.admin_audit_log (
  id bigint generated always as identity primary key,
  actor_user_id uuid references auth.users(id) on delete set null default auth.uid(),
  action text not null,
  entity_type text not null,
  entity_id text,
  before_data jsonb,
  after_data jsonb,
  created_at timestamptz not null default now()
);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles(user_id,display_name)
  values(new.id,coalesce(new.raw_user_meta_data->>'display_name',''))
  on conflict (user_id) do nothing;
  return new;
end;
$$;

revoke all on function public.handle_new_user() from public, anon, authenticated;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

insert into public.profiles(user_id,display_name)
select id,coalesce(raw_user_meta_data->>'display_name','') from auth.users
on conflict (user_id) do nothing;

create index if not exists workspaces_user_updated_idx on public.workspaces(user_id, updated_at desc);
create index if not exists workspace_versions_user_idx on public.workspace_versions(user_id, workspace_id, version desc);
create index if not exists content_items_status_order_idx on public.content_items(status, category, sort_order);
create index if not exists exchange_rates_lookup_idx on public.exchange_rates(base_currency, quote_currency, observed_at desc);
create index if not exists audit_actor_created_idx on public.admin_audit_log(actor_user_id, created_at desc);

create or replace function public.snapshot_workspace_version()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.data is distinct from old.data then
    insert into public.workspace_versions(workspace_id,user_id,version,data)
    values(old.id,old.user_id,old.version,old.data)
    on conflict (workspace_id,version) do nothing;
    new.version = old.version + 1;
  end if;
  new.updated_at = now();
  return new;
end;
$$;

revoke all on function public.snapshot_workspace_version() from public, anon, authenticated;
revoke all on function public.touch_updated_at() from public, anon, authenticated;

drop trigger if exists profiles_touch_updated_at on public.profiles;
create trigger profiles_touch_updated_at before update on public.profiles
for each row execute function public.touch_updated_at();

drop trigger if exists workspaces_snapshot_version on public.workspaces;
create trigger workspaces_snapshot_version before update on public.workspaces
for each row execute function public.snapshot_workspace_version();

drop trigger if exists content_items_touch_updated_at on public.content_items;
create trigger content_items_touch_updated_at before update on public.content_items
for each row execute function public.touch_updated_at();

drop trigger if exists content_translations_touch_updated_at on public.content_translations;
create trigger content_translations_touch_updated_at before update on public.content_translations
for each row execute function public.touch_updated_at();

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists(
    select 1 from public.user_roles
    where user_id = auth.uid() and role = 'admin'
  );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated;

alter table public.profiles enable row level security;
alter table public.workspaces enable row level security;
alter table public.workspace_versions enable row level security;
alter table public.user_roles enable row level security;
alter table public.content_items enable row level security;
alter table public.content_translations enable row level security;
alter table public.exchange_rates enable row level security;
alter table public.admin_audit_log enable row level security;

drop policy if exists profiles_select_own on public.profiles;
create policy profiles_select_own on public.profiles for select to authenticated
using ((select auth.uid()) = user_id or public.is_admin());
drop policy if exists profiles_insert_own on public.profiles;
create policy profiles_insert_own on public.profiles for insert to authenticated
with check ((select auth.uid()) = user_id);
drop policy if exists profiles_update_own on public.profiles;
create policy profiles_update_own on public.profiles for update to authenticated
using ((select auth.uid()) = user_id or public.is_admin())
with check ((select auth.uid()) = user_id or public.is_admin());
drop policy if exists profiles_delete_own on public.profiles;
create policy profiles_delete_own on public.profiles for delete to authenticated
using ((select auth.uid()) = user_id or public.is_admin());

drop policy if exists workspaces_own_rows on public.workspaces;
create policy workspaces_own_rows on public.workspaces for all to authenticated
using ((select auth.uid()) = user_id or public.is_admin())
with check ((select auth.uid()) = user_id or public.is_admin());

drop policy if exists workspace_versions_select_own on public.workspace_versions;
create policy workspace_versions_select_own on public.workspace_versions for select to authenticated
using ((select auth.uid()) = user_id or public.is_admin());

drop policy if exists roles_select_own on public.user_roles;
create policy roles_select_own on public.user_roles for select to authenticated
using ((select auth.uid()) = user_id or public.is_admin());
drop policy if exists roles_admin_manage on public.user_roles;
create policy roles_admin_manage on public.user_roles for all to authenticated
using (public.is_admin()) with check (public.is_admin());

drop policy if exists content_public_read on public.content_items;
create policy content_public_read on public.content_items for select to anon, authenticated
using (status = 'published');
drop policy if exists content_admin_manage on public.content_items;
create policy content_admin_manage on public.content_items for all to authenticated
using (public.is_admin()) with check (public.is_admin());

drop policy if exists translations_public_read on public.content_translations;
create policy translations_public_read on public.content_translations for select to anon, authenticated
using (exists(select 1 from public.content_items item where item.id=item_id and item.status='published'));
drop policy if exists translations_admin_manage on public.content_translations;
create policy translations_admin_manage on public.content_translations for all to authenticated
using (public.is_admin()) with check (public.is_admin());

drop policy if exists rates_public_read on public.exchange_rates;
create policy rates_public_read on public.exchange_rates for select to anon, authenticated using (true);
drop policy if exists rates_admin_manage on public.exchange_rates;
create policy rates_admin_manage on public.exchange_rates for all to authenticated
using (public.is_admin()) with check (public.is_admin());

drop policy if exists audit_admin_read on public.admin_audit_log;
create policy audit_admin_read on public.admin_audit_log for select to authenticated using (public.is_admin());
drop policy if exists audit_admin_insert on public.admin_audit_log;
create policy audit_admin_insert on public.admin_audit_log for insert to authenticated
with check (public.is_admin() and actor_user_id = (select auth.uid()));

grant select,insert,update,delete on public.profiles to authenticated;
grant select,insert,update,delete on public.workspaces to authenticated;
grant select on public.workspace_versions to authenticated;
grant select,insert,update,delete on public.user_roles to authenticated;
grant select on public.content_items,public.content_translations,public.exchange_rates to anon;
grant select,insert,update,delete on public.content_items,public.content_translations,public.exchange_rates to authenticated;
grant select,insert on public.admin_audit_log to authenticated;
grant usage,select on sequence public.admin_audit_log_id_seq to authenticated;

commit;

-- Bootstrap the first administrator manually in the Supabase SQL editor:
-- insert into public.user_roles(user_id,role) values ('USER_UUID_HERE','admin');
