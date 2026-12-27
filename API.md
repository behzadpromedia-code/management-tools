# API

## Локальные программные контракты (v1.0.0)

- `window.MGMT_DOM` (`assets/dom-utils.js`): `escapeHtml(value)`, `escapeAttr(value)`, `safeNumber(value, fallback)`.
- `window.MGMT_CALC` (`assets/calc-core.js`): `markupToMargin`, `marginToMarkup`, `profitability`, `breakEven`, `roi`, `unitEconomics`, `midpointElasticity`, `npv`, `oee`, `evm`, `abTest`, `fmeaRpn`, `pareto`.
- `window.MANAGEMENT_RELIABILITY` (`assets/reliability-pack.js`): `save()`, `restore(data)`, `validate()`, `validateActive()`, `exportData()`.
- `window.MGMT_RELIABILITY_ADAPTERS`: реестр адаптеров модулей (`profileWizard`, `riskRegister`, `remainingModules`, `strategicTemplates`, `teamLeadership`).
- `window.MANAGEMENT_CLOUD` (`assets/cloud-sync.js`): `registerProvider(provider)`, `syncNow(snapshot, options)`, `resolveConflict(choice)`, `schedule(snapshot)`, `getLocalSnapshot()`, `getChecksum(snapshot)`.
- `window.MGMT_DESIGN_V2` (`assets/design-v2.js`): `openSearch()`, `closeSearch()`, `setColorScheme(scheme, remember)`, `toggleColorScheme()`, `toggleFav(id)`, `copyActiveSummary()`, `refreshLabels()`.

## События браузера

- `management:workspace-saved` — локальное сохранение снапшота.
- `management:cloud-status` — изменение состояния синхронизации (`local-only`, `waiting-for-provider`, `ready`, `pending`, `syncing`, `synced`, `offline`, `error`, `conflict`).
- `management:cloud-conflict` — конфликт версий (`{ localSnapshot, serverData, serverVersion }`).

## Серверные контракты (Supabase RPC, Этап 3+)

- `save_workspace_versioned(p_workspace_id uuid, p_expected_version bigint, p_data jsonb, p_client_updated_at timestamptz)` → `{ ok, conflict, version?, serverVersion?, serverData?, updatedAt? }`.
- `is_admin()` / `is_editor()` → `boolean`.

## Версионируемый внешний API (Этап 5)

- `/api/v1/integrations/forixa/*` — см. [INTEGRATION_FORIXA.md](INTEGRATION_FORIXA.md).
- `/api/v1/ai/*` — см. [AI_ARCHITECTURE.md](AI_ARCHITECTURE.md).
