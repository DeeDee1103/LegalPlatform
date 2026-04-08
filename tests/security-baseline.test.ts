import { describe, expect, it } from '../apps/web/node_modules/vitest/dist/index.js';

import {
  authorizeRouteAccess,
  getSecurityHeaders,
  validateAuthHeader
} from '../packages/middleware/src/index.js';
import { getGatewayExposedModules } from '../services/api-gateway/src/index.js';
import { createInMemoryRateLimiter } from '../services/api-gateway/src/rate-limit.js';
import { handleGatewayRequest } from '../services/api-gateway/src/server.js';

describe('Section F security baseline', () => {
  it('validates the local demo bearer tokens for admin and user roles', () => {
    expect(validateAuthHeader('Bearer lp-admin-demo-token').user?.role).toBe('admin');
    expect(validateAuthHeader('Bearer lp-user-demo-token').user?.role).toBe('user');
    expect(validateAuthHeader('Bearer invalid-token').reason).toBe('invalid-token');
  });

  it('requires authentication for protected gateway routes', () => {
    const response = handleGatewayRequest('GET', '/api/admin', {
      clientAddress: 'section-f-auth-missing'
    });

    expect(response.statusCode).toBe(401);
    expect(response.body.status).toBe('unauthorized');
    expect(response.body.audit.outcome).toBe('blocked');
  });

  it('enforces RBAC so a standard user cannot open the admin route', () => {
    const response = handleGatewayRequest('GET', '/api/admin', {
      authorizationHeader: 'Bearer lp-user-demo-token',
      clientAddress: 'section-f-rbac-user'
    });

    expect(response.statusCode).toBe(403);
    expect(response.body.status).toBe('forbidden');
    expect(response.body.audit.outcome).toBe('blocked');
  });

  it('allows an authenticated admin through and applies secure headers', () => {
    const response = handleGatewayRequest('GET', '/api/admin', {
      authorizationHeader: 'Bearer lp-admin-demo-token',
      clientAddress: 'section-f-rbac-admin',
      userAgent: 'vitest'
    });

    expect(response.statusCode).toBe(200);
    expect(response.body.status).toBe('scaffolded');
    expect(response.body.audit.userId).toBe('admin-demo');
    expect(response.headers['x-frame-options']).toBe('DENY');
    expect(response.headers['x-content-type-options']).toBe('nosniff');
    expect(response.headers['content-security-policy']).toContain("default-src 'self'");
  });

  it('exposes the route authorization helper for server-side enforcement', () => {
    const routeDefinition = getGatewayExposedModules('admin')[0];
    const adminUser = validateAuthHeader('Bearer lp-admin-demo-token').user;
    const standardUser = validateAuthHeader('Bearer lp-user-demo-token').user;

    expect(routeDefinition?.moduleId).toBe('admin');
    expect(authorizeRouteAccess(routeDefinition!, adminUser).allowed).toBe(true);
    expect(authorizeRouteAccess(routeDefinition!, standardUser).statusCode).toBe(403);
  });

  it('applies the rate limiting scaffold deterministically', () => {
    const limiter = createInMemoryRateLimiter({ maxRequests: 2, windowMs: 60_000 });

    expect(limiter.evaluate('section-f-limit').allowed).toBe(true);
    expect(limiter.evaluate('section-f-limit').allowed).toBe(true);
    expect(limiter.evaluate('section-f-limit').allowed).toBe(false);
  });

  it('returns bounded secure headers for all gateway responses', () => {
    const headers = getSecurityHeaders('section-f-request');

    expect(headers['cache-control']).toContain('no-store');
    expect(headers['permissions-policy']).toContain('camera=()');
    expect(headers['referrer-policy']).toBe('no-referrer');
  });
});
