import { escapeHtml, escapeAttr, safeUrl, createEl, clearAndAppend } from './core/dom-safe.js';
import { createStorageService, migrateWorkspaceSnapshot, CURRENT_SCHEMA_VERSION } from './core/storage.js';
import { resolveTheme, resolveColorScheme, getChartPalette } from './core/theme.js';
import { SUPPORTED_LOCALES, isRtl, getDirection, normalizeDigits, formatDigits, createTranslator } from './core/i18n.js';
import { createEventBus, createActionDispatcher } from './core/events.js';
import * as calc from './core/calc-engine.js';
import { TOOLS_REGISTRY, getToolById, getToolsByCategory, getRegistrySummary } from './registry/tools-registry.js';

export function bootstrapPlatform(options = {}) {
  const storage = createStorageService(options.storage);
  const events = createEventBus();
  const actions = createActionDispatcher(typeof document !== 'undefined' ? document : null);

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
    }
  };

  if (typeof globalThis !== 'undefined') {
    globalThis.MGMT_PLATFORM = platform;
  }
  return platform;
}

if (typeof window !== 'undefined') {
  bootstrapPlatform();
}
