# DEPLOYMENT

## Окружения

- **Local / Development:** локальный статический сервер или `vite dev` (Этап 2+), `cloud.enabled = false`.
- **Staging (Preview):** Cloudflare Pages preview-ветка + отдельный проект Supabase Staging.
- **Production:** ветка `main` → Cloudflare Pages Production + проект Supabase Production.

## Публикация (Cloudflare Pages)

- **Build command (v1.0.0):** пусто (статическая отдача корня репозитория). После Этапа 2: `npm run build`, output directory: `dist`.
- **Headers & Redirects:** применяются автоматически из `_headers` и `_redirects`.
- **Переменные окружения:** см. `.env.example`.

## Резервное копирование и восстановление

### Репозиторий (серверный/локальный архив)
```bash
node scripts/backup.mjs backup
node scripts/backup.mjs verify backups/<имя-архива>.tar.gz
```
Восстановление из архива:
```bash
tar -xzf backups/<имя-архива>.tar.gz -C /path/to/restore
```

### Пользовательская рабочая область (браузер)
- Экспорт JSON: панель `Рабочая область` → `Экспорт`.
- Импорт JSON: панель `Рабочая область` → `Импорт` (восстанавливает все разделы, настройки и профиль компании).

## Откат релизов

1. В Git: `git revert <commit>` или откат на стабильный тег (`git checkout v1.0.0`).
2. В Cloudflare Pages: мгновенный Rollback к предыдущему успешному deployment в панели проекта.
3. В БД: все миграции аддитивны (`001` → `002` → `003`); перед применением на Production выполняется снимок базы Supabase.
