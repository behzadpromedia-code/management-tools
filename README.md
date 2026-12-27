# Инструменты менеджмента

Мультиязычная offline-first платформа стратегического и операционного менеджмента (90 разделов, 87 инструментов и шаблонов, 4 языка `RU / EN / DE / FA` с RTL и персидскими цифрами, темы `Visual` / `Classic` и режимы `Light` / `Dark`).

Основная точка входа: `index.html`. Файлы `instrumenty-menedzhmenta_visual.html` и `instrumenty-menedzhmenta_15.html` сохранены как лёгкие перенаправления для совместимости старых ссылок.

## Возможности (v1.0.0)

- Все калькуляторы, аналитические модули, тесты и шаблоны работают прямо в браузере без бэкенда.
- **Design v2**: шрифты с нативной кириллицей (`Manrope`, `IBM Plex Sans`, `JetBrains Mono`), `tabular-nums`, семантические статусы (`--ok`, `--warn`, `--danger`), тёмная тема, командная палитра `Ctrl+K`, избранное/недавние, hover-тултипы графиков, режим печати PDF и копирование сводки.
- Автосохранение, валидация, экспорт и импорт JSON (включая профиль компании).
- PWA (`manifest.json`, `sw.js`), SEO/Open Graph метатеги, заголовки безопасности `_headers`.
- Подготовленные (но отключённые по умолчанию) слой облачной синхронизации `assets/cloud-sync.js` и миграции PostgreSQL/Supabase (`database/001_initial_schema.sql`, `database/002_hardening.sql`).

## Тесты и резервное копирование

```bash
# Автоматические тесты
node --test tests/*.test.mjs

# Резервная копия репозитория с проверкой SHA-256
node scripts/backup.mjs backup
node scripts/backup.mjs verify backups/<archive>.tar.gz
```

## Документация

- [ROADMAP.md](ROADMAP.md) — план 5 этапов модернизации и чек-листы
- [STATUS.md](STATUS.md) — актуальный статус и внешние блокировки
- [CHANGELOG.md](CHANGELOG.md) — история версий
- [ARCHITECTURE.md](ARCHITECTURE.md) — архитектура платформы
- [SECURITY.md](SECURITY.md) — политика безопасности
- [DATABASE.md](DATABASE.md) — схема БД и миграции
- [API.md](API.md) — программные контракты и события
- [TESTING.md](TESTING.md) — стратегия и запуск тестов
- [DEPLOYMENT.md](DEPLOYMENT.md) — окружения, публикация, бэкапы, откат
- [AI_ARCHITECTURE.md](AI_ARCHITECTURE.md) — архитектура AI Provider Adapter
- [INTEGRATION_FORIXA.md](INTEGRATION_FORIXA.md) — API-контракт интеграции с Forixa
