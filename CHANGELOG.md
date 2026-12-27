# CHANGELOG

Формат соответствует [Keep a Changelog](https://keepachangelog.com/ru/1.1.0/) и [Semantic Versioning](https://semver.org/lang/ru/).

## [1.0.0] — 2026-12-27

### Добавлено
- Единый `index.html` с живым переключением тем **Visual** и **Classic** (`data-theme`).
- **Design v2**:
  - Нативные кириллические шрифты `Manrope`, `IBM Plex Sans`, `JetBrains Mono` и `font-variant-numeric: tabular-nums`.
  - Семантические токены статусов `--ok`, `--warn`, `--danger` (независимо от брендовых акцентов).
  - Полноценная тёмная тема (`data-color-scheme="dark"`) с учётом `prefers-color-scheme`.
  - Командная палитра `Ctrl+K`, избранное и история недавних разделов.
  - Линейные SVG-иконки у всех 9 групп сайдбара, тонкий скроллбар, спокойные переключатели языков/валют.
  - Заголовки колонок и 3-плиточная сводка в `KPI-трекере`.
  - Компактный однострочный футер, кнопка «Копировать итог», режим печати `@media print`.
  - Hover-тултипы на столбчатых и кольцевых canvas-диаграммах.
- Модуль чистых расчётов `assets/calc-core.js` и общих DOM-утилит `assets/dom-utils.js`.
- PWA-манифест `manifest.json`, Service Worker `sw.js`, векторная иконка `assets/favicon.svg`.
- Заголовки безопасности `_headers` и правила редиректов `_redirects`.
- Усиленный слой синхронизации `assets/cloud-sync.js` (`inFlight`, FNV-1a checksum, retry с exponential backoff, обработка конфликтов версий).
- Миграция БД `database/002_hardening.sql` (роль `editor`, триггерный `admin_audit_log`, retention `workspace_versions`, RPC `save_workspace_versioned`, представление `exchange_rates_latest`).
- Автоматические тесты `tests/calc-core.test.mjs` и `tests/static-checks.test.mjs` (25 проверок).
- `.gitignore`, `.env.example`, `scripts/backup.mjs`.
- Полный пакет документации (`ROADMAP.md`, `ARCHITECTURE.md`, `SECURITY.md`, `DATABASE.md`, `API.md`, `TESTING.md`, `DEPLOYMENT.md`, `AI_ARCHITECTURE.md`, `INTEGRATION_FORIXA.md`, `STATUS.md`).

### Изменено
- Главное изображение сжато с `1.92 МБ` PNG до `105 КБ` WebP (`executive-dashboard.webp`) и `169 КБ` JPG для Open Graph.
- Старые файлы `instrumenty-menedzhmenta_visual.html` и `instrumenty-menedzhmenta_15.html` заменены лёгкими редиректами.
- Валидация в `assets/reliability-pack.js` переведена на `debounce` и проверку активной секции.
- `profile-wizard.js` подключён к `MGMT_RELIABILITY_ADAPTERS.profileWizard`.
- Шрифт `Vazirmatn` подгружается лениво при переключении на персидский язык (`FA`).
- Динамические счётчики разделов и инструментов в `site-chrome.js`.
- Отрисовка отрицательных столбцов и динамический расчёт отступа оси Y в `drawBarChart`.

### Исправлено
- Экранирование пользовательского ввода (`escHtml`) в динамических таблицах (`BSC`, `KPI`, `OKR`, `RACI`, `Чек-лист`, `Канбан`, `Бюджет`, `Хронометраж`).
- Потеря фокуса при вводе чисел в динамических таблицах.
- Отображение литеральных тегов `<b>ROS</b>`, `<b>ROA</b>`, `<b>ROE</b>` в `sec-profitability`.
- Контраст `<input type="number">` в тёмной теме.
- Дублирование заголовка на главной странице в теме Visual.
- Переполнение кнопок удаления `×` на планшетной ширине (`~769px`).
- Клиппинг подписей оси Y и наложение отрицательных столбцов в `sec-cashflow`.

## [0.1.0] — 2026-12-27 (исходный коммит `4ceaa2f`)
- Первый стабильный локальный вариант сайта с 90 разделами, 4 языками (`RU`, `EN`, `DE`, `FA`) и базовой схемой Supabase `001_initial_schema.sql`.
