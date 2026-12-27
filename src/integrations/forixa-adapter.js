// Independent versioned API adapter contract for optional Forixa integration.
// Never modifies Forixa code and requires explicit per-organization authorization.

export const FORIXA_SCHEMA_VERSION = '1.0';
export const FORIXA_SCOPES = Object.freeze([
  'read:sales',
  'read:customers',
  'read:orders',
  'read:products',
  'read:inventory',
  'read:returns',
  'read:finance',
  'read:marketing'
]);

function nonNegNum(v) {
  const n = Number(v);
  return Number.isFinite(n) && n >= 0 ? n : null;
}

export function validateForixaPayload(payload) {
  const errors = [];
  if (!payload || typeof payload !== 'object') {
    return { valid: false, errors: ['Payload must be an object'] };
  }
  if (payload.schemaVersion !== FORIXA_SCHEMA_VERSION) {
    errors.push(`Unsupported schemaVersion: ${payload.schemaVersion}`);
  }
  if (!payload.organizationId) errors.push('Missing organizationId');
  if (!payload.period || !/^\d{4}-\d{2}/.test(String(payload.period))) {
    errors.push('Invalid period (expected YYYY-MM)');
  }
  if (payload.revenue !== undefined && nonNegNum(payload.revenue) === null) errors.push('Invalid revenue');
  if (payload.cogs !== undefined && nonNegNum(payload.cogs) === null) errors.push('Invalid cogs');
  if (payload.ordersCount !== undefined && nonNegNum(payload.ordersCount) === null) errors.push('Invalid ordersCount');
  if (payload.returnsCount !== undefined && nonNegNum(payload.returnsCount) === null) errors.push('Invalid returnsCount');
  if (payload.marketingSpend !== undefined && nonNegNum(payload.marketingSpend) === null) errors.push('Invalid marketingSpend');

  return { valid: errors.length === 0, errors };
}

export function mapForixaMetricsToKpis(payload) {
  const check = validateForixaPayload(payload);
  if (!check.valid) {
    throw new Error(`Invalid Forixa payload: ${check.errors.join('; ')}`);
  }
  const revenue = Number(payload.revenue) || 0;
  const cogs = Number(payload.cogs) || 0;
  const orders = Number(payload.ordersCount) || 0;
  const returns = Number(payload.returnsCount) || 0;
  const adSpend = Number(payload.marketingSpend) || 0;
  const grossProfit = revenue - cogs;

  return {
    idempotencyKey: `forixa:${payload.organizationId}:${payload.period}:${payload.externalId || 'summary'}`,
    organizationId: payload.organizationId,
    source: 'forixa',
    period: payload.period,
    metrics: {
      revenue,
      grossProfit,
      grossMarginPct: revenue > 0 ? Math.round((grossProfit / revenue) * 1000) / 10 : null,
      averageOrderValue: orders > 0 ? Math.round((revenue / orders) * 100) / 100 : null,
      returnRatePct: orders > 0 ? Math.round((returns / orders) * 1000) / 10 : null,
      roas: adSpend > 0 ? Math.round((revenue / adSpend) * 100) / 100 : null
    }
  };
}
