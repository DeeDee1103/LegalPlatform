import { existsSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const currentDir = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(currentDir, '..');
const workflowPath = resolve(rootDir, '.github/workflows/ci.yml');

if (!existsSync(workflowPath)) {
  console.error('CI workflow validation failed: expected .github/workflows/ci.yml to exist.');
  process.exit(1);
}

const workflow = readFileSync(workflowPath, 'utf-8');

const checks = [
  {
    label: 'push trigger',
    pattern: /\bon:\s*[\s\S]*?\bpush:\s*[\s\S]*?branches:\s*[\r\n]+\s*- main\s*[\r\n]+\s*- develop/m
  },
  {
    label: 'pull_request trigger',
    pattern: /^\s*pull_request:\s*$/m
  },
  {
    label: 'workflow_dispatch trigger',
    pattern: /^\s*workflow_dispatch:\s*$/m
  },
  {
    label: 'ubuntu runner',
    pattern: /ubuntu-latest/
  },
  {
    label: 'windows runner',
    pattern: /windows-latest/
  },
  {
    label: 'Node setup action',
    pattern: /actions\/setup-node@v4/
  },
  {
    label: 'root quality gate command',
    pattern: /run:\s*npm run ci/
  },
  {
    label: 'artifact upload action',
    pattern: /actions\/upload-artifact@v4/
  },
  {
    label: 'service test report artifact',
    pattern: /\.tmp\/service-test-report\.json/
  },
  {
    label: 'generated docs hub artifact',
    pattern: /docs\/README\.md/
  },
  {
    label: 'read-only workflow permissions',
    pattern: /permissions:\s*[\r\n]+\s*contents:\s*read/m
  }
];

for (const check of checks) {
  if (!check.pattern.test(workflow)) {
    console.error(`CI workflow validation failed: missing ${check.label}.`);
    process.exit(1);
  }
}

console.log('CI workflow validation passed: GitHub Actions quality gates cover push, PR, manual dispatch, multi-runner execution, and artifact upload.');
