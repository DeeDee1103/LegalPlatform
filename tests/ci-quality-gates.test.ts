import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from '../apps/web/node_modules/vitest/dist/index.js';

describe('Section L CI/CD quality gates', () => {
  it('publishes a GitHub Actions workflow for push, pull request, and manual dispatch', () => {
    const workflow = readFileSync(resolve(process.cwd(), '.github/workflows/ci.yml'), 'utf-8');

    expect(workflow).toContain('push:');
    expect(workflow).toContain('pull_request:');
    expect(workflow).toContain('workflow_dispatch:');
  });

  it('runs the repo quality gates on both ubuntu and windows runners', () => {
    const workflow = readFileSync(resolve(process.cwd(), '.github/workflows/ci.yml'), 'utf-8');

    expect(workflow).toContain('ubuntu-latest');
    expect(workflow).toContain('windows-latest');
    expect(workflow).toContain('npm run ci');
  });

  it('uploads quality-gate evidence artifacts after the workflow runs', () => {
    const workflow = readFileSync(resolve(process.cwd(), '.github/workflows/ci.yml'), 'utf-8');

    expect(workflow).toContain('actions/upload-artifact@v4');
    expect(workflow).toContain('.tmp/service-test-report.json');
    expect(workflow).toContain('docs/README.md');
  });
});
