export const ENTITY_TYPES = Object.freeze([
  'departments',
  'employees',
  'goals',
  'kpis',
  'okrs',
  'projects',
  'tasks',
  'budgets',
  'risks',
  'processes',
  'decisions'
]);

export function createBusinessModel({ organizationId = 'local-default', name = '', isDemo = true } = {}) {
  return {
    schemaVersion: 1,
    organizationId,
    name,
    isDemo: Boolean(isDemo),
    updatedAt: new Date().toISOString(),
    departments: [],
    employees: [],
    goals: [],
    kpis: [],
    okrs: [],
    projects: [],
    tasks: [],
    budgets: [],
    risks: [],
    processes: [],
    decisions: []
  };
}

export function addEntity(model, entityType, record) {
  if (!ENTITY_TYPES.includes(entityType)) {
    throw new Error(`Unsupported entity type: ${entityType}`);
  }
  if (!record || typeof record !== 'object') {
    throw new Error('Entity record must be an object');
  }
  const id = record.id || `${entityType.slice(0, 3)}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
  const next = { ...record, id, organizationId: model.organizationId };
  const list = model[entityType] || [];
  return {
    ...model,
    updatedAt: new Date().toISOString(),
    [entityType]: [...list, next]
  };
}

export function linkEntities(model, sourceType, sourceId, field, targetId) {
  if (!ENTITY_TYPES.includes(sourceType)) {
    throw new Error(`Unsupported entity type: ${sourceType}`);
  }
  const list = (model[sourceType] || []).map(item =>
    item.id === sourceId ? { ...item, [field]: targetId } : item
  );
  return {
    ...model,
    updatedAt: new Date().toISOString(),
    [sourceType]: list
  };
}

export function validateBusinessModel(model) {
  const issues = [];
  if (!model || !model.organizationId) {
    return { valid: false, issues: ['Missing organizationId'] };
  }
  const ids = new Set();
  for (const type of ENTITY_TYPES) {
    for (const item of (model[type] || [])) {
      if (item.organizationId && item.organizationId !== model.organizationId) {
        issues.push(`Cross-tenant leak detected in ${type}:${item.id}`);
      }
      if (!item.id) issues.push(`Missing id in ${type}`);
      else if (ids.has(`${type}:${item.id}`)) issues.push(`Duplicate id ${type}:${item.id}`);
      ids.add(`${type}:${item.id}`);
    }
  }
  return { valid: issues.length === 0, issues };
}
