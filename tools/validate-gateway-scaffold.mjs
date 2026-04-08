import { existsSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const currentDir = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(currentDir, '..');
const gatewayIndexPath = resolve(rootDir, 'services/api-gateway/src/index.ts');
const gatewayServerPath = resolve(rootDir, 'services/api-gateway/src/server.ts');
const issues = [];

if (!existsSync(gatewayIndexPath)) {
  issues.push('Missing API gateway index scaffold: services/api-gateway/src/index.ts');
}

if (!existsSync(gatewayServerPath)) {
  issues.push('Missing API gateway HTTP scaffold: services/api-gateway/src/server.ts');
}

const gatewayIndexSource = existsSync(gatewayIndexPath)
  ? readFileSync(gatewayIndexPath, 'utf-8')
  : '';
const gatewayServerSource = existsSync(gatewayServerPath)
  ? readFileSync(gatewayServerPath, 'utf-8')
  : '';

for (const requiredToken of [
  'getGatewayExposedModules',
  'getGatewayHealthSnapshot',
  'recordGatewayAuditEvent'
]) {
  if (!gatewayIndexSource.includes(requiredToken)) {
    issues.push(`Gateway index is missing required token: ${requiredToken}`);
  }
}

for (const requiredToken of [
  'getGatewayEndpointCatalog',
  'handleGatewayRequest',
  'createGatewayRequestHandler',
  "'/api/health'"
]) {
  if (!gatewayServerSource.includes(requiredToken)) {
    issues.push(`Gateway HTTP scaffold is missing required token: ${requiredToken}`);
  }
}

if (issues.length > 0) {
  console.error('Gateway scaffold validation FAILED:');
  for (const issue of issues) {
    console.error(`  - ${issue}`);
  }
  process.exit(1);
}

console.log('Gateway scaffold validation passed: HTTP handler, health endpoint, and route catalog are present.');
