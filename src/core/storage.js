export const CURRENT_SCHEMA_VERSION = 3;
export const WORKSPACE_KEY_V2 = 'management-workspace-v2';
export const WORKSPACE_KEY_V3 = 'management-workspace-v3';

export function safeJsonParse(raw, fallback = null) {
  try {
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function createMemoryStorage() {
  const map = new Map();
  return {
    getItem: key => (map.has(key) ? map.get(key) : null),
    setItem: (key, value) => { map.set(key, String(value)); },
    removeItem: key => { map.delete(key); },
    clear: () => { map.clear(); }
  };
}

export function migrateWorkspaceSnapshot(input) {
  if (!input || typeof input !== 'object') return null;
  let data = structuredClone(input);

  // v1 (no version field) -> v2
  if (!data.version || data.version < 2) {
    data = {
      version: 2,
      savedAt: data.savedAt || new Date().toISOString(),
      locale: data.locale || 'ru',
      currency: data.currency || 'RUB',
      currencySymbol: data.currencySymbol || '₽',
      period: data.period || 'year',
      dateFrom: data.dateFrom || '',
      dateTo: data.dateTo || '',
      section: data.section || 'overview',
      touched: Boolean(data.touched),
      controls: data.controls && typeof data.controls === 'object' ? data.controls : {},
      baseState: data.baseState && typeof data.baseState === 'object' ? data.baseState : {},
      adapters: data.adapters && typeof data.adapters === 'object' ? data.adapters : {}
    };
  }

  // v2 -> v3 (adds multi-tenant organization envelope & workflow links without losing v2 data)
  if (data.version === 2) {
    data = {
      ...data,
      version: 3,
      organizationId: data.organizationId || 'local-default',
      workspaceId: data.workspaceId || 'primary',
      isDemo: !data.touched,
      businessModel: data.businessModel || null,
      workflowLinks: data.workflowLinks || {},
      syncMeta: {
        revision: 1,
        dirty: false,
        lastSyncedAt: null
      }
    };
  }

  return data;
}

export function createStorageService(adapter = null) {
  const store = adapter || (typeof localStorage !== 'undefined' ? localStorage : createMemoryStorage());

  return {
    getRaw(key) {
      try { return store.getItem(key); } catch { return null; }
    },
    setRaw(key, value) {
      try { store.setItem(key, value); return { ok: true }; }
      catch (err) { return { ok: false, error: err?.message || 'Storage unavailable' }; }
    },
    remove(key) {
      try { store.removeItem(key); return true; } catch { return false; }
    },
    getJson(key, fallback = null) {
      const raw = this.getRaw(key);
      return raw === null ? fallback : safeJsonParse(raw, fallback);
    },
    setJson(key, value) {
      return this.setRaw(key, JSON.stringify(value));
    },
    loadWorkspace() {
      const v3 = this.getJson(WORKSPACE_KEY_V3, null);
      if (v3) return migrateWorkspaceSnapshot(v3);
      const v2 = this.getJson(WORKSPACE_KEY_V2, null);
      if (v2) return migrateWorkspaceSnapshot(v2);
      return null;
    },
    saveWorkspace(snapshot) {
      const migrated = migrateWorkspaceSnapshot(snapshot);
      if (!migrated) return { ok: false, error: 'Invalid workspace snapshot' };
      migrated.savedAt = new Date().toISOString();
      return this.setJson(WORKSPACE_KEY_V3, migrated);
    }
  };
}
