# ROADMAP — Комплексная модернизация `instrumenty-menedzhmenta`

## Обзор этапов, зависимостей и рисков

| Этап | Цель | Зависимости | Основные риски | Статус |
|---|---|---|---|---|
| **1. Фиксация стабильной версии** | Аудит, `.gitignore`, тесты, документация, скрипт бэкапа, Git-тег `v1.0.0`, push | Нет | Незамеченные секреты (проверено: отсутствуют) | Завершён (`15573c6`, `v1.0.0`) |
| **2. Модернизация архитектуры (Vite)** | Центральный реестр инструментов, чистые модули (`core/`, `storage/`, `i18n/`, `theme/`, `security/`), CSP, миграция данных, E2E/интеграционные тесты | Этап 1 | Регрессии в 90 существующих разделах и inline-зависимостях | Завершён (локальный фундамент + `vite build`) |
| **3. Supabase и многопользовательская архитектура** | Multi-tenant SQL-миграции (`organizations`, `memberships`, `invitations`, 7 ролей), RLS, Auth/2FA, очередь офлайн-синхронизации, тесты изоляции 2 предприятий | Этап 2 | Живое подключение требует внешних учётных данных Supabase и SMTP | Подготовлен локально (ожидает живой Supabase) |
| **4. Публикация и SaaS-модель** | Окружения Dev/Staging/Prod, GitHub Actions CI/CD, `_headers` (строгая CSP), `sitemap.xml`, `robots.txt`, тарифы Free/Pro/Business/Enterprise, feature-gates, `/admin` | Этап 3 | Реальные платежи и домен требуют подтверждения владельца | Подготовлен локально (без платежей и домена) |
| **5. Интеллектуальная система менеджмента** | Единая бизнес-модель, цепочка передачи данных `PESTEL → SWOT → TOWS → Strategy → BSC → OKR → KPI → Projects → RACI → Budget → Control`, Executive Dashboard, AI Provider Adapter (включая Ollama), API-контракт Forixa | Этапы 2–4 | Вымышленные данные в рабочем пространстве, prompt injection, утечка контекста между организациями | Завершён (локальное ядро + контракты) |

## Чек-листы этапов

### Этап 1. Фиксация стабильной версии
- [x] Проверить ветку (`main`), удалённый репозиторий (`origin`), незакоммиченные изменения.
- [x] Проверить `.gitignore` и отсутствие секретов в репозитории.
- [x] Выполнить все существующие автотесты (`25/25 pass`).
- [x] Проверить приложение в браузере (Light/Dark, Classic/Visual, `Ctrl+K`, KPI, FA RTL, графики).
- [x] Подготовить скрипт резервного копирования и проверки целостности `scripts/backup.mjs`.
- [x] Актуализировать документацию (`README.md`, `CHANGELOG.md`, `ROADMAP.md`, `ARCHITECTURE.md`, `SECURITY.md`, `DATABASE.md`, `API.md`, `TESTING.md`, `DEPLOYMENT.md`, `AI_ARCHITECTURE.md`, `INTEGRATION_FORIXA.md`, `STATUS.md`).
- [x] Выполнить коммит, создать Git-тег `v1.0.0`, выполнить push.

### Этап 2. Модернизация архитектуры
- [x] Настроить `vite.config.js` с сохранением совместимости статических ассетов, тем Classic/Visual и PWA.
- [x] Создать централизованный реестр всех 90 разделов (`src/registry/tools-registry.js`).
- [x] Вынести единые слои: `src/core/calc-engine.js`, `src/core/storage.js`, `src/core/theme.js`, `src/core/i18n.js`, `src/core/dom-safe.js`, `src/core/events.js`, `src/main.js`.
- [x] Реализовать безопасное делегирование событий (`createActionDispatcher`) и `safeUrl` / `createEl` в `src/core/`.
- [x] Сохранить offline-first Service Worker и обратную совместимость `management-workspace-v2` (миграция `v1 → v2 → v3`).
- [x] Добавить модульные и интеграционные тесты (`tests/stage2-architecture.test.mjs`) + проверку сборки `vite build`.
- [ ] Постепенный перевод оставшихся легаси-модулей из `assets/*.js` и inline-скриптов на ES-модули (запланировано пошагово без риска регрессий, после чего CSP можно перевести из `Report-Only` в строгий режим).

### Этап 3. Supabase и многопользовательская архитектура
- [x] Подготовить миграцию `database/003_multitenancy_rbac.sql` (организации, участники, приглашения с `token_hash`, 7 ролей платформенного и организационного уровней, SaaS-таблицы, `ai_audit_log`, `integration_connections`, RLS, аудит, мягкое удаление).
- [x] Реализовать клиентский слой Auth + RBAC + offline sync queue (`src/cloud/auth-service.js`, `src/cloud/rbac.js`, `src/cloud/sync-queue.js`).
- [x] Поддержать оффлайн-очередь изменений с дедупликацией, retry и обнаружением конфликтов версий.
- [x] Добавить тесты изоляции данных двух независимых организаций и прав 7 ролей (`tests/stage3-multitenancy.test.mjs`).
- [ ] Подключить живой проект Supabase (Auth/SMTP/2FA и smoke-тест живого RLS) — **заблокировано отсутствием внешних ключей Supabase**.

### Этап 4. Подготовка к публикации и коммерческая SaaS-модель
- [x] Создать GitHub Actions workflow `.github/workflows/ci.yml` (синтаксис, тесты, аудит секретов, сборка Vite).
- [x] Подготовить окружения `dev` / `staging` / `production` (документация и `.env.example`).
- [x] Добавить `robots.txt`, `sitemap.xml`, актуализировать `_headers`, `_redirects`, PWA-манифест.
- [x] Реализовать систему тарифов и feature-flags (`src/saas/plans.js`: Free, Professional, Business, Enterprise) и `src/saas/error-monitor.js`.
- [x] Реализовать защищённый каркас административной панели `/admin/index.html` (без фиктивных пользователей/платежей).
- [ ] Подключить домен, Cloudflare Pages и реальный биллинг — **ожидает подтверждения владельца**.

### Этап 5. Интеллектуальная система менеджмента
- [x] Реализовать единую графовую/реляционную бизнес-модель (`src/domain/business-model.js`: 12 сущностей с проверкой изоляции организаций).
- [x] Реализовать конвейер передачи данных между инструментами (`src/domain/workflow-pipeline.js`: `PESTEL → SWOT → TOWS → Strategy → BSC → OKR → KPI → Projects → RACI → Budget → Control → Decisions`).
- [x] Реализовать живой агрегатор Executive Dashboard на реальных данных предприятия (`src/domain/executive-dashboard.js`, явный флаг `isDemo`).
- [x] Реализовать независимый `AI Provider Adapter` (`src/ai/ai-provider.js`: `local-rules`, `ollama`, защита от prompt injection, журналирование, квоты, флаг отключения, подтверждение действий, разделение facts/calculations/recommendations).
- [x] Реализовать версионируемый API-контракт и валидатор интеграции с Forixa (`src/integrations/forixa-adapter.js`, без изменения кода Forixa).
- [ ] Подключить живую модель Ollama / внешний LLM и реальный API Forixa — **опционально, требует внешних ресурсов и согласования**.
