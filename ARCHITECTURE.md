# ARCHITECTURE

## Текущая архитектура (v1.0.0)

Приложение представляет собой локально-приоритетное (offline-first) многоязычное веб-приложение:

1. **Единая точка входа** — `index.html` (90 разделов, темы `visual` / `classic`, цветовые схемы `light` / `dark`, легаси-страницы заменены редиректами).
2. **Расчётное ядро** — `assets/calc-core.js` (чистые функции без DOM-зависимостей, переиспользуются в тестах Node.js).
3. **Утилиты безопасности DOM** — `assets/dom-utils.js` (`escapeHtml`, `escapeAttr`, `safeNumber`).
4. **Дизайн-система v2** — `assets/design-v2.css` + `assets/design-v2.js` (типографика с кириллицей, семантические статусы, тёмная тема, `Ctrl+K`, избранное/недавние, тултипы графиков, печать PDF).
5. **Слой надёжности и хранения** — `assets/reliability-pack.js` (единый снапшот `management-workspace-v2`, адаптеры модулей `MGMT_RELIABILITY_ADAPTERS`, валидация, экспорт/импорт JSON).
6. **Облачный адаптер** — `assets/cloud-sync.js` (по умолчанию отключён; FNV-1a checksum, `inFlight`-блокировка, retry с backoff, события конфликтов версий).
7. **PWA** — `manifest.json` + `sw.js` (network-first для HTML и конфига, stale-while-revalidate для статики).
8. **Модули предметной области** — `profile-wizard.js`, `approved-modules.js`, `remaining-modules.js`, `team-leadership-tests.js`, `second-wave-modules.js`, `strategic-templates.js`, `nav-accordion.js`, `site-chrome.js`.

## Целевая архитектура (Этапы 2–5)

- **Сборка:** Vite (без тяжёлых фреймворков вроде React/Next.js) с сохранением всех существующих инструментов и обратной совместимости.
- **Слои:** `core` (расчёты, хранилище, миграции, i18n, темы, безопасный DOM, события) → `registry` (единый реестр 90 инструментов) → `domain` (единая бизнес-модель и workflow-цепочки) → `cloud` (Supabase Auth, RBAC, очередь синхронизации) → `saas` (тарифы, лимиты, feature flags) → `ai` (AI Provider Adapter + Ollama) → `integrations` (Forixa API adapter).
- **Данные и безопасность:** PostgreSQL + Row Level Security (Supabase) с жёсткой изоляцией организаций (`organization_id`), 7 ролей платформенного и организационного уровней, триггерный аудит.

Подробные исторические заметки: [docs/architecture.md](docs/architecture.md).
