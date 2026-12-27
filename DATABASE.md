# DATABASE

## Миграции

1. `database/001_initial_schema.sql` — базовая схема:
   - `profiles`, `workspaces`, `workspace_versions`, `user_roles`, `content_items`, `content_translations`, `exchange_rates`, `admin_audit_log`.
   - Триггеры `handle_new_user`, `touch_updated_at`, `snapshot_workspace_version`.
   - Функция `is_admin()` и базовые RLS-политики.
2. `database/002_hardening.sql` — усиление безопасности и синхронизации:
   - `is_editor()` и scoped RLS-политики для роли `editor`.
   - Автоматический триггерный `admin_audit_log` (прямой `INSERT` от клиента отозван).
   - Удержание версий `prune_workspace_versions` (50 последних снимков на рабочую область).
   - Атомарный RPC `save_workspace_versioned(p_workspace_id, p_expected_version, p_data, p_client_updated_at)`.
   - Представление `exchange_rates_latest` (`security_invoker = true`).
3. `database/003_multitenancy_rbac.sql` *(планируется на Этапе 3)*:
   - `organizations`, `organization_members`, `organization_invitations`.
   - Разделение платформенных (`platform_super_admin`, `platform_admin`) и организационных (`org_owner`, `org_admin`, `manager`, `employee`, `viewer`) ролей.
   - Сущности единой бизнес-модели (`departments`, `goals`, `kpis`, `okrs`, `projects`, `tasks`, `risks`, `decisions`, `budgets`, `processes`).
   - Тарифы и лимиты (`plans`, `subscriptions`, `usage_events`, `ai_audit_log`, `integration_connections`).
   - Мягкое/безопасное удаление и строгий RLS по `organization_id`.

## Применение миграций

В SQL Editor Supabase (либо через Supabase CLI в рамках Staging/Production):
1. Выполнить `001_initial_schema.sql`.
2. Выполнить `002_hardening.sql`.
3. После проверки — `003_multitenancy_rbac.sql`.
4. Назначить первого администратора вручную (см. комментарий в конце `001_initial_schema.sql`).
