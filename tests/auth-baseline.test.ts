import { describe, expect, it } from '../apps/web/node_modules/vitest/dist/index.js';

import { generateSessionToken, getRoleScopes, validateSessionToken } from '../packages/auth/src/index.js';
import { authorizeRouteAccess, validateAuthHeader } from '../packages/middleware/src/index.js';
import { getGatewayExposedModules } from '../services/api-gateway/src/index.js';
import { storeAuditEvent } from '../services/audit-service/src/index.js';

describe('Section H authentication and authorization baseline', () => {
  it('issues and validates scaffolded session tokens with claims and scopes', () => {
    const token = generateSessionToken({
      userId: 'admin-demo',
      role: 'admin',
      email: 'admin@legal-platform.local',
      tenantId: 'demo-tenant',
      scopes: getRoleScopes('admin'),
      expiresInMinutes: 15
    });

    const result = validateSessionToken(token);

    expect(result.authenticated).toBe(true);
    expect(result.claims?.role).toBe('admin');
    expect(result.claims?.tenantId).toBe('demo-tenant');
    expect(result.claims?.scopes).toContain('admin.read');
  });

  it('rejects expired scaffolded session tokens', () => {
    const token = generateSessionToken({
      userId: 'user-expired',
      role: 'user',
      email: 'user@legal-platform.local',
      tenantId: 'demo-tenant',
      scopes: getRoleScopes('user'),
      expiresInMinutes: -1
    });

    const result = validateSessionToken(token);

    expect(result.authenticated).toBe(false);
    expect(result.reason).toBe('expired-token');
  });

  it('keeps admin-only gateway routes blocked for non-admin session tokens', () => {
    const userToken = generateSessionToken({
      userId: 'user-demo',
      role: 'user',
      email: 'user@legal-platform.local',
      tenantId: 'demo-tenant',
      scopes: getRoleScopes('user'),
      expiresInMinutes: 15
    });

    const auth = validateAuthHeader(`Bearer ${userToken}`);
    const adminRoute = getGatewayExposedModules('admin').find(
      (routeDefinition) => routeDefinition.moduleId === 'admin'
    );

    expect(auth.authenticated).toBe(true);
    expect(adminRoute).toBeTruthy();
    expect(authorizeRouteAccess(adminRoute!, auth.user).statusCode).toBe(403);
  });

  it('records role assignment activity through the audit service scaffold', () => {
    const result = storeAuditEvent({
      serviceId: 'api-gateway',
      action: 'role-assignment',
      outcome: 'allowed',
      timestamp: new Date().toISOString(),
      userId: 'admin-demo',
      details: {
        grantedBy: 'system',
        grantedScopes: 'admin.read,registry.read'
      }
    });

    expect(result.success).toBe(true);
    expect(result.event.action).toBe('role-assignment');
    expect(result.event.details.grantedScopes).toBe('admin.read,registry.read');
  });
});
