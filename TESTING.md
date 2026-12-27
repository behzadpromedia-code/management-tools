# TESTING

## Запуск тестов

```bash
node --test tests/*.test.mjs
```

Или через npm:
```bash
npm test
# на Windows при политике ограничения PowerShell:
npm.cmd test
```

## Покрытие (v1.0.0)

- `tests/calc-core.test.mjs` — модульные тесты математических формул (`markup/margin`, `profitability`, `breakEven`, `roi`, `unitEconomics`, `midpointElasticity`, `npv`, `oee`, `evm`, `abTest`, `pareto`, `fmeaRpn`) и `escapeHtml`.
- `tests/static-checks.test.mjs` — проверка `.gitignore`, `manifest.json`, существования всех ссылок на ассеты в `index.html` и `sw.js`, SEO/OG-метатегов, экранирования и отсутствия потери фокуса, адаптера `profileWizard`, контрактов `cloud-sync.js`, миграций SQL, веса WebP и наличия компонентов Design v2.

## Ручная и браузерная проверка (QA)

Проверено на локальном HTTP-сервере:
- Отсутствие ошибок консоли и 404.
- Переключение тем `Visual` ↔ `Classic` и схем `Light` ↔ `Dark`.
- Переключение языков `RU` / `EN` / `DE` / `FA` (включая RTL и загрузку `Vazirmatn`).
- Командная палитра `Ctrl+K`, избранное и история недавних.
- Сохранение фокуса и экранирование в динамических таблицах.
- Графики (включая отрицательные значения в ДДС) и hover-тултипы.

## План расширения (Этапы 2–5)

- Тесты миграций данных, централизованного реестра и i18n.
- Интеграционные тесты облачной очереди синхронизации и конфликтов версий.
- Тесты изоляции двух независимых предприятий (RLS / RBAC 7 ролей).
- Тесты тарифов/лимитов, AI-адаптера (включая защиту от prompt injection) и валидации Forixa API.
