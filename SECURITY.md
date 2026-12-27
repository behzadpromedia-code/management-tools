# SECURITY

## Принципы безопасности

1. **Никаких секретов в Git и браузере.**
   - В репозитории присутствуют только публичная конфигурация (`assets/app-config.js`) и шаблон `.env.example`.
   - `SUPABASE_SERVICE_ROLE_KEY`, ключи FX-провайдера, AI-провайдера и Forixa хранятся исключительно в серверных переменных окружения.
   - `.gitignore` исключает `.env`, `.env.*`, `*.local.js`, `*.local.json`, `.dev.vars`, `backups/`.
2. **Защита от XSS.**
   - Все динамические строки в пользовательских таблицах (`BSC`, `KPI`, `OKR`, `RACI`, `Чек-лист`, `Канбан`, `Бюджет`, `Хронометраж`) экранируются через `MGMT_DOM.escapeHtml`.
   - Целевой этап 2: полный отказ от inline-обработчиков (`onclick`/`oninput`) и перевод CSP из `Report-Only` в строгий режим.
3. **Заголовки безопасности (`_headers`).**
   - `X-Content-Type-Options: nosniff`
   - `X-Frame-Options: DENY`
   - `Referrer-Policy: strict-origin-when-cross-origin`
   - `Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()`
   - `Content-Security-Policy-Report-Only` (на Этапе 2 ужесточается после удаления inline JS).
4. **Безопасность БД (Supabase/PostgreSQL).**
   - Row Level Security включён на всех таблицах.
   - Функции `security definer` фиксируют `set search_path = public`.
   - Роли хранятся отдельно от изменяемых пользователем полей профиля.
   - В `002_hardening.sql` прямые вставки клиента в `admin_audit_log` отозваны; журнал ведётся только серверными триггерами.
   - Защита от перезаписи параллельных изменений реализована через RPC `save_workspace_versioned` с проверкой `expected_version`.
5. **Безопасность AI (Этап 5).**
   - Явное разделение фактических данных, детерминированных расчётов и AI-рекомендаций.
   - Защита от prompt injection, изоляция контекста по `organization_id`, журналирование запросов, лимиты затрат и подтверждение пользователем значимых действий.
