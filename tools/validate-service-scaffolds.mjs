import { existsSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const currentDir = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(currentDir, '..');
const registryPath = resolve(rootDir, 'config/module-registry.json');
const gatewayPath = resolve(rootDir, 'services/api-gateway/src/index.ts');
const gatewayServerPath = resolve(rootDir, 'services/api-gateway/src/server.ts');
const expectedServices = [
  'api-gateway',
  'matter-service',
  'document-service',
  'compliance-service',
  'audit-service',
  'orchestration-service'
];

const issues = [];

for (const serviceName of expectedServices) {
  const sourcePath = resolve(rootDir, `services/${serviceName}/src/index.ts`);
  if (!existsSync(sourcePath)) {
    issues.push(`Missing service scaffold source file: services/${serviceName}/src/index.ts`);
  }
}

const registry = JSON.parse(readFileSync(registryPath, 'utf-8'));
const gatewaySource = readFileSync(gatewayPath, 'utf-8');

if (!existsSync(gatewayServerPath)) {
  issues.push('Missing API gateway HTTP scaffold source file: services/api-gateway/src/server.ts');
}

const gatewayServerSource = existsSync(gatewayServerPath)
  ? readFileSync(gatewayServerPath, 'utf-8')
  : '';

for (const requiredToken of [
  'getApiEnabledModules',
  'MODULE_SERVICE_MAP',
  'getRegisteredServices',
  'getGatewayHealthSnapshot',
  'recordGatewayAuditEvent',
  'apiGatewayManifest'
]) {
  if (!gatewaySource.includes(requiredToken)) {
    issues.push(`Gateway scaffold is missing required token: ${requiredToken}`);
  }
}

for (const requiredToken of [
  'getGatewayEndpointCatalog',
  'handleGatewayRequest',
  'createGatewayRequestHandler',
  '/api/health'
]) {
  if (!gatewayServerSource.includes(requiredToken)) {
    issues.push(`Gateway HTTP scaffold is missing required token: ${requiredToken}`);
  }
}

const apiVisibleModules = registry.modules.filter((moduleConfig) => moduleConfig.visibility.api);
for (const moduleConfig of apiVisibleModules) {
  const hasQuotedKey = gatewaySource.includes(`'${moduleConfig.id}'`) || gatewaySource.includes(`"${moduleConfig.id}"`);
  const hasUnquotedKey = new RegExp(`\\b${moduleConfig.id}\\s*:`).test(gatewaySource);

  if (!hasQuotedKey && !hasUnquotedKey) {
    issues.push(`API-visible module is missing from MODULE_SERVICE_MAP: ${moduleConfig.id}`);
  }
}

for (const serviceName of expectedServices.filter((serviceName) => serviceName !== 'api-gateway')) {
  const serviceSource = readFileSync(resolve(rootDir, `services/${serviceName}/src/index.ts`), 'utf-8');

  for (const requiredToken of ['Manifest', 'createServiceRuntimeConfig', 'Health', 'AuditEvent']) {
    if (!serviceSource.includes(requiredToken)) {
      issues.push(`Service scaffold is missing required token (${requiredToken}): ${serviceName}`);
    }
  }
}

if (issues.length > 0) {
  console.error('Service scaffold validation FAILED:');
  for (const issue of issues) {
    console.error(`  - ${issue}`);
  }
  process.exit(1);
}

console.log(`Service scaffold validation passed for ${expectedServices.length} services. API-visible modules are mapped through the gateway scaffold and Section E HTTP handlers are present.`);
