export const PLAN_ORDER = Object.freeze(['free', 'professional', 'business', 'enterprise']);

export const PLANS = Object.freeze({
  free: Object.freeze({
    id: 'free',
    name: 'Free',
    maxOrganizations: 1,
    maxMembers: 1,
    maxWorkspaces: 1,
    aiMonthlyRequests: 0,
    features: Object.freeze({
      offline: true,
      exportJson: true,
      cloudSync: false,
      advancedAnalytics: false,
      executiveDashboard: false,
      integrations: false,
      sso: false,
      auditExport: false
    })
  }),
  professional: Object.freeze({
    id: 'professional',
    name: 'Professional',
    maxOrganizations: 2,
    maxMembers: 5,
    maxWorkspaces: 5,
    aiMonthlyRequests: 50,
    features: Object.freeze({
      offline: true,
      exportJson: true,
      cloudSync: true,
      advancedAnalytics: true,
      executiveDashboard: false,
      integrations: false,
      sso: false,
      auditExport: false
    })
  }),
  business: Object.freeze({
    id: 'business',
    name: 'Business',
    maxOrganizations: 5,
    maxMembers: 25,
    maxWorkspaces: 25,
    aiMonthlyRequests: 300,
    features: Object.freeze({
      offline: true,
      exportJson: true,
      cloudSync: true,
      advancedAnalytics: true,
      executiveDashboard: true,
      integrations: true,
      sso: false,
      auditExport: false
    })
  }),
  enterprise: Object.freeze({
    id: 'enterprise',
    name: 'Enterprise',
    maxOrganizations: 50,
    maxMembers: 500,
    maxWorkspaces: 500,
    aiMonthlyRequests: 5000,
    features: Object.freeze({
      offline: true,
      exportJson: true,
      cloudSync: true,
      advancedAnalytics: true,
      executiveDashboard: true,
      integrations: true,
      sso: true,
      auditExport: true
    })
  })
});

export function getPlan(planId) {
  return PLANS[planId] || PLANS.free;
}

export function planRank(planId) {
  const idx = PLAN_ORDER.indexOf(planId);
  return idx >= 0 ? idx : 0;
}

export function hasFeature(planId, feature) {
  const plan = getPlan(planId);
  return Boolean(plan.features && plan.features[feature]);
}

export function checkLimit(planId, limitKey, currentCount) {
  const plan = getPlan(planId);
  const max = plan[limitKey];
  if (typeof max !== 'number') return { allowed: true, max: Infinity, current: currentCount, remaining: Infinity };
  const current = Math.max(0, Number(currentCount) || 0);
  return {
    allowed: current < max,
    max,
    current,
    remaining: Math.max(0, max - current)
  };
}

export function canAccessTool(planId, tool) {
  if (!tool) return false;
  return planRank(planId) >= planRank(tool.minPlan || 'free');
}
