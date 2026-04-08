import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from '../apps/web/node_modules/vitest/dist/index.js';

describe('Section M shell end-to-end behavior', () => {
  it('publishes dedicated commands for shell end-to-end verification in the root and web packages', () => {
    const rootPackage = JSON.parse(readFileSync(resolve(process.cwd(), 'package.json'), 'utf-8'));
    const webPackage = JSON.parse(readFileSync(resolve(process.cwd(), 'apps/web/package.json'), 'utf-8'));

    expect(rootPackage.scripts['test:web:e2e']).toBe('node tools/run-web-e2e-tests.mjs');
    expect(rootPackage.scripts['validate:shell-e2e']).toBe('node tools/validate-shell-e2e.mjs');
    expect(webPackage.scripts['test:e2e']).toBe('node ../../tools/run-web-e2e-tests.mjs');
  });

  it('keeps the browser-like shell suite focused on the critical operator journeys', () => {
    const shellE2eTest = readFileSync(
      resolve(process.cwd(), 'apps/web/src/__tests__/ShellE2E.test.tsx'),
      'utf-8'
    );

    expect(shellE2eTest).toContain("renderAppAt('/admin')");
    expect(shellE2eTest).toContain("renderAppAt('/contracts')");
    expect(shellE2eTest).toContain('use admin demo session');
    expect(shellE2eTest.toLowerCase()).toContain('go to dashboard');
    expect(shellE2eTest).toContain('lp-theme');
  });

  it('includes a deterministic validator for the shell end-to-end contract', () => {
    const validator = readFileSync(resolve(process.cwd(), 'tools/validate-shell-e2e.mjs'), 'utf-8');

    expect(validator).toContain('Shell E2E validation passed');
    expect(validator).toContain('ShellE2E.test.tsx');
    expect(validator).toContain('test:web:e2e');
    expect(validator).toContain('run-web-e2e-tests.mjs');
  });
});
