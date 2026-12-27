import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const calc = require('../assets/calc-core.js');
const dom = require('../assets/dom-utils.js');

const approx = (actual, expected, eps = 1e-6) => {
  assert.ok(Number.isFinite(actual), `Expected finite number, got ${actual}`);
  assert.ok(Math.abs(actual - expected) <= eps, `Expected ${expected} ± ${eps}, got ${actual}`);
};

test('escapeHtml escapes all special HTML characters', () => {
  assert.equal(
    dom.escapeHtml(`<script>alert("x") & 'y'</script>`),
    '&lt;script&gt;alert(&quot;x&quot;) &amp; &#39;y&#39;&lt;/script&gt;'
  );
  assert.equal(dom.escapeHtml(null), '');
  assert.equal(dom.escapeHtml(undefined), '');
  assert.equal(dom.escapeHtml(42), '42');
});

test('markupToMargin and marginToMarkup are inverses', () => {
  approx(calc.markupToMargin(100), 50);
  approx(calc.marginToMarkup(50), 100);
  approx(calc.markupToMargin(25), 20);
  approx(calc.marginToMarkup(20), 25);
  assert.ok(Number.isNaN(calc.marginToMarkup(100)));
  assert.ok(Number.isNaN(calc.markupToMargin(-100)));
});

test('profitability computes margins, tax, ROA, and ROE accurately', () => {
  const res = calc.profitability({
    revenue: 1000, cost: 600, opex: 150, interest: 50, taxRate: 20, assets: 2000, equity: 1000
  });
  approx(res.grossProfit, 400);
  approx(res.grossMarginPct, 40);
  approx(res.ebit, 250);
  approx(res.ebitMarginPct, 25);
  approx(res.tax, 40);
  approx(res.netProfit, 160);
  approx(res.netMarginPct, 16);
  approx(res.roaPct, 8);
  approx(res.roePct, 16);

  // Zero tax when pre-tax profit is negative
  const loss = calc.profitability({ revenue: 100, cost: 150, opex: 0, interest: 0, taxRate: 20 });
  approx(loss.tax, 0);
  approx(loss.netProfit, -50);
});

test('breakEven validates contribution margin and calculates safety margin', () => {
  const res = calc.breakEven({ fixed: 100000, price: 500, varCost: 300, actualSales: 625 });
  assert.equal(res.valid, true);
  approx(res.units, 500);
  approx(res.revenue, 250000);
  approx(res.marginOfSafetyUnits, 125);
  approx(res.marginOfSafetyPct, 20);

  const bad = calc.breakEven({ fixed: 100000, price: 300, varCost: 300 });
  assert.equal(bad.valid, false);
  assert.ok(Number.isNaN(bad.units));
});

test('roi computes total ROI, simple monthly ROI, and payback', () => {
  const res = calc.roi({ investment: 1000, profit: 1600, months: 12 });
  approx(res.netGain, 600);
  approx(res.totalPct, 60);
  approx(res.simpleMonthlyPct, 5);
  approx(res.paybackMonths, 7.5);
});

test('unitEconomics computes contribution-based LTV and LTV/CAC', () => {
  const res = calc.unitEconomics({
    spend: 50000, newCustomers: 100, avgCheck: 1000, freq: 4, lifetime: 2, grossMarginPct: 50, serviceCost: 500, visitors: 2000
  });
  approx(res.cac, 500);
  approx(res.ltvRevenue, 8000);
  approx(res.ltv, 3500);
  approx(res.ltvCacRatio, 7);
  approx(res.conversionPct, 5);
});

test('midpointElasticity is symmetric regardless of direction', () => {
  const up = calc.midpointElasticity(100, 120, 1000, 800);
  const down = calc.midpointElasticity(120, 100, 800, 1000);
  approx(up.elasticity, down.elasticity);
  approx(up.priceChangePct, -down.priceChangePct);
  approx(up.qtyChangePct, -down.qtyChangePct);
  assert.ok(Math.abs(up.elasticity) > 1);
});

test('npv discounts cash flows correctly', () => {
  const val = calc.npv(10, [-1000, 500, 500, 500]);
  approx(val, 243.4259954921, 1e-4);
  assert.ok(Number.isNaN(calc.npv(10, [])));
});

test('oee validates conflicting inputs and computes product', () => {
  const ok = calc.oee({ runTime: 400, plannedTime: 480, idealCycle: 0.5, totalUnits: 700, goodUnits: 665 });
  assert.equal(ok.valid, true);
  approx(ok.availabilityPct, 83.333333, 1e-4);
  approx(ok.performancePct, 87.5, 1e-4);
  approx(ok.qualityPct, 95, 1e-4);
  approx(ok.oeePct, (400 / 480) * 0.875 * 0.95 * 100, 1e-4);

  const bad = calc.oee({ runTime: 500, plannedTime: 480, idealCycle: 0.5, totalUnits: 700, goodUnits: 665 });
  assert.equal(bad.valid, false);
});

test('evm calculates variances, indices, and forecast EAC', () => {
  const res = calc.evm({ pv: 100, ev: 80, ac: 100, bac: 200 });
  approx(res.cv, -20);
  approx(res.sv, -20);
  approx(res.cpi, 0.8);
  approx(res.spi, 0.8);
  approx(res.eac, 250);
  approx(res.vac, -50);
});

test('abTest detects statistical significance and sample mismatch', () => {
  const sig = calc.abTest({ visitorsA: 2000, conversionsA: 100, visitorsB: 2000, conversionsB: 150 });
  assert.equal(sig.valid, true);
  assert.equal(sig.significant, true);
  assert.equal(sig.sampleMismatch, false);
  assert.equal(sig.lowCounts, false);
  approx(sig.liftPct, 50);

  const srm = calc.abTest({ visitorsA: 1000, conversionsA: 50, visitorsB: 500, conversionsB: 25 });
  assert.equal(srm.sampleMismatch, true);

  const invalid = calc.abTest({ visitorsA: 10, conversionsA: 12, visitorsB: 10, conversionsB: 1 });
  assert.equal(invalid.valid, false);
});

test('pareto sorts descending and computes cumulative share', () => {
  const res = calc.pareto([
    { name: 'B', count: 20 },
    { name: 'A', count: 70 },
    { name: 'C', count: 10 }
  ]);
  assert.deepEqual(res.map(x => x.name), ['A', 'B', 'C']);
  approx(res[0].sharePct, 70);
  approx(res[0].cumulativePct, 70);
  approx(res[1].cumulativePct, 90);
  approx(res[2].cumulativePct, 100);
});

test('fmeaRpn multiplies severity, occurrence, and detection', () => {
  assert.equal(calc.fmeaRpn(8, 5, 4), 160);
});
