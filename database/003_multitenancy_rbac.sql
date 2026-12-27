-- Management Tools: 003 multi-tenant organizations, 7-role RBAC, SaaS billing foundation,
-- AI audit log, and external integration connections.
-- Apply after 001_initial_schema.sql and 002_hardening.sql.

begin;

-- 1. Platform-level roles (separate from organization-level roles)
create table if not exists public.platform_roles (
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('platform_super_admin','platform_admin')),
  granted_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  primary key (user_id, role)
);

-- 2. Organizations (tenants) with soft delete support
create table if not exists public.organizations (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9][a-z0-9-]{1,62}$'),
  name text not null,
  industry text,
  default_locale text not null default 'ru' check (default_locale in ('ru','en','de','fa')),
  default_currency text not null default 'RUB' check (default_currency in ('RUB','USD','EUR','IRR')),
  settings jsonb not null default '{}'::jsonb,
  created_by uuid references auth.users(id) on delete set null default auth.uid(),
  deleted_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 3. Organization memberships (5 organizational roles)
create table if not exists public.organization_members (
  organization_id uuid not null references public.organizations(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('org_owner','org_admin','manager','employee','viewer')),
  invited_by uuid references auth.users(id) on delete set null,
  joined_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (organization_id, user_id)
);

-- 4. Organization invitations (stores SHA-256 token hash only, never raw tokens)
create table if not exists public.organization_invitations (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  email text not null,
  role text not null check (role in ('org_admin','manager','employee','viewer')),
  token_hash text not null unique,
  status text not null default 'pending' check (status in ('pending','accepted','revoked','expired')),
  invited_by uuid references auth.users(id) on delete set null default auth.uid(),
  expires_at timestamptz not null,
  created_at timestamptz not null default now()
);

-- 5. Link workspaces to organizations (nullable for personal backwards compatibility)
alter table public.workspaces
  add column if not exists organization_id uuid references public.organizations(id) on delete cascade,
  add column if not exists deleted_at timestamptz;

create index if not exists workspaces_org_updated_idx on public.workspaces(organization_id, updated_at desc) where deleted_at is null;
create index if not exists org_members_user_idx on public.organization_members(user_id, organization_id);
create index if not exists org_invites_org_status_idx on public.organization_invitations(organization_id, status);

-- 6. Commercial SaaS tables (no real payment provider connected yet)
create table if not exists public.plans (
  id text primary key check (id in ('free','professional','business','enterprise')),
  name text not null,
  max_organizations integer not null default 1,
  max_members integer not null default 1,
  max_workspaces integer not null default 1,
  ai_monthly_requests integer not null default 0,
  features jsonb not null default '{}'::jsonb,
  active boolean not null default true,
  updated_at timestamptz not null default now()
);

insert into public.plans(id, name, max_organizations, max_members, max_workspaces, ai_monthly_requests, features)
values
  ('free', 'Free', 1, 1, 1, 0, '{"offline":true,"exportJson":true}'::jsonb),
  ('professional', 'Professional', 2, 5, 5, 50, '{"offline":true,"exportJson":true,"cloudSync":true,"advancedAnalytics":true}'::jsonb),
  ('business', 'Business', 5, 25, 25, 300, '{"offline":true,"exportJson":true,"cloudSync":true,"advancedAnalytics":true,"executiveDashboard":true,"integrations":true}'::jsonb),
  ('enterprise', 'Enterprise', 50, 500, 500, 5000, '{"offline":true,"exportJson":true,"cloudSync":true,"advancedAnalytics":true,"executiveDashboard":true,"integrations":true,"sso":true,"auditExport":true}'::jsonb)
on conflict (id) do nothing;

create table if not exists public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null unique references public.organizations(id) on delete cascade,
  plan_id text not null references public.plans(id),
  status text not null default 'active' check (status in ('trialing','active','past_due','canceled','suspended')),
  current_period_end timestamptz,
  updated_at timestamptz not null default now()
);

create table if not exists public.usage_events (
  id bigint generated always as identity primary key,
  organization_id uuid references public.organizations(id) on delete cascade,
  user_id uuid references auth.users(id) on delete set null,
  event_type text not null,
  quantity integer not null default 1 check (quantity > 0),
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

-- 7. AI operation audit log (tracks provider, cost estimate, and tenant isolation)
create table if not exists public.ai_audit_log (
  id bigint generated always as identity primary key,
  organization_id uuid not null references public.organizations(id) on delete cascade,
  user_id uuid references auth.users(id) on delete set null,
  provider text not null,
  model text,
  task_type text not null,
  tokens_in integer not null default 0,
  tokens_out integer not null default 0,
  estimated_cost_usd numeric(10,6) not null default 0,
  approved_by_user boolean not null default false,
  created_at timestamptz not null default now()
);

-- 8. External integration metadata (e.g., optional Forixa API — never stores raw secret keys in client tables)
create table if not exists public.integration_connections (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  provider text not null check (provider in ('forixa','webhook')),
  status text not null default 'disabled' check (status in ('disabled','active','error')),
  scopes text[] not null default '{}',
  config jsonb not null default '{}'::jsonb,
  last_sync_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (organization_id, provider)
);

-- 9. Security-definer helper functions with locked search_path
create or replace function public.is_platform_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists(
    select 1 from public.platform_roles
    where user_id = auth.uid() and role in ('platform_super_admin','platform_admin')
  ) or public.is_admin();
$$;

create or replace function public.is_org_member(p_org_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists(
    select 1 from public.organization_members m
    join public.organizations o on o.id = m.organization_id
    where m.organization_id = p_org_id
      and m.user_id = auth.uid()
      and o.deleted_at is null
  );
$$;

create or replace function public.has_org_role(p_org_id uuid, p_roles text[])
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists(
    select 1 from public.organization_members m
    join public.organizations o on o.id = m.organization_id
    where m.organization_id = p_org_id
      and m.user_id = auth.uid()
      and m.role = any(p_roles)
      and o.deleted_at is null
  );
$$;

revoke all on function public.is_platform_admin() from public;
revoke all on function public.is_org_member(uuid) from public;
revoke all on function public.has_org_role(uuid, text[]) from public;
grant execute on function public.is_platform_admin() to authenticated;
grant execute on function public.is_org_member(uuid) to authenticated;
grant execute on function public.has_org_role(uuid, text[]) to authenticated;

-- 10. Updated_at & audit triggers
drop trigger if exists organizations_touch_updated_at on public.organizations;
create trigger organizations_touch_updated_at before update on public.organizations
for each row execute function public.touch_updated_at();

drop trigger if exists org_members_touch_updated_at on public.organization_members;
create trigger org_members_touch_updated_at before update on public.organization_members
for each row execute function public.touch_updated_at();

drop trigger if exists audit_organizations on public.organizations;
create trigger audit_organizations after insert or update or delete on public.organizations
for each row execute function public.log_admin_audit();

drop trigger if exists audit_org_members on public.organization_members;
create trigger audit_org_members after insert or update or delete on public.organization_members
for each row execute function public.log_admin_audit();

drop trigger if exists audit_subscriptions on public.subscriptions;
create trigger audit_subscriptions after insert or update or delete on public.subscriptions
for each row execute function public.log_admin_audit();

-- 11. Enable RLS on all new tables
alter table public.platform_roles enable row level security;
alter table public.organizations enable row level security;
alter table public.organization_members enable row level security;
alter table public.organization_invitations enable row level security;
alter table public.plans enable row level security;
alter table public.subscriptions enable row level security;
alter table public.usage_events enable row level security;
alter table public.ai_audit_log enable row level security;
alter table public.integration_connections enable row level security;

-- 12. Strict multi-tenant RLS policies
create policy platform_roles_read_own on public.platform_roles for select to authenticated
using (user_id = (select auth.uid()) or public.is_platform_admin());
create policy platform_roles_super_manage on public.platform_roles for all to authenticated
using (exists(select 1 from public.platform_roles pr where pr.user_id = auth.uid() and pr.role = 'platform_super_admin'))
with check (exists(select 1 from public.platform_roles pr where pr.user_id = auth.uid() and pr.role = 'platform_super_admin'));

create policy orgs_select_member on public.organizations for select to authenticated
using (public.is_org_member(id) or public.is_platform_admin());
create policy orgs_insert_auth on public.organizations for insert to authenticated
with check (created_by = (select auth.uid()));
create policy orgs_update_admin on public.organizations for update to authenticated
using (public.has_org_role(id, array['org_owner','org_admin']) or public.is_platform_admin())
with check (public.has_org_role(id, array['org_owner','org_admin']) or public.is_platform_admin());

create policy org_members_select on public.organization_members for select to authenticated
using (public.is_org_member(organization_id) or public.is_platform_admin());
create policy org_members_manage on public.organization_members for all to authenticated
using (public.has_org_role(organization_id, array['org_owner','org_admin']) or public.is_platform_admin())
with check (public.has_org_role(organization_id, array['org_owner','org_admin']) or public.is_platform_admin());

create policy org_invites_manage on public.organization_invitations for all to authenticated
using (public.has_org_role(organization_id, array['org_owner','org_admin']) or public.is_platform_admin())
with check (public.has_org_role(organization_id, array['org_owner','org_admin']) or public.is_platform_admin());

create policy plans_public_read on public.plans for select to anon, authenticated using (active = true);
create policy plans_platform_manage on public.plans for all to authenticated
using (public.is_platform_admin()) with check (public.is_platform_admin());

create policy subs_member_read on public.subscriptions for select to authenticated
using (public.is_org_member(organization_id) or public.is_platform_admin());
create policy subs_platform_manage on public.subscriptions for all to authenticated
using (public.is_platform_admin()) with check (public.is_platform_admin());

create policy usage_read_admin on public.usage_events for select to authenticated
using (public.has_org_role(organization_id, array['org_owner','org_admin']) or public.is_platform_admin());
create policy usage_insert_member on public.usage_events for insert to authenticated
with check (organization_id is null or public.is_org_member(organization_id));

create policy ai_audit_read on public.ai_audit_log for select to authenticated
using (public.has_org_role(organization_id, array['org_owner','org_admin','manager']) or public.is_platform_admin());
create policy ai_audit_insert on public.ai_audit_log for insert to authenticated
with check (public.is_org_member(organization_id) and user_id = (select auth.uid()));

create policy integrations_read on public.integration_connections for select to authenticated
using (public.has_org_role(organization_id, array['org_owner','org_admin']) or public.is_platform_admin());
create policy integrations_manage on public.integration_connections for all to authenticated
using (public.has_org_role(organization_id, array['org_owner','org_admin']) or public.is_platform_admin())
with check (public.has_org_role(organization_id, array['org_owner','org_admin']) or public.is_platform_admin());

-- Scoped organization workspace access (in addition to personal workspace ownership)
drop policy if exists workspaces_org_select on public.workspaces;
create policy workspaces_org_select on public.workspaces for select to authenticated
using (deleted_at is null and organization_id is not null and public.is_org_member(organization_id));

drop policy if exists workspaces_org_write on public.workspaces;
create policy workspaces_org_write on public.workspaces for update to authenticated
using (deleted_at is null and organization_id is not null and public.has_org_role(organization_id, array['org_owner','org_admin','manager','employee']))
with check (organization_id is not null and public.has_org_role(organization_id, array['org_owner','org_admin','manager','employee']));

grant select on public.plans to anon, authenticated;
grant select, insert, update, delete on public.organizations, public.organization_members, public.organization_invitations, public.integration_connections to authenticated;
grant select on public.subscriptions, public.platform_roles to authenticated;
grant select, insert on public.usage_events, public.ai_audit_log to authenticated;

commit;
