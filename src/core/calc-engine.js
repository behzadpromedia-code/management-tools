function num(v, fallback = 0) {
  const n = Number(v);
  return Number.isFinite(n) ? n : fallback;
}

export function markupToMargin(markupPct) {
  const m = num(markupPct, NaN) / 100;
  if (!Number.isFinite(m) || 1 + m <= 0) return NaN;
  return (m / (1 + m)) * 100;
}

export function marginToMarkup(marginPct) {
  const g = num(marginPct, NaN) / 100;
  if (!Number.isFinite(g) || g >= 1) return NaN;
  return (g / (1 - g)) * 100;
}

export function profitability(input = {}) {
  const revenue = num(input.revenue);
  const cost = num(input.cost);
  const opex = num(input.opex);
  const interest = num(input.interest);
  const taxRate = num(input.taxRate) / 100;
  const assets = num(input.assets);
  const equity = num(input.equity);

  const grossProfit = revenue - cost;
  const ebit = grossProfit - opex;
  const preTax = ebit - interest;
  const tax = preTax > 0 ? preTax * taxRate : 0;
  const netProfit = preTax - tax;

  return {
    grossProfit,
    grossMarginPct: revenue ? (grossProfit / revenue) * 100 : NaN,
    ebit,
    ebitMarginPct: revenue ? (ebit / revenue) * 100 : NaN,
    tax,
    netProfit,
    netMarginPct: revenue ? (netProfit / revenue) * 100 : NaN,
    roaPct: assets ? (netProfit / assets) * 100 : NaN,
    roePct: equity ? (netProfit / equity) * 100 : NaN
  };
}

export function breakEven(input = {}) {
  const fixed = num(input.fixed);
  const price = num(input.price);
  const varCost = num(input.varCost);
  const actualSales = num(input.actualSales);
  const contributionMargin = price - varCost;

  if (contributionMargin <= 0) {
    return { valid: false, contributionMargin, units: NaN, revenue: NaN, marginOfSafetyUnits: NaN, marginOfSafetyPct: NaN };
  }
  const units = fixed / contributionMargin;
  const revenue = units * price;
  const marginOfSafetyUnits = actualSales - units;
  const marginOfSafetyPct = actualSales > 0 ? (marginOfSafetyUnits / actualSales) * 100 : NaN;
  return { valid: true, contributionMargin, units, revenue, marginOfSafetyUnits, marginOfSafetyPct };
}

export function roi(input = {}) {
  const investment = num(input.investment);
  const profit = num(input.profit);
  const months = num(input.months);
  const totalPct = investment > 0 ? ((profit - investment) / investment) * 100 : NaN;
  const simpleMonthlyPct = Number.isFinite(totalPct) && months > 0 ? totalPct / months : NaN;
  const monthlyProfit = months > 0 ? profit / months : NaN;
  const paybackMonths = monthlyProfit > 0 ? investment / monthlyProfit : NaN;
  return { netGain: profit - investment, totalPct, simpleMonthlyPct, paybackMonths };
}

export function unitEconomics(input = {}) {
  const spend = num(input.spend);
  const newCustomers = num(input.newCustomers);
  const avgCheck = num(input.avgCheck);
  const freq = num(input.freq);
  const lifetime = num(input.lifetime);
  const grossMarginPct = num(input.grossMarginPct, 100);
  const serviceCost = num(input.serviceCost);
  const visitors = num(input.visitors);

  const cac = newCustomers > 0 ? spend / newCustomers : NaN;
  const ltvRevenue = avgCheck * freq * lifetime;
  const ltv = ltvRevenue * (grossMarginPct / 100) - serviceCost;
  const ltvCacRatio = Number.isFinite(cac) && cac > 0 ? ltv / cac : NaN;
  const conversionPct = visitors > 0 ? (newCustomers / visitors) * 100 : NaN;
  return { cac, ltvRevenue, ltv, ltvCacRatio, conversionPct };
}

export function midpointElasticity(oldPrice, newPrice, oldQty, newQty) {
  const p1 = num(oldPrice), p2 = num(newPrice), q1 = num(oldQty), q2 = num(newQty);
  const avgP = (p1 + p2) / 2;
  const avgQ = (q1 + q2) / 2;
  if (avgP === 0 || avgQ === 0) return { priceChangePct: NaN, qtyChangePct: NaN, elasticity: NaN };
  const priceChange = (p2 - p1) / avgP;
  const qtyChange = (q2 - q1) / avgQ;
  return {
    priceChangePct: priceChange * 100,
    qtyChangePct: qtyChange * 100,
    elasticity: priceChange !== 0 ? qtyChange / priceChange : NaN
  };
}

export function npv(discountRatePct, cashFlows) {
  const r = num(discountRatePct) / 100;
  if (!Array.isArray(cashFlows) || cashFlows.length === 0 || r <= -1) return NaN;
  return cashFlows.reduce((acc, cf, t) => acc + num(cf) / Math.pow(1 + r, t), 0);
}

export function oee(input = {}) {
  const runTime = num(input.runTime);
  const plannedTime = num(input.plannedTime);
  const idealCycle = num(input.idealCycle);
  const totalUnits = num(input.totalUnits);
  const goodUnits = num(input.goodUnits);

  const availability = plannedTime > 0 ? runTime / plannedTime : NaN;
  const performance = runTime > 0 ? (idealCycle * totalUnits) / runTime : NaN;
  const quality = totalUnits > 0 ? goodUnits / totalUnits : NaN;
  const valid = plannedTime > 0 && runTime >= 0 && runTime <= plannedTime &&
    totalUnits >= 0 && goodUnits >= 0 && goodUnits <= totalUnits &&
    idealCycle >= 0 && performance <= 1.000001;
  const value = Number.isFinite(availability) && Number.isFinite(performance) && Number.isFinite(quality)
    ? availability * performance * quality
    : NaN;
  return {
    valid,
    availabilityPct: availability * 100,
    performancePct: performance * 100,
    qualityPct: quality * 100,
    oeePct: value * 100
  };
}

export function evm(input = {}) {
  const pv = num(input.pv);
  const ev = num(input.ev);
  const ac = num(input.ac);
  const bac = num(input.bac);
  const cv = ev - ac;
  const sv = ev - pv;
  const cpi = ac > 0 ? ev / ac : NaN;
  const spi = pv > 0 ? ev / pv : NaN;
  const eac = Number.isFinite(cpi) && cpi > 0 ? bac / cpi : NaN;
  return { cv, sv, cpi, spi, eac, vac: Number.isFinite(eac) ? bac - eac : NaN };
}

export function pareto(items) {
  const sorted = (Array.isArray(items) ? items : []).slice().sort((a, b) => num(b.count) - num(a.count));
  const total = sorted.reduce((sum, x) => sum + Math.max(0, num(x.count)), 0);
  let cumulative = 0;
  return sorted.map(x => {
    const count = Math.max(0, num(x.count));
    cumulative += count;
    return {
      ...x,
      count,
      sharePct: total > 0 ? (count / total) * 100 : 0,
      cumulativePct: total > 0 ? (cumulative / total) * 100 : 0
    };
  });
}

export function fmeaRpn(severity, occurrence, detection) {
  return num(severity) * num(occurrence) * num(detection);
}
