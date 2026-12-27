export const PLATFORM_ROLES = Object.freeze(['platform_super_admin', 'platform_admin']);
export const ORG_ROLES = Object.freeze(['org_owner', 'org_admin', 'manager', 'employee', 'viewer']);

const PLATFORM_PERMISSIONS = Object.freeze({
  platform_super_admin: new Set([
    'platform:manage_admins',
    'platform:manage_plans',
    'platform:manage_orgs',
    'platform:manage_subscriptions',
    'platform:view_audit',
    'platform:view_usage',
    'platform:moderate_abuse'
  ]),
  platform_admin: new Set([
    'platform:manage_orgs',
    'platform:view_audit',
    'platform:view_usage',
    'platform:moderate_abuse'
  ])
});

const ORG_PERMISSIONS = Object.freeze({
  org_owner: new Set([
    'org:delete', 'org:billing', 'org:update', 'org:invite', 'org:manage_members',
    'org:integrations', 'org:view_audit', 'workspace:create', 'workspace:read',
    'workspace:update', 'workspace:delete', 'ai:use', 'ai:configure'
  ]),
  org_admin: new Set([
    'org:update', 'org:invite', 'org:manage_members', 'org:integrations',
    'org:view_audit', 'workspace:create', 'workspace:read', 'workspace:update',
    'workspace:delete', 'ai:use', 'ai:configure'
  ]),
  manager: new Set([
    'workspace:create', 'workspace:read', 'workspace:update', 'org:view_audit', 'ai:use'
  ]),
  employee: new Set([
    'workspace:read', 'workspace:update', 'ai:use'
  ]),
  viewer: new Set([
    'workspace:read'
  ])
});

export function can(actor, permission, context = {}) {
  if (!actor || !permission) return false;

  // Platform-level permissions require explicit platform role
  if (permission.startsWith('platform:')) {
    const pRoles = Array.isArray(actor.platformRoles) ? actor.platformRoles : [];
    return pRoles.some(r => PLATFORM_PERMISSIONS[r]?.has(permission));
  }

  // Organization-level permissions strictly enforce tenant isolation
  const targetOrgId = context.organizationId;
  if (!targetOrgId) return false;
  const memberships = actor.memberships || {};
  const orgRole = memberships[targetOrgId];
  if (!orgRole) return false;
  return Boolean(ORG_PERMISSIONS[orgRole]?.has(permission));
}

export function assertCan(actor, permission, context = {}) {
  if (!can(actor, permission, context)) {
    const err = new Error(`Forbidden: missing permission "${permission}"`);
    err.code = 'FORBIDDEN';
    throw err;
  }
}

export function filterByTenantAccess(actor, items, permission = 'workspace:read') {
  if (!Array.isArray(items)) return [];
  return items.filter(item => can(actor, permission, { organizationId: item?.organizationId }));
}
