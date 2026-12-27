import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

import { PLANS, hasFeature, checkLimit, canAccessTool } from '../src/saas/plans.js';
import { createErrorMonitor } from '../src/saas/error-monitor.js';

const root = path.resolve(import.meta.dirname, '..');

test('SaaS plans enforce features, quotas, and tool access tiers', () => {
  assert.deepEqual(Object.keys(PLANS), ['free', 'professional', 'business', 'enterprise']);
  assert.equal(hasFeature('free', 'cloudSync'), false);
  assert.equal(hasFeature('professional', 'cloudSync'), true);
  assert.equal(hasFeature('business', 'executiveDashboard'), true);
  assert.equal(hasFeature('enterprise', 'sso'), true);

  assert.equal(checkLimit('free', 'maxMembers', 0).allowed, true);
  assert.equal(checkLimit('free', 'maxMembers', 1).allowed, false);
  assert.equal(checkLimit('business', 'maxMembers', 10).remaining, 15);

  assert.equal(canAccessTool('free', { minPlan: 'free' }), true);
  assert.equal(canAccessTool('free', { minPlan: 'enterprise' }), false);
  assert.equal(canAccessTool('enterprise', { minPlan: 'business' }), true);
});

test('error monitor redacts bearer tokens and caps buffer size', () => {
  const monitor = createErrorMonitor({ maxEntries: 2 });
  monitor.record(new Error('Failed with Bearer secret_token_123'), { section: 'kpi' });
  monitor.record(new Error('second'));
  monitor.record(new Error('third'));
  const list = monitor.list();
  assert.equal(list.length, 2);
  assert.equal(list[0].message, 'second');
  assert.equal(list[1].message, 'third');

  const m2 = createErrorMonitor();
  const entry = m2.record(new Error('Auth Bearer abc.def.ghi failed'));
  assert.match(entry.message, /\[REDACTED\]/);
  assert.doesNotMatch(entry.message, /abc\.def\.ghi/);
});

test('CI workflow, robots.txt, sitemap.xml, and /admin shell exist and stay secure', () => {
  const ci = fs.readFileSync(path.join(root, '.github/workflows/ci.yml'), 'utf8');
  assert.match(ci, /npm test/);
  assert.match(ci, /npm run build/);

  const robots = fs.readFileSync(path.join(root, 'robots.txt'), 'utf8');
  assert.match(robots, /Disallow: \/admin\//);
  assert.match(robots, /Disallow: \/api\//);

  const sitemap = fs.readFileSync(path.join(root, 'sitemap.xml'), 'utf8');
  assert.match(sitemap, /<urlset/);

  const admin = fs.readFileSync(path.join(root, 'admin/index.html'), 'utf8');
  assert.match(admin, /noindex, nofollow/);
  assert.match(admin, /platform_super_admin/);
  assert.match(admin, /не отображает фиктивных пользователей/i);
});
