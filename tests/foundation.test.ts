import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, it } from '../apps/web/node_modules/vitest/dist/index.js';

import { getEnabledModules, getNavigationModules, isModuleEnabled, moduleRegistry } from '../packages/config/src/index.js';
import { getGatewayExposedModules, getGatewayHealthSnapshot, getRegisteredServices } from '../services/api-gateway/src/index.js';
import {
  getGatewayEndpointCatalog,
  handleGatewayRequest
} from '../services/api-gateway/src/server.js';

export function runFoundationAssertions(rootDir: string = process.cwd()): void {
  assert.deepStrictEqual(
    getEnabledModules().map((moduleConfig) => moduleConfig.id),
    ['shell', 'admin', 'matter-management', 'intake', 'legal-hold']
  );
  assert.equal(isModuleEnabled('shell'), true);
  assert.equal(isModuleEnabled('admin'), true);
  assert.equal(isModuleEnabled('matter-management'), true);
  assert.equal(isModuleEnabled('intake'), true);
  assert.equal(isModuleEnabled('legal-hold'), true);

  const navigationIds = getNavigationModules().map((moduleConfig) => moduleConfig.id);
  const apiIds = getGatewayExposedModules().map((routeDefinition) => routeDefinition.moduleId);

  assert.deepStrictEqual(navigationIds, ['shell', 'admin', 'matter-management', 'intake', 'legal-hold']);
  assert.deepStrictEqual(apiIds, ['admin']);
  assert.equal(getRegisteredServices().length, 6);
  assert.equal(getGatewayHealthSnapshot().status, 'scaffolded');

  const gatewayEndpoints = getGatewayEndpointCatalog().map((endpoint) => `${endpoint.method} ${endpoint.path}`);
  assert.deepStrictEqual(gatewayEndpoints, ['GET /api/health', 'GET /api/admin']);

  const healthResponse = handleGatewayRequest('GET', '/api/health');
  assert.equal(healthResponse.statusCode, 200);
  assert.equal(healthResponse.body.ok, true);
  assert.equal(healthResponse.body.status, 'healthy');

  const unauthorizedAdminResponse = handleGatewayRequest('GET', '/api/admin');
  assert.equal(unauthorizedAdminResponse.statusCode, 401);
  assert.equal(unauthorizedAdminResponse.body.status, 'unauthorized');
  assert.equal(unauthorizedAdminResponse.body.audit.outcome, 'blocked');

  const adminResponse = handleGatewayRequest('GET', '/api/admin', {
    authorizationHeader: 'Bearer lp-admin-demo-token',
    clientAddress: 'foundation-admin'
  });
  assert.equal(adminResponse.statusCode, 200);
  assert.equal(adminResponse.body.route?.moduleId, 'admin');
  assert.equal(adminResponse.body.audit.outcome, 'allowed');
  assert.equal(adminResponse.headers['x-frame-options'], 'DENY');

  const hiddenRouteResponse = handleGatewayRequest('GET', '/api/contracts');
  assert.equal(hiddenRouteResponse.statusCode, 404);
  assert.equal(hiddenRouteResponse.body.status, 'not-found');

  const methodNotAllowedResponse = handleGatewayRequest('POST', '/api/admin', {
    authorizationHeader: 'Bearer lp-admin-demo-token',
    clientAddress: 'foundation-admin-method'
  });
  assert.equal(methodNotAllowedResponse.statusCode, 405);
  assert.equal(methodNotAllowedResponse.body.status, 'method-not-allowed');

  const disabledModules = moduleRegistry.modules.filter((moduleConfig) => !moduleConfig.enabled);
  assert.equal(disabledModules.length > 0, true);
  assert.equal(
    disabledModules.every(
      (moduleConfig) =>
        typeof moduleConfig.defaultRoute === 'string' &&
        moduleConfig.defaultRoute.startsWith('/') &&
        typeof moduleConfig.featureFlags.allowEnvironmentOverride === 'boolean'
    ),
    true
  );

  const requiredPaths = [
    'apps',
    'services',
    'services/matter-service',
    'services/document-service',
    'services/compliance-service',
    'services/audit-service',
    'services/orchestration-service',
    'packages',
    'packages/env',
    'packages/middleware',
    'packages/auth',
    'config',
    'docs',
    'agents',
    'workflows',
    'tools',
    'scripts',
    '.tmp'
  ];

  for (const requiredPath of requiredPaths) {
    assert.equal(existsSync(join(rootDir, requiredPath)), true);
  }
}

describe('Phase 1 foundation', () => {
  it('keeps the monorepo scaffold, registry defaults, and gateway state aligned', () => {
    runFoundationAssertions();
  });
});
