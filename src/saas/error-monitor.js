export function createErrorMonitor({ maxEntries = 50, sink = null } = {}) {
  const buffer = [];

  function sanitize(value) {
    return String(value ?? '').replace(/(Bearer\s+)[A-Za-z0-9._-]+/gi, '$1[REDACTED]').slice(0, 500);
  }

  function record(error, context = {}) {
    const entry = {
      at: new Date().toISOString(),
      name: error?.name || 'Error',
      message: sanitize(error?.message || error),
      context: {
        section: context.section || null,
        source: context.source || 'client'
      }
    };
    buffer.push(entry);
    if (buffer.length > maxEntries) buffer.shift();
    if (typeof sink === 'function') {
      try { sink(entry); } catch { /* never crash app on telemetry failure */ }
    }
    return entry;
  }

  return {
    record,
    list: () => buffer.slice(),
    clear: () => { buffer.length = 0; }
  };
}
