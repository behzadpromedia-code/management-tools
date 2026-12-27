import { profitability } from '../core/calc-engine.js';
import { buildCorrectiveActions } from './workflow-pipeline.js';

// Aggregates real enterprise data for Executive Dashboard.
// Never invents fake metrics; explicitly surfaces isDemo flag.

export function buildExecutiveDashboard(model, financials = null) {
  if (!model || typeof model !== 'object') {
    throw new Error('Business model is required');
  }
  const kpis = Array.isArray(model.kpis) ? model.kpis : [];
  const budgets = Array.isArray(model.budgets) ? model.budgets : [];
  const projects = Array.isArray(model.projects) ? model.projects : [];
  const risks = Array.isArray(model.risks) ? model.risks : [];
  const goals = Array.isArray(model.goals) ? model.goals : [];
  const processes = Array.isArray(model.processes) ? model.processes : [];

  const kpiPcts = kpis.filter(k => Number(k.plan) > 0).map(k => (Number(k.fact) / Number(k.plan)) * 100);
  const kpiAvgPct = kpiPcts.length ? Math.round(kpiPcts.reduce((a, b) => a + b, 0) / kpiPcts.length) : null;

  const budgetPlan = budgets.reduce((s, b) => s + (Number(b.plan) || 0), 0);
  const budgetFact = budgets.reduce((s, b) => s + (Number(b.fact) || 0), 0);
  const budgetVariance = budgetFact - budgetPlan;

  const projectSummary = {
    total: projects.length,
    onTrack: projects.filter(p => p.status === 'on_track').length,
    atRisk: projects.filter(p => p.status === 'at_risk').length,
    delayed: projects.filter(p => p.status === 'delayed').length
  };

  const highRisks = risks.filter(r => (Number(r.probability) || 0) * (Number(r.impact) || 0) >= 12);
  const weakProcesses = processes.filter(p => Number(p.oeePct) > 0 && Number(p.oeePct) < 65);
  const financeMetrics = financials ? profitability(financials) : null;
  const actions = buildCorrectiveActions({ kpis, risks, budgets });

  return {
    organizationId: model.organizationId,
    isDemo: Boolean(model.isDemo),
    generatedAt: new Date().toISOString(),
    goalsCount: goals.length,
    kpi: {
      total: kpis.length,
      avgPct: kpiAvgPct,
      onTrack: kpiPcts.filter(p => p >= 100).length,
      atRisk: kpiPcts.filter(p => p < 80).length
    },
    financials: financeMetrics,
    budget: {
      plan: budgetPlan,
      fact: budgetFact,
      variance: budgetVariance,
      variancePct: budgetPlan > 0 ? Math.round((budgetVariance / budgetPlan) * 1000) / 10 : null
    },
    projects: projectSummary,
    highRisksCount: highRisks.length,
    weakProcessesCount: weakProcesses.length,
    requiredActions: actions
  };
}
