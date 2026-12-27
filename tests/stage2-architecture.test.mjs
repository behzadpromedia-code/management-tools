import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

import { escapeHtml, safeUrl } from '../src/core/dom-safe.js';
import { createMemoryStorage, createStorageService, migrateWorkspaceSnapshot } from '../src/core/storage.js';
import { resolveTheme, resolveColorScheme, getChartPalette } from '../src/core/theme.js';
import { normalizeDigits, formatDigits, getDirection, createTranslator } from '../src/core/i18n.js';
import { createEventBus, createActionDispatcher } from '../src/core/events.js';
import { TOOLS_REGISTRY, getRegistrySummary, getToolById } from '../src/registry/tools-registry.js';
import { bootstrapPlatform } from '../src/main.js';

const root = path.resolve(import.meta.dirname, '..');

test('TOOLS_REGISTRY contains exactly 90 unique sections (87 tools + 3 system)', () => {
  const ids = TOOLS_REGISTRY.map(t => t.id);
  assert.equal(ids.length, 90);
  assert.equal(new Set(ids).size, 90);
  const summary = getRegistrySummary();
  assert.equal(summary.total, 90);
  assert.equal(summary.toolsOnly, 87);
  assert.ok(getToolById('kpi'));
  assert.ok(getToolById('coso-audit'));
  assert.ok(getToolById('burnout-cbi'));
});

test('all static HTML sections are present in TOOLS_REGISTRY', () => {
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const staticIds = [...html.matchAll(/<section[^>]*id="sec-([^"]+)"/g)].map(m => m[1]);
  assert.ok(staticIds.length >= 38);
  for (const id of staticIds) {
    assert.ok(getToolById(id), `Static section sec-${id} missing from TOOLS_REGISTRY`);
  }
});

test('storage migrates v1 -> v2 -> v3 losslessly and preserves controls', () => {
  const v1 = { locale: 'fa', currency: 'IRR', controls: { p_rev: { value: '1200' } }, touched: true };
  const migrated = migrateWorkspaceSnapshot(v1);
  assert.equal(migrated.version, 3);
  assert.equal(migrated.locale, 'fa');
  assert.equal(migrated.controls.p_rev.value, '1200');
  assert.equal(migrated.organizationId, 'local-default');
  assert.equal(migrated.isDemo, false);

  const storage = createStorageService(createMemoryStorage());
  const saved = storage.saveWorkspace(v1);
  assert.equal(saved.ok, true);
  const loaded = storage.loadWorkspace();
  assert.equal(loaded.version, 3);
  assert.equal(loaded.controls.p_rev.value, '1200');
});

test('i18n handles RTL, Persian/Arabic digit normalization, and formatting', () => {
  assert.equal(getDirection('fa'), 'rtl');
  assert.equal(getDirection('ru'), 'ltr');
  assert.equal(normalizeDigits('۱۲٬۳۴۵٫۶'), '12345.6');
  assert.equal(normalizeDigits('٠١٢٣'), '0123');
  assert.equal(formatDigits('90', 'fa'), '۹۰');
  const t = createTranslator({ ru: { hello: 'Привет, {name}' }, en: { hello: 'Hello, {name}' } });
  assert.equal(t('hello', 'ru', { name: 'Анна' }), 'Привет, Анна');
  assert.equal(t('hello', 'de', { name: 'Anna' }), 'Привет, Anna');
});

test('theme module resolves themes, schemes, and semantic chart palettes', () => {
  assert.equal(resolveTheme('classic', 'visual'), 'classic');
  assert.equal(resolveTheme('invalid', 'classic'), 'classic');
  assert.equal(resolveColorScheme(null, true), 'dark');
  const dark = getChartPalette('visual', 'dark');
  const light = getChartPalette('visual', 'light');
  assert.notEqual(dark.paper, light.paper);
  assert.equal(light.ok, '#059669');
  assert.equal(light.warn, '#D97706');
  assert.equal(light.danger, '#DC2626');
});

test('dom-safe blocks javascript: URLs and escapes HTML', () => {
  assert.equal(safeUrl('javascript:alert(1)'), '#');
  assert.equal(safeUrl('https://example.com/ok'), 'https://example.com/ok');
  assert.equal(safeUrl('./assets/favicon.svg'), './assets/favicon.svg');
  assert.equal(escapeHtml('<img onerror=x>'), '&lt;img onerror=x&gt;');
});

test('event bus and action dispatcher work safely', () => {
  const bus = createEventBus();
  let seen = null;
  const off = bus.on('ping', p => { seen = p; });
  bus.emit('ping', 42);
  assert.equal(seen, 42);
  off();
  bus.emit('ping', 99);
  assert.equal(seen, 42);

  let called = false;
  const dispatcher = createActionDispatcher(null, { save: () => { called = true; } });
  dispatcher.dispatch('save');
  assert.equal(called, true);
});

test('bootstrapPlatform exposes unified MGMT_PLATFORM API', () => {
  const platform = bootstrapPlatform({ storage: createMemoryStorage() });
  assert.equal(platform.schemaVersion, 3);
  assert.equal(platform.registry.summary().total, 90);
  assert.equal(typeof platform.calc.profitability, 'function');
  assert.equal(typeof platform.dom.escapeHtml, 'function');
});
