import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

import { PLATFORM_ROLES, ORG_ROLES, can, assertCan, filterByTenantAccess } from '../src/cloud/rbac.js';
import { createSyncQueue } from '../src/cloud/sync-queue.js';
import { createAuthService } from '../src/cloud/auth-service.js';
import { createMemoryStorage } from '../src/core/storage.js';

const root = path.resolve(import.meta.dirname, '..');

test('RBAC separates all 7 platform and organizational roles cleanly', () => {
  assert.equal(PLATFORM_ROLES.length, 2);
  assert.equal(ORG_ROLES.length, 5);

  const superAdmin = { platformRoles: ['platform_super_admin'], memberships: {} };
  const pAdmin = { platformRoles: ['platform_admin'], memberships: {} };
  const orgOwnerA = { platformRoles: [], memberships: { orgA: 'org_owner' } };
  const viewerA = { platformRoles: [], memberships: { orgA: 'viewer' } };

  assert.equal(can(superAdmin, 'platform:manage_plans'), true);
  assert.equal(can(pAdmin, 'platform:manage_plans'), false);
  assert.equal(can(pAdmin, 'platform:view_audit'), true);
  // Platform admin cannot implicitly read tenant workspace without membership in client RBAC
  assert.equal(can(pAdmin, 'workspace:read', { organizationId: 'orgA' }), false);

  assert.equal(can(orgOwnerA, 'org:billing', { organizationId: 'orgA' }), true);
  assert.equal(can(orgOwnerA, 'platform:manage_orgs'), false);
  assert.equal(can(viewerA, 'workspace:read', { organizationId: 'orgA' }), true);
  assert.equal(can(viewerA, 'workspace:update', { organizationId: 'orgA' }), false);
});

test('strict tenant isolation blocks access between two independent organizations', () => {
  const userA = { platformRoles: [], memberships: { orgA: 'org_owner' } };
  const userB = { platformRoles: [], memberships: { orgB: 'manager' } };

  const records = [
    { id: 'ws-1', organizationId: 'orgA', title: 'Alpha Plan' },
    { id: 'ws-2', organizationId: 'orgB', title: 'Beta Plan' }
  ];

  assert.deepEqual(filterByTenantAccess(userA, records).map(r => r.id), ['ws-1']);
  assert.deepEqual(filterByTenantAccess(userB, records).map(r => r.id), ['ws-2']);
  assert.throws(() => assertCan(userA, 'workspace:read', { organizationId: 'orgB' }), { code: 'FORBIDDEN' });
  assert.throws(() => assertCan(userB, 'org:delete', { organizationId: 'orgB' }), { code: 'FORBIDDEN' });
});

test('sync queue deduplicates edits, retries failures, and surfaces conflicts', async () => {
  const queue = createSyncQueue({ storage: createMemoryStorage(), maxAttempts: 2 });
  queue.enqueue({ organizationId: 'orgA', workspaceId: 'w1', payload: { rev: 1 }, expectedVersion: 1 });
  queue.enqueue({ organizationId: 'orgA', workspaceId: 'w1', payload: { rev: 2 }, expectedVersion: 2 });
  assert.equal(queue.size(), 1);
  assert.equal(queue.list()[0].expectedVersion, 1);
  assert.equal(queue.list()[0].payload.rev, 2);

  // Conflict keeps item in queue
  const conflictRes = await queue.flush(async () => ({ conflict: true, serverVersion: 5 }));
  assert.equal(conflictRes.synced, 0);
  assert.equal(conflictRes.results[0].status, 'conflict');
  assert.equal(queue.size(), 1);

  // Transient error retries then succeeds
  const resErr = await queue.flush(async () => { throw new Error('offline'); });
  assert.equal(resErr.results[0].status, 'error');
  assert.equal(queue.size(), 1);

  const resOk = await queue.flush(async () => ({ ok: true, version: 6 }));
  assert.equal(resOk.synced, 1);
  assert.equal(queue.size(), 0);
});

test('auth adapter honestly reports not-configured when live Supabase credentials are absent', async () => {
  const auth = createAuthService({});
  assert.equal(auth.isConfigured(), false);
  const res = await auth.signInWithMagicLink('user@example.com');
  assert.equal(res.ok, false);
  assert.equal(res.reason, 'supabase-not-configured');
});

test('003_multitenancy_rbac.sql enforces RLS, locked search_path, token hashing, and zero secrets', () => {
  const sql = fs.readFileSync(path.join(root, 'database/003_multitenancy_rbac.sql'), 'utf8');
  for (const tbl of [
    'platform_roles', 'organizations', 'organization_members',
    'organization_invitations', 'plans', 'subscriptions',
    'usage_events', 'ai_audit_log', 'integration_connections'
  ]) {
    assert.match(sql, new RegExp(`alter table public\\.${tbl} enable row level security`, 'i'));
  }
  assert.match(sql, /token_hash text not null unique/);
  assert.match(sql, /set search_path = public/);
  assert.doesNotMatch(sql, /eyJhbGciOi|service_role_secret/);
});
