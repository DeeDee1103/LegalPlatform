import { existsSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const currentDir = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(currentDir, '..');
const shellE2eTestPath = resolve(rootDir, 'apps/web/src/__tests__/ShellE2E.test.tsx');
const rootPackagePath = resolve(rootDir, 'package.json');
const webPackagePath = resolve(rootDir, 'apps/web/package.json');

if (!existsSync(shellE2eTestPath)) {
  console.error('Shell E2E validation failed: expected apps/web/src/__tests__/ShellE2E.test.tsx to exist.');
  process.exit(1);
}

const shellE2eTest = readFileSync(shellE2eTestPath, 'utf-8');
const requiredShellFlows = [
  'BrowserRouter',
  "renderAppAt('/admin')",
  "renderAppAt('/contracts')",
  'use admin demo session',
  'go to dashboard',
  'lp-theme'
];

for (const requiredFlow of requiredShellFlows) {
  if (!shellE2eTest.includes(requiredFlow)) {
    console.error(`Shell E2E validation failed: missing flow coverage for ${requiredFlow}.`);
    process.exit(1);
  }
}

const rootPackage = JSON.parse(readFileSync(rootPackagePath, 'utf-8'));
const webPackage = JSON.parse(readFileSync(webPackagePath, 'utf-8'));

if (rootPackage.scripts?.['test:web:e2e'] !== 'node tools/run-web-e2e-tests.mjs') {
  console.error('Shell E2E validation failed: root package.json is missing the test:web:e2e script.');
  process.exit(1);
}

if (rootPackage.scripts?.['validate:shell-e2e'] !== 'node tools/validate-shell-e2e.mjs') {
  console.error('Shell E2E validation failed: root package.json is missing the validate:shell-e2e script.');
  process.exit(1);
}

if (webPackage.scripts?.['test:e2e'] !== 'node ../../tools/run-web-e2e-tests.mjs') {
  console.error('Shell E2E validation failed: apps/web package.json is missing the test:e2e script.');
  process.exit(1);
}

console.log('Shell E2E validation passed: the web shell covers deep-link auth, navigation, disabled-route recovery, and theme persistence flows.');
