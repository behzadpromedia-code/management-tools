import { escapeHtml, escapeAttr, safeUrl, createEl, clearAndAppend } from './core/dom-safe.js';
import { createStorageService, migrateWorkspaceSnapshot, CURRENT_SCHEMA_VERSION } from './core/storage.js';
import { resolveTheme, resolveColorScheme, getChartPalette } from './core/theme.js';
import { SUPPORTED_LOCALES, isRtl, getDirection, normalizeDigits, formatDigits, createTranslator } from './core/i18n.js';
import { createEventBus, createActionDispatcher } from './core/events.js';
import * as calc from './core/calc-engine.js';
import { TOOLS_REGISTRY, getToolById, getToolsByCategory, getRegistrySummary } from './registry/tools-registry.js';
import { PLANS, hasFeature, checkLimit, canAccessTool } from './saas/plans.js';
import { createErrorMonitor } from './saas/error-monitor.js';
import { can, assertCan } from './cloud/rbac.js';
import { createSyncQueue } from './cloud/sync-queue.js';
import { createAuthService } from './cloud/auth-service.js';
import { createBusinessModel, addEntity, validateBusinessModel } from './domain/business-model.js';
import { WORKFLOW_CHAIN, pestToSwotDraft, swotToTowsDraft, bscToOkrAndKpiDraft, buildCorrectiveActions } from './domain/workflow-pipeline.js';
import { buildExecutiveDashboard } from './domain/executive-dashboard.js';
import { createAiAssistant, createLocalRulesProvider, createOllamaProvider } from './ai/ai-provider.js';
import { validateForixaPayload, mapForixaMetricsToKpis } from './integrations/forixa-adapter.js';

export function bootstrapPlatform(options = {}) {
  const storage = createStorageService(options.storage);
  const events = createEventBus();
  const actions = createActionDispatcher(typeof document !== 'undefined' ? document : null);
  const errors = createErrorMonitor();

  const platform = {
    version: '2.0.0-arch',
    schemaVersion: CURRENT_SCHEMA_VERSION,
    dom: { escapeHtml, escapeAttr, safeUrl, createEl, clearAndAppend },
    storage,
    migrateWorkspaceSnapshot,
    theme: { resolveTheme, resolveColorScheme, getChartPalette },
    i18n: { SUPPORTED_LOCALES, isRtl, getDirection, normalizeDigits, formatDigits, createTranslator },
    events,
    actions,
    calc,
    registry: {
      items: TOOLS_REGISTRY,
      getById: getToolById,
      getByCategory: getToolsByCategory,
      summary: getRegistrySummary
    },
    cloud: { can, assertCan, createSyncQueue, createAuthService },
    saas: { PLANS, hasFeature, checkLimit, canAccessTool, errors },
    domain: {
      createBusinessModel,
      addEntity,
      validateBusinessModel,
      WORKFLOW_CHAIN,
      pestToSwotDraft,
      swotToTowsDraft,
      bscToOkrAndKpiDraft,
      buildCorrectiveActions,
      buildExecutiveDashboard
    },
    ai: { createAiAssistant, createLocalRulesProvider, createOllamaProvider },
    integrations: { forixa: { validateForixaPayload, mapForixaMetricsToKpis } }
  };

  if (typeof globalThis !== 'undefined') {
    globalThis.MGMT_PLATFORM = platform;
  }
  return platform;
}

if (typeof window !== 'undefined') {
  bootstrapPlatform();
}
