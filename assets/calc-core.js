(function(global){
  'use strict';

  function num(v, fallback){
    const n = Number(v);
    return Number.isFinite(n) ? n : (fallback === undefined ? 0 : fallback);
  }

  function markupToMargin(markupPct){
    const m = num(markupPct, NaN) / 100;
    if(!Number.isFinite(m) || 1 + m <= 0) return NaN;
    return (m / (1 + m)) * 100;
  }

  function marginToMarkup(marginPct){
    const g = num(marginPct, NaN) / 100;
    if(!Number.isFinite(g) || g >= 1) return NaN;
    return (g / (1 - g)) * 100;
  }

  function profitability(input){
    const revenue = num(input && input.revenue);
    const cost = num(input && input.cost);
    const opex = num(input && input.opex);
    const interest = num(input && input.interest);
    const taxRate = num(input && input.taxRate) / 100;
    const assets = num(input && input.assets);
    const equity = num(input && input.equity);

    const grossProfit = revenue - cost;
    const ebit = grossProfit - opex;
    const preTax = ebit - interest;
    const tax = preTax > 0 ? preTax * taxRate : 0;
    const netProfit = preTax - tax;

    return {
      grossProfit: grossProfit,
      grossMarginPct: revenue ? (grossProfit / revenue) * 100 : NaN,
      ebit: ebit,
      ebitMarginPct: revenue ? (ebit / revenue) * 100 : NaN,
      tax: tax,
      netProfit: netProfit,
      netMarginPct: revenue ? (netProfit / revenue) * 100 : NaN,
      roaPct: assets ? (netProfit / assets) * 100 : NaN,
      roePct: equity ? (netProfit / equity) * 100 : NaN
    };
  }

  function breakEven(input){
    const fixed = num(input && input.fixed);
    const price = num(input && input.price);
    const varCost = num(input && input.varCost);
    const actualSales = num(input && input.actualSales);
    const contributionMargin = price - varCost;

    if(contributionMargin <= 0){
      return { valid: false, contributionMargin: contributionMargin, units: NaN, revenue: NaN, marginOfSafetyUnits: NaN, marginOfSafetyPct: NaN };
    }
    const units = fixed / contributionMargin;
    const revenue = units * price;
    const marginOfSafetyUnits = actualSales - units;
    const marginOfSafetyPct = actualSales > 0 ? (marginOfSafetyUnits / actualSales) * 100 : NaN;
    return {
      valid: true,
      contributionMargin: contributionMargin,
      units: units,
      revenue: revenue,
      marginOfSafetyUnits: marginOfSafetyUnits,
      marginOfSafetyPct: marginOfSafetyPct
    };
  }

  function roi(input){
    const investment = num(input && input.investment);
    const profit = num(input && input.profit);
    const months = num(input && input.months);
    const totalPct = investment > 0 ? ((profit - investment) / investment) * 100 : NaN;
    const simpleMonthlyPct = Number.isFinite(totalPct) && months > 0 ? totalPct / months : NaN;
    const monthlyProfit = months > 0 ? profit / months : NaN;
    const paybackMonths = monthlyProfit > 0 ? investment / monthlyProfit : NaN;
    return {
      netGain: profit - investment,
      totalPct: totalPct,
      simpleMonthlyPct: simpleMonthlyPct,
      paybackMonths: paybackMonths
    };
  }

  function unitEconomics(input){
    const spend = num(input && input.spend);
    const newCustomers = num(input && input.newCustomers);
    const avgCheck = num(input && input.avgCheck);
    const freq = num(input && input.freq);
    const lifetime = num(input && input.lifetime);
    const grossMarginPct = num(input && input.grossMarginPct, 100);
    const serviceCost = num(input && input.serviceCost);
    const visitors = num(input && input.visitors);

    const cac = newCustomers > 0 ? spend / newCustomers : NaN;
    const ltvRevenue = avgCheck * freq * lifetime;
    const ltv = ltvRevenue * (grossMarginPct / 100) - serviceCost;
    const ratio = Number.isFinite(cac) && cac > 0 ? ltv / cac : NaN;
    const conversionPct = visitors > 0 ? (newCustomers / visitors) * 100 : NaN;
    return { cac: cac, ltvRevenue: ltvRevenue, ltv: ltv, ltvCacRatio: ratio, conversionPct: conversionPct };
  }

  function midpointElasticity(oldPrice, newPrice, oldQty, newQty){
    const p1 = num(oldPrice), p2 = num(newPrice), q1 = num(oldQty), q2 = num(newQty);
    const avgP = (p1 + p2) / 2;
    const avgQ = (q1 + q2) / 2;
    if(avgP === 0 || avgQ === 0) return { priceChangePct: NaN, qtyChangePct: NaN, elasticity: NaN };
    const priceChange = (p2 - p1) / avgP;
    const qtyChange = (q2 - q1) / avgQ;
    return {
      priceChangePct: priceChange * 100,
      qtyChangePct: qtyChange * 100,
      elasticity: priceChange !== 0 ? qtyChange / priceChange : NaN
    };
  }

  function npv(discountRatePct, cashFlows){
    const r = num(discountRatePct) / 100;
    if(!Array.isArray(cashFlows) || cashFlows.length === 0 || r <= -1) return NaN;
    return cashFlows.reduce(function(acc, cf, t){
      return acc + num(cf) / Math.pow(1 + r, t);
    }, 0);
  }

  function oee(input){
    const runTime = num(input && input.runTime);
    const plannedTime = num(input && input.plannedTime);
    const idealCycle = num(input && input.idealCycle);
    const totalUnits = num(input && input.totalUnits);
    const goodUnits = num(input && input.goodUnits);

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
      valid: valid,
      availabilityPct: availability * 100,
      performancePct: performance * 100,
      qualityPct: quality * 100,
      oeePct: value * 100
    };
  }

  function evm(input){
    const pv = num(input && input.pv);
    const ev = num(input && input.ev);
    const ac = num(input && input.ac);
    const bac = num(input && input.bac);
    const cv = ev - ac;
    const sv = ev - pv;
    const cpi = ac > 0 ? ev / ac : NaN;
    const spi = pv > 0 ? ev / pv : NaN;
    const eac = Number.isFinite(cpi) && cpi > 0 ? bac / cpi : NaN;
    return { cv: cv, sv: sv, cpi: cpi, spi: spi, eac: eac, vac: Number.isFinite(eac) ? bac - eac : NaN };
  }

  // Error function approximation (Abramowitz & Stegun 7.1.26)
  function erf(x){
    const sign = x < 0 ? -1 : 1;
    const ax = Math.abs(x);
    const t = 1 / (1 + 0.3275911 * ax);
    const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-ax * ax);
    return sign * y;
  }

  function abTest(input){
    const nA = num(input && input.visitorsA);
    const cA = num(input && input.conversionsA);
    const nB = num(input && input.visitorsB);
    const cB = num(input && input.conversionsB);
    if(nA <= 0 || nB <= 0 || cA < 0 || cB < 0 || cA > nA || cB > nB){
      return { valid: false, crA: NaN, crB: NaN, liftPct: NaN, zScore: NaN, pValue: NaN, significant: false, sampleMismatch: false, lowCounts: true };
    }
    const crA = cA / nA;
    const crB = cB / nB;
    const pooled = (cA + cB) / (nA + nB);
    const se = Math.sqrt(pooled * (1 - pooled) * (1 / nA + 1 / nB));
    const zScore = se > 0 ? (crB - crA) / se : 0;
    const pValue = se > 0 ? Math.max(0, Math.min(1, 1 - erf(Math.abs(zScore) / Math.SQRT2))) : 1;
    const liftPct = crA > 0 ? ((crB - crA) / crA) * 100 : NaN;
    const maxN = Math.max(nA, nB);
    const sampleMismatch = maxN > 0 ? Math.abs(nA - nB) / maxN > 0.10 : false;
    const lowCounts = Math.min(cA, nA - cA, cB, nB - cB) < 5;
    return {
      valid: true,
      crA: crA * 100,
      crB: crB * 100,
      liftPct: liftPct,
      zScore: zScore,
      pValue: pValue,
      significant: pValue < 0.05,
      sampleMismatch: sampleMismatch,
      lowCounts: lowCounts
    };
  }

  function fmeaRpn(severity, occurrence, detection){
    return num(severity) * num(occurrence) * num(detection);
  }

  function pareto(items){
    const sorted = (Array.isArray(items) ? items : []).slice().sort(function(a, b){
      return num(b.count) - num(a.count);
    });
    const total = sorted.reduce(function(sum, x){ return sum + Math.max(0, num(x.count)); }, 0);
    let cumulative = 0;
    return sorted.map(function(x){
      const count = Math.max(0, num(x.count));
      cumulative += count;
      const sharePct = total > 0 ? (count / total) * 100 : 0;
      const cumulativePct = total > 0 ? (cumulative / total) * 100 : 0;
      return Object.assign({}, x, { count: count, sharePct: sharePct, cumulativePct: cumulativePct });
    });
  }

  const api = {
    markupToMargin: markupToMargin,
    marginToMarkup: marginToMarkup,
    profitability: profitability,
    breakEven: breakEven,
    roi: roi,
    unitEconomics: unitEconomics,
    midpointElasticity: midpointElasticity,
    npv: npv,
    oee: oee,
    evm: evm,
    abTest: abTest,
    fmeaRpn: fmeaRpn,
    pareto: pareto
  };

  if(typeof global !== 'undefined'){
    global.MGMT_CALC = api;
  }
  if(typeof module !== 'undefined' && module.exports){
    module.exports = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
