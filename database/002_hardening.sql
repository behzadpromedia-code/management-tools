-- Management Tools: 002 hardening migration
-- Adds editor role helper/policies, automatic server-side audit logging,
-- workspace_versions retention, optimistic-locking RPC, and latest FX view.

begin;

-- 1. Editor role helper & scoped content policies
create or replace function public.is_editor()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists(
    select 1 from public.user_roles
    where user_id = auth.uid() and role in ('admin','editor')
  );
$$;

revoke all on function public.is_editor() from public;
grant execute on function public.is_editor() to authenticated;

drop policy if exists content_editor_read on public.content_items;
create policy content_editor_read on public.content_items for select to authenticated
using (public.is_editor());

drop policy if exists content_editor_update on public.content_items;
create policy content_editor_update on public.content_items for update to authenticated
using (public.is_editor())
with check (public.is_editor());

drop policy if exists translations_editor_manage on public.content_translations;
create policy translations_editor_manage on public.content_translations for select to authenticated
using (public.is_editor());

drop policy if exists translations_editor_write on public.content_translations;
create policy translations_editor_write on public.content_translations for insert to authenticated
with check (public.is_editor());

drop policy if exists translations_editor_update on public.content_translations;
create policy translations_editor_update on public.content_translations for update to authenticated
using (public.is_editor())
with check (public.is_editor());

-- 2. Automatic server-side audit log (revoke direct client inserts so logs cannot be spoofed)
drop policy if exists audit_admin_insert on public.admin_audit_log;
revoke insert on public.admin_audit_log from authenticated;

create or replace function public.log_admin_audit()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_entity_id text;
  v_before jsonb;
  v_after jsonb;
begin
  if tg_op = 'INSERT' then
    v_before := null;
    v_after := to_jsonb(new);
    v_entity_id := coalesce(v_after->>'id', v_after->>'item_id', v_after->>'user_id');
  elsif tg_op = 'UPDATE' then
    v_before := to_jsonb(old);
    v_after := to_jsonb(new);
    v_entity_id := coalesce(v_after->>'id', v_after->>'item_id', v_after->>'user_id');
  else
    v_before := to_jsonb(old);
    v_after := null;
    v_entity_id := coalesce(v_before->>'id', v_before->>'item_id', v_before->>'user_id');
  end if;

  insert into public.admin_audit_log(actor_user_id, action, entity_type, entity_id, before_data, after_data)
  values (auth.uid(), tg_op, tg_table_name, v_entity_id, v_before, v_after);

  if tg_op = 'DELETE' then
    return old;
  end if;
  return new;
end;
$$;

revoke all on function public.log_admin_audit() from public, anon, authenticated;

drop trigger if exists audit_content_items on public.content_items;
create trigger audit_content_items
after insert or update or delete on public.content_items
for each row execute function public.log_admin_audit();

drop trigger if exists audit_content_translations on public.content_translations;
create trigger audit_content_translations
after insert or update or delete on public.content_translations
for each row execute function public.log_admin_audit();

drop trigger if exists audit_user_roles on public.user_roles;
create trigger audit_user_roles
after insert or update or delete on public.user_roles
for each row execute function public.log_admin_audit();

-- 3. Retention policy for workspace_versions (keep latest 50 snapshots per workspace)
create or replace function public.prune_workspace_versions(p_workspace_id uuid, p_keep integer default 50)
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
  v_deleted integer := 0;
begin
  delete from public.workspace_versions
  where workspace_id = p_workspace_id
    and version not in (
      select version from public.workspace_versions
      where workspace_id = p_workspace_id
      order by version desc
      limit greatest(1, p_keep)
    );
  get diagnostics v_deleted = row_count;
  return v_deleted;
end;
$$;

revoke all on function public.prune_workspace_versions(uuid, integer) from public, anon, authenticated;

create or replace function public.snapshot_workspace_version()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.data is distinct from old.data then
    insert into public.workspace_versions(workspace_id, user_id, version, data)
    values (old.id, old.user_id, old.version, old.data)
    on conflict (workspace_id, version) do nothing;
    new.version = old.version + 1;
    perform public.prune_workspace_versions(old.id, 50);
  end if;
  new.updated_at = now();
  return new;
end;
$$;

revoke all on function public.snapshot_workspace_version() from public, anon, authenticated;

-- 4. Atomic optimistic-locking RPC for cloud sync
create or replace function public.save_workspace_versioned(
  p_workspace_id uuid,
  p_expected_version bigint,
  p_data jsonb,
  p_client_updated_at timestamptz default now()
)
returns jsonb
language plpgsql
security invoker
set search_path = public
as $$
declare
  v_current record;
  v_updated record;
begin
  if auth.uid() is null then
    raise exception 'Authentication required';
  end if;

  select id, version, data, updated_at
  into v_current
  from public.workspaces
  where id = p_workspace_id and user_id = auth.uid()
  for update;

  if not found then
    return jsonb_build_object('ok', false, 'reason', 'not_found');
  end if;

  if p_expected_version is not null and v_current.version <> p_expected_version then
    return jsonb_build_object(
      'ok', false,
      'conflict', true,
      'serverVersion', v_current.version,
      'serverData', v_current.data,
      'updatedAt', v_current.updated_at
    );
  end if;

  update public.workspaces
  set data = p_data,
      client_updated_at = p_client_updated_at
  where id = p_workspace_id and user_id = auth.uid()
  returning id, version, updated_at into v_updated;

  return jsonb_build_object(
    'ok', true,
    'conflict', false,
    'id', v_updated.id,
    'version', v_updated.version,
    'updatedAt', v_updated.updated_at
  );
end;
$$;

revoke all on function public.save_workspace_versioned(uuid, bigint, jsonb, timestamptz) from public, anon;
grant execute on function public.save_workspace_versioned(uuid, bigint, jsonb, timestamptz) to authenticated;

-- 5. Convenience view for latest exchange rate per pair and type
create or replace view public.exchange_rates_latest
with (security_invoker = true)
as
select distinct on (base_currency, quote_currency, rate_type)
  base_currency,
  quote_currency,
  rate,
  source,
  rate_type,
  observed_at,
  fetched_at
from public.exchange_rates
order by base_currency, quote_currency, rate_type, observed_at desc;

grant select on public.exchange_rates_latest to anon, authenticated;

commit;
