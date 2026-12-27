// Centralized Registry of all 90 sections & tools in instrumenty-menedzhmenta.
// Categories align with the navigation groups; minPlan gates commercial SaaS features.

function entry(id, category, kind = 'tool', minPlan = 'free', extra = {}) {
  return Object.freeze({ id, category, kind, minPlan, ...extra });
}

export const TOOLS_REGISTRY = Object.freeze([
  // System & overview (3)
  entry('overview', 'system', 'dashboard', 'free'),
  entry('profile', 'system', 'workspace', 'free'),
  entry('glossary', 'reference', 'reference', 'free'),

  // Finance (14)
  entry('profitability', 'finance', 'calculator', 'free', { feeds: ['executive-dashboard'] }),
  entry('pricing', 'finance', 'calculator', 'free'),
  entry('converter', 'finance', 'calculator', 'free'),
  entry('cascade', 'finance', 'calculator', 'free'),
  entry('cashflow', 'finance', 'calculator', 'free', { feeds: ['executive-dashboard'] }),
  entry('budget', 'finance', 'planner', 'free', { feeds: ['executive-dashboard', 'decision-center'] }),
  entry('breakeven', 'finance', 'calculator', 'free'),
  entry('roi', 'finance', 'calculator', 'free'),
  entry('finhealth', 'finance', 'calculator', 'free'),
  entry('working-capital', 'finance', 'calculator', 'free'),
  entry('cash-reserve', 'finance', 'calculator', 'professional'),
  entry('advanced-investment', 'finance', 'calculator', 'professional'),
  entry('npv', 'finance', 'calculator', 'free'),
  entry('debt', 'finance', 'calculator', 'professional'),

  // Marketing & sales (8)
  entry('unit-econ', 'marketing', 'calculator', 'free'),
  entry('ad-performance', 'marketing', 'calculator', 'free'),
  entry('ab-test', 'marketing', 'calculator', 'free'),
  entry('retention', 'marketing', 'calculator', 'free'),
  entry('cohort', 'marketing', 'analytics', 'professional'),
  entry('rfm', 'marketing', 'analytics', 'professional'),
  entry('customer-experience', 'marketing', 'analytics', 'free'),
  entry('elasticity', 'marketing', 'calculator', 'professional'),

  // Strategy (6)
  entry('swot', 'strategy', 'framework', 'free', { upstream: ['pest'], feeds: ['bsc', 'okr'] }),
  entry('pest', 'strategy', 'framework', 'free', { feeds: ['swot'] }),
  entry('smart', 'strategy', 'framework', 'free', { feeds: ['okr', 'kpi'] }),
  entry('bsc', 'strategy', 'framework', 'professional', { upstream: ['swot'], feeds: ['okr', 'kpi', 'executive-dashboard'] }),
  entry('competitive-strategy', 'strategy', 'framework', 'professional'),
  entry('business-model', 'strategy', 'framework', 'free'),

  // People / HR (7)
  entry('hr', 'hr', 'calculator', 'free'),
  entry('hr-analytics', 'hr', 'analytics', 'professional'),
  entry('kpi', 'hr', 'tracker', 'free', { upstream: ['bsc', 'okr'], feeds: ['executive-dashboard'] }),
  entry('okr', 'hr', 'tracker', 'free', { upstream: ['bsc', 'smart'], feeds: ['kpi', 'executive-dashboard'] }),
  entry('hiring', 'hr', 'calculator', 'free'),
  entry('bonus', 'hr', 'calculator', 'free'),
  entry('checklist', 'hr', 'planner', 'free'),

  // Control & operations (12)
  entry('sales', 'control', 'calculator', 'free'),
  entry('evm', 'control', 'calculator', 'professional', { feeds: ['executive-dashboard'] }),
  entry('inventory', 'control', 'calculator', 'professional'),
  entry('risk', 'control', 'register', 'free', { feeds: ['executive-dashboard', 'decision-center'] }),
  entry('project-planning', 'control', 'planner', 'business', { feeds: ['raci', 'executive-dashboard'] }),
  entry('process-efficiency', 'control', 'calculator', 'free', { feeds: ['executive-dashboard'] }),
  entry('quality-management', 'control', 'analytics', 'business'),
  entry('decision-center', 'control', 'hub', 'business', { upstream: ['risk', 'budget', 'kpi'] }),
  entry('raci', 'control', 'matrix', 'free', { upstream: ['project-planning'] }),
  entry('kanban', 'control', 'board', 'free'),
  entry('timelog', 'control', 'tracker', 'free'),
  entry('pomodoro', 'control', 'utility', 'free'),

  // Second-wave advanced analytics (15)
  entry('abc-xyz', 'advanced-analytics', 'analytics', 'business'),
  entry('benchmarking', 'advanced-analytics', 'analytics', 'professional'),
  entry('change-management', 'advanced-analytics', 'framework', 'business'),
  entry('channel-attribution', 'advanced-analytics', 'analytics', 'professional'),
  entry('competency-matrix', 'advanced-analytics', 'matrix', 'business'),
  entry('coso-audit', 'advanced-analytics', 'audit', 'enterprise'),
  entry('esg-dashboard', 'advanced-analytics', 'dashboard', 'enterprise'),
  entry('full-funnel', 'advanced-analytics', 'analytics', 'professional'),
  entry('product-prioritization', 'advanced-analytics', 'matrix', 'professional'),
  entry('reorder-point', 'advanced-analytics', 'calculator', 'professional'),
  entry('resource-planning', 'advanced-analytics', 'planner', 'business'),
  entry('saas-metrics', 'advanced-analytics', 'calculator', 'professional'),
  entry('sales-forecast', 'advanced-analytics', 'analytics', 'professional'),
  entry('stakeholder-map', 'advanced-analytics', 'matrix', 'business'),
  entry('supplier-tco', 'advanced-analytics', 'calculator', 'business'),

  // Strategic templates (15)
  entry('content-plan', 'strategic-templates', 'template', 'free'),
  entry('crisis-action-plan', 'strategic-templates', 'template', 'business'),
  entry('customer-journey-map', 'strategic-templates', 'template', 'professional'),
  entry('customer-persona', 'strategic-templates', 'template', 'free'),
  entry('decision-log', 'strategic-templates', 'template', 'free'),
  entry('employee-development-plan', 'strategic-templates', 'template', 'professional'),
  entry('initiative-brief', 'strategic-templates', 'template', 'free'),
  entry('marketing-campaign-plan', 'strategic-templates', 'template', 'free'),
  entry('meeting-minutes', 'strategic-templates', 'template', 'free'),
  entry('one-to-one-plan', 'strategic-templates', 'template', 'free'),
  entry('product-launch-plan', 'strategic-templates', 'template', 'professional'),
  entry('project-raid-plan', 'strategic-templates', 'template', 'business'),
  entry('retrospective', 'strategic-templates', 'template', 'free'),
  entry('role-scorecard', 'strategic-templates', 'template', 'professional'),
  entry('sop-template', 'strategic-templates', 'template', 'business'),

  // Team & leadership assessments (10)
  entry('big-five', 'team-tests', 'assessment', 'free'),
  entry('burnout-cbi', 'team-tests', 'assessment', 'free'),
  entry('change-readiness', 'team-tests', 'assessment', 'professional'),
  entry('culture-audit', 'team-tests', 'assessment', 'business'),
  entry('delegation-maturity', 'team-tests', 'assessment', 'free'),
  entry('leader-feedback', 'team-tests', 'assessment', 'professional'),
  entry('management-maturity', 'team-tests', 'assessment', 'professional'),
  entry('meeting-effectiveness', 'team-tests', 'assessment', 'free'),
  entry('task-feedback', 'team-tests', 'assessment', 'free'),
  entry('team-safety', 'team-tests', 'assessment', 'professional')
]);

export function getToolById(id) {
  return TOOLS_REGISTRY.find(t => t.id === id) || null;
}

export function getToolsByCategory(category) {
  return TOOLS_REGISTRY.filter(t => t.category === category);
}

export function getRegistrySummary() {
  const byCategory = {};
  const byKind = {};
  for (const item of TOOLS_REGISTRY) {
    byCategory[item.category] = (byCategory[item.category] || 0) + 1;
    byKind[item.kind] = (byKind[item.kind] || 0) + 1;
  }
  return {
    total: TOOLS_REGISTRY.length,
    toolsOnly: TOOLS_REGISTRY.filter(t => !['overview', 'profile', 'glossary'].includes(t.id)).length,
    byCategory,
    byKind
  };
}
