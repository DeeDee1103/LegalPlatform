import { existsSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const currentDir = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(currentDir, '..');
const rolePermissionsPath = resolve(rootDir, 'config/role-permissions.json');
const authPackagePath = resolve(rootDir, 'packages/auth/src/index.ts');
const authContextPath = resolve(rootDir, 'apps/web/src/auth/AuthContext.tsx');
const headerPath = resolve(rootDir, 'apps/web/src/components/shell/Header.tsx');
const auditServicePath = resolve(rootDir, 'services/audit-service/src/index.ts');
const issues = [];

for (const requiredPath of [rolePermissionsPath, authPackagePath, authContextPath, headerPath, auditServicePath]) {
  if (!existsSync(requiredPath)) {
    issues.push(`Missing Section H auth/authz file: ${requiredPath.replace(`${rootDir}\\`, '')}`);
  }
}

const rolePermissionsSource = existsSync(rolePermissionsPath)
  ? JSON.parse(readFileSync(rolePermissionsPath, 'utf-8'))
  : null;
const authSource = existsSync(authPackagePath) ? readFileSync(authPackagePath, 'utf-8') : '';
const authContextSource = existsSync(authContextPath) ? readFileSync(authContextPath, 'utf-8') : '';
const headerSource = existsSync(headerPath) ? readFileSync(headerPath, 'utf-8') : '';
const auditServiceSource = existsSync(auditServicePath) ? readFileSync(auditServicePath, 'utf-8') : '';

for (const requiredRole of ['guest', 'user', 'admin']) {
  if (!rolePermissionsSource?.roles?.[requiredRole]) {
    issues.push(`Role-permission matrix is missing role: ${requiredRole}`);
  }
}

for (const requiredToken of ['generateSessionToken', 'validateSessionToken', 'getRoleScopes', 'isTokenRevoked']) {
  if (!authSource.includes(requiredToken)) {
    issues.push(`Auth package is missing required token: ${requiredToken}`);
  }
}

for (const requiredToken of ['AuthProvider', 'useAuth', 'signInAs']) {
  if (!authContextSource.includes(requiredToken)) {
    issues.push(`Frontend auth context is missing required token: ${requiredToken}`);
  }
}

for (const requiredToken of ['Use admin demo session', 'Session:']) {
  if (!headerSource.includes(requiredToken)) {
    issues.push(`Frontend auth shell is missing required token: ${requiredToken}`);
  }
}

if (!auditServiceSource.includes('storeAuditEvent')) {
  issues.push('Audit service is missing the durable audit-store scaffold: storeAuditEvent');
}

if (issues.length > 0) {
  console.error('Authentication and authorization baseline validation FAILED:');
  for (const issue of issues) {
    console.error(`  - ${issue}`);
  }
  process.exit(1);
}

console.log('Authentication and authorization baseline validation passed: roles, session tokens, auth context, and audit-store scaffolds are present.');
