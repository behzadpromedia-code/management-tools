// Seamless management workflow pipeline:
// PESTEL -> SWOT -> TOWS -> Strategy -> BSC -> OKR -> KPI -> Projects -> RACI -> Budget -> Control -> Corrective Actions

export const WORKFLOW_CHAIN = Object.freeze([
  'pest',
  'swot',
  'tows',
  'strategy',
  'bsc',
  'okr',
  'kpi',
  'project-planning',
  'raci',
  'budget',
  'control',
  'decision-center'
]);

function splitLines(text) {
  return String(text || '')
    .split(/\r?\n/)
    .map(s => s.trim())
    .filter(Boolean);
}

export function pestToSwotDraft(pest = {}) {
  return {
    opportunities: [
      ...splitLines(pest.political).filter(l => l.startsWith('+')),
      ...splitLines(pest.economic).filter(l => l.startsWith('+')),
      ...splitLines(pest.social),
      ...splitLines(pest.technological)
    ],
    threats: [
      ...splitLines(pest.political).filter(l => !l.startsWith('+')),
      ...splitLines(pest.economic).filter(l => !l.startsWith('+')),
      ...splitLines(pest.environmental),
      ...splitLines(pest.legal)
    ]
  };
}

export function swotToTowsDraft(swot = {}) {
  const s = Array.isArray(swot.strengths) ? swot.strengths : splitLines(swot.strengths);
  const w = Array.isArray(swot.weaknesses) ? swot.weaknesses : splitLines(swot.weaknesses);
  const o = Array.isArray(swot.opportunities) ? swot.opportunities : splitLines(swot.opportunities);
  const t = Array.isArray(swot.threats) ? swot.threats : splitLines(swot.threats);

  return {
    so: s.length && o.length ? [`Использовать «${s[0]}» для «${o[0]}»`] : [],
    wo: w.length && o.length ? [`Преодолеть «${w[0]}» через «${o[0]}»`] : [],
    st: s.length && t.length ? [`Защититься от «${t[0]}» с помощью «${s[0]}»`] : [],
    wt: w.length && t.length ? [`Снизить риск «${w[0]}» при «${t[0]}»`] : []
  };
}

export function bscToOkrAndKpiDraft(bscRows = []) {
  const okrs = [];
  const kpis = [];
  for (const row of bscRows) {
    const goal = String(row.goal || '').trim();
    const metric = String(row.metric || '').trim();
    const plan = Number(row.plan) || 0;
    const fact = Number(row.fact) || 0;
    if (goal) {
      okrs.push({
        objective: goal,
        perspective: row.perspective || row.perspectiveKey || 'general',
        progress: plan > 0 ? Math.min(100, Math.max(0, Math.round((fact / plan) * 100))) : 0
      });
    }
    if (metric) {
      kpis.push({
        name: metric,
        plan,
        fact,
        perspective: row.perspective || row.perspectiveKey || 'general'
      });
    }
  }
  return { okrs, kpis };
}

export function buildCorrectiveActions({ kpis = [], risks = [], budgets = [] } = {}) {
  const actions = [];
  for (const k of kpis) {
    const plan = Number(k.plan) || 0;
    const fact = Number(k.fact) || 0;
    if (plan > 0 && fact / plan < 0.8) {
      actions.push({
        source: 'kpi',
        severity: fact / plan < 0.6 ? 'high' : 'medium',
        title: `Отклонение по KPI «${k.name}»`,
        metricPct: Math.round((fact / plan) * 100),
        recommendedAction: 'Назначить разбор причин отклонения и корректирующую инициативу.'
      });
    }
  }
  for (const b of budgets) {
    const plan = Number(b.plan) || 0;
    const fact = Number(b.fact) || 0;
    if (plan > 0 && fact > plan * 1.1) {
      actions.push({
        source: 'budget',
        severity: fact > plan * 1.25 ? 'high' : 'medium',
        title: `Перерасход бюджета «${b.name}»`,
        metricPct: Math.round(((fact - plan) / plan) * 100),
        recommendedAction: 'Проверить лимит статьи и пересмотреть план расходов.'
      });
    }
  }
  for (const r of risks) {
    const score = (Number(r.probability) || 0) * (Number(r.impact) || 0);
    if (score >= 12) {
      actions.push({
        source: 'risk',
        severity: score >= 16 ? 'high' : 'medium',
        title: `Высокий риск «${r.title || r.name}»`,
        riskScore: score,
        recommendedAction: 'Утвердить владельца и план снижения риска.'
      });
    }
  }
  return actions;
}
