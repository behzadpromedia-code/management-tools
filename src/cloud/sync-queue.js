export function createSyncQueue({ storage = null, key = 'management-sync-queue-v1', maxAttempts = 5 } = {}) {
  let memoryQueue = [];

  function load() {
    if (!storage) return memoryQueue;
    try {
      const raw = storage.getItem(key);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function save(items) {
    if (!storage) {
      memoryQueue = items;
      return;
    }
    try {
      storage.setItem(key, JSON.stringify(items));
    } catch {
      memoryQueue = items;
    }
  }

  function enqueue({ organizationId, workspaceId, payload, expectedVersion = null, idempotencyKey = null }) {
    const items = load();
    const dedupeKey = `${organizationId}:${workspaceId}`;
    const existingIdx = items.findIndex(item => `${item.organizationId}:${item.workspaceId}` === dedupeKey);
    const entry = {
      id: idempotencyKey || `${dedupeKey}:${Date.now()}:${Math.random().toString(36).slice(2, 8)}`,
      organizationId,
      workspaceId,
      payload,
      expectedVersion,
      attempts: 0,
      enqueuedAt: new Date().toISOString()
    };
    if (existingIdx >= 0) {
      // Collapse rapid edits for the same workspace while keeping the oldest expectedVersion
      entry.expectedVersion = items[existingIdx].expectedVersion ?? expectedVersion;
      items[existingIdx] = entry;
    } else {
      items.push(entry);
    }
    save(items);
    return entry;
  }

  async function flush(pushFn) {
    if (typeof pushFn !== 'function') throw new TypeError('pushFn is required');
    const items = load();
    const remaining = [];
    const results = [];

    for (const item of items) {
      try {
        const res = await pushFn(item);
        if (res && res.conflict) {
          results.push({ id: item.id, status: 'conflict', conflict: res });
          remaining.push({ ...item, conflict: res });
        } else {
          results.push({ id: item.id, status: 'synced', version: res?.version ?? null });
        }
      } catch (err) {
        const attempts = (item.attempts || 0) + 1;
        results.push({ id: item.id, status: 'error', attempts, error: err?.message || 'Network error' });
        if (attempts < maxAttempts) {
          remaining.push({ ...item, attempts, lastError: err?.message || 'Network error' });
        } else {
          results[results.length - 1].status = 'dead-letter';
        }
      }
    }

    save(remaining);
    return { synced: results.filter(r => r.status === 'synced').length, pending: remaining.length, results };
  }

  return {
    list: load,
    size: () => load().length,
    clear: () => save([]),
    enqueue,
    flush
  };
}
