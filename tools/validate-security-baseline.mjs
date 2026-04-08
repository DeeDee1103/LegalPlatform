import { existsSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const currentDir = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(currentDir, '..');
const middlewarePath = resolve(rootDir, 'packages/middleware/src/index.ts');
const gatewayServerPath = resolve(rootDir, 'services/api-gateway/src/server.ts');
const rateLimitPath = resolve(rootDir, 'services/api-gateway/src/rate-limit.ts');
const issues = [];

for (const requiredPath of [middlewarePath, gatewayServerPath, rateLimitPath]) {
  if (!existsSync(requiredPath)) {
    issues.push(`Missing Section F security file: ${requiredPath.replace(`${rootDir}/`, '')}`);
  }
}

const middlewareSource = existsSync(middlewarePath) ? readFileSync(middlewarePath, 'utf-8') : '';
const gatewaySource = existsSync(gatewayServerPath) ? readFileSync(gatewayServerPath, 'utf-8') : '';
const rateLimitSource = existsSync(rateLimitPath) ? readFileSync(rateLimitPath, 'utf-8') : '';

for (const requiredToken of ['validateAuthHeader', 'authorizeRouteAccess', 'getSecurityHeaders', 'x-frame-options']) {
  if (!middlewareSource.includes(requiredToken)) {
    issues.push(`Security middleware is missing required token: ${requiredToken}`);
  }
}

for (const requiredToken of ['checkGatewayRateLimit', 'getSecurityHeaders', 'unauthorized', 'forbidden', 'rate-limited']) {
  if (!gatewaySource.includes(requiredToken)) {
    issues.push(`Gateway security baseline is missing required token: ${requiredToken}`);
  }
}

for (const requiredToken of ['createInMemoryRateLimiter', 'GATEWAY_RATE_LIMIT_MAX_REQUESTS']) {
  if (!rateLimitSource.includes(requiredToken)) {
    issues.push(`Rate limiting scaffold is missing required token: ${requiredToken}`);
  }
}

if (issues.length > 0) {
  console.error('Security baseline validation FAILED:');
  for (const issue of issues) {
    console.error(`  - ${issue}`);
  }
  process.exit(1);
}

console.log('Security baseline validation passed: auth, RBAC, secure headers, and rate limiting scaffolds are present.');
