import { describe, expect, it } from '../apps/web/node_modules/vitest/dist/index.js';

import {
  getGatewayEndpointCatalog,
  handleGatewayRequest
} from '../services/api-gateway/src/server.js';

describe('Sections F-G gateway behavior', () => {
  it('publishes the health route and the admin API stub for admins', () => {
    const adminEndpoints = getGatewayEndpointCatalog('admin').map(
      (endpoint) => `${endpoint.method} ${endpoint.path}`
    );

    expect(adminEndpoints).toEqual(['GET /api/health', 'GET /api/admin']);
  });

  it('keeps admin-only API routes hidden from standard users', () => {
    const userEndpoints = getGatewayEndpointCatalog('user').map(
      (endpoint) => `${endpoint.method} ${endpoint.path}`
    );

    expect(userEndpoints).toEqual(['GET /api/health']);
  });

  it('returns bounded health metadata for /api/health', () => {
    const response = handleGatewayRequest('GET', '/api/health', 'admin');

    expect(response.statusCode).toBe(200);
    expect(response.body.ok).toBe(true);
    expect(response.body.status).toBe('healthy');
    expect(response.body.health?.serviceId).toBe('api-gateway');
    expect(response.body.endpoints?.some((endpoint) => endpoint.path === '/api/admin')).toBe(true);
    expect(response.body.audit.outcome).toBe('allowed');
  });

  it('requires a valid admin bearer token before serving protected module routes', () => {
    const response = handleGatewayRequest('GET', '/api/admin', {
      authorizationHeader: 'Bearer lp-admin-demo-token',
      clientAddress: 'gateway-admin-success',
      userAgent: 'vitest'
    });

    expect(response.statusCode).toBe(200);
    expect(response.body.status).toBe('scaffolded');
    expect(response.body.route?.moduleId).toBe('admin');
    expect(response.body.upstream?.serviceId).toBe('audit-service');
    expect(response.body.audit.outcome).toBe('allowed');
    expect(response.headers['x-frame-options']).toBe('DENY');
  });

  it('rejects unauthenticated requests to protected routes', () => {
    const response = handleGatewayRequest('GET', '/api/admin', {
      clientAddress: 'gateway-admin-missing-auth'
    });

    expect(response.statusCode).toBe(401);
    expect(response.body.status).toBe('unauthorized');
    expect(response.body.audit.outcome).toBe('blocked');
  });

  it('blocks standard users from admin-only routes', () => {
    const response = handleGatewayRequest('GET', '/api/admin', {
      authorizationHeader: 'Bearer lp-user-demo-token',
      clientAddress: 'gateway-admin-user-auth'
    });

    expect(response.statusCode).toBe(403);
    expect(response.body.status).toBe('forbidden');
    expect(response.body.audit.outcome).toBe('blocked');
  });

  it('blocks disabled or hidden routes with a deterministic not-found response', () => {
    const response = handleGatewayRequest('GET', '/api/contracts', 'admin');

    expect(response.statusCode).toBe(404);
    expect(response.body.ok).toBe(false);
    expect(response.body.status).toBe('not-found');
    expect(response.body.audit.outcome).toBe('blocked');
  });

  it('rejects unsupported methods with a 405 response after auth succeeds', () => {
    const response = handleGatewayRequest('POST', '/api/admin', {
      authorizationHeader: 'Bearer lp-admin-demo-token',
      clientAddress: 'gateway-admin-method-auth'
    });

    expect(response.statusCode).toBe(405);
    expect(response.body.status).toBe('method-not-allowed');
    expect(response.body.audit.outcome).toBe('blocked');
  });
});
