import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const currentDir = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(currentDir, '..');
const registryPath = join(rootDir, 'config', 'module-registry.json');
const registry = JSON.parse(readFileSync(registryPath, 'utf-8'));

const enabledIds = registry.modules
  .filter((moduleConfig) => moduleConfig.enabled)
  .map((moduleConfig) => moduleConfig.id);
assert.deepStrictEqual(enabledIds, ['shell', 'admin', 'matter-management', 'intake', 'legal-hold']);

const disabledModules = registry.modules.filter((moduleConfig) => !moduleConfig.enabled);
assert.equal(disabledModules.length > 0, true, 'Expected scaffolded disabled modules to remain present.');
assert.equal(
  disabledModules.every(
    (moduleConfig) =>
      typeof moduleConfig.description === 'string' &&
      moduleConfig.description.length > 0 &&
      typeof moduleConfig.defaultRoute === 'string' &&
      moduleConfig.defaultRoute.startsWith('/') &&
      typeof moduleConfig.featureFlags?.allowEnvironmentOverride === 'boolean'
  ),
  true
);
assert.equal(
  disabledModules.some((moduleConfig) => Object.values(moduleConfig.visibility).some((flag) => flag === true)),
  true,
  'Expected scaffolded modules to declare their intended surfaces for future enablement.'
);

for (const requiredPath of [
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
]) {
  assert.equal(existsSync(join(rootDir, requiredPath)), true, `Missing required path: ${requiredPath}`);
}

for (const requiredDoc of [
  'README.md',
  'CHANGELOG.md',
  'docs/architecture/system-overview.md',
  'docs/security/threat-model.md',
  'docs/testing/test-strategy.md'
]) {
  assert.equal(existsSync(join(rootDir, requiredDoc)), true, `Missing required document: ${requiredDoc}`);
}

const gatewayServerPath = join(rootDir, 'services', 'api-gateway', 'src', 'server.ts');
assert.equal(existsSync(gatewayServerPath), true, 'Missing Section E gateway HTTP scaffold: services/api-gateway/src/server.ts');
const gatewayServerSource = readFileSync(gatewayServerPath, 'utf-8');
for (const requiredToken of ['getGatewayEndpointCatalog', 'handleGatewayRequest', 'createGatewayRequestHandler', '/api/health', 'validateAuthHeader', 'checkGatewayRateLimit']) {
  assert.equal(
    gatewayServerSource.includes(requiredToken),
    true,
    `Missing Section E gateway token: ${requiredToken}`
  );
}

console.log('Placeholder tests passed: foundation structure, feature-flag defaults, service scaffolds, gateway security stubs, and core docs are present.');
