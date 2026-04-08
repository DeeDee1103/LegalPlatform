import { existsSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const currentDir = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(currentDir, '..');
const webDir = resolve(rootDir, 'apps/web');
const vitestEntry = resolve(webDir, 'node_modules/vitest/vitest.mjs');
const reportPath = resolve(rootDir, '.tmp/web-e2e-test-report.json');

if (!existsSync(vitestEntry)) {
  console.error('Web E2E test runner FAILED: expected Vitest at apps/web/node_modules/vitest/vitest.mjs');
  console.error('Install the web dependencies before running the Section M shell end-to-end tests.');
  process.exit(1);
}

function parseVitestSummary(rawOutput) {
  const jsonStart = rawOutput.indexOf('{');
  const jsonEnd = rawOutput.lastIndexOf('}');

  if (jsonStart === -1 || jsonEnd === -1 || jsonEnd <= jsonStart) {
    return null;
  }

  try {
    return JSON.parse(rawOutput.slice(jsonStart, jsonEnd + 1));
  } catch {
    return null;
  }
}

function writeReport(status, summary, stdout = '', stderr = '') {
  writeFileSync(
    reportPath,
    JSON.stringify(
      {
        status,
        summary,
        stdout,
        stderr,
        generatedAt: new Date().toISOString()
      },
      null,
      2
    )
  );
}

const result = spawnSync(
  process.execPath,
  [vitestEntry, 'run', 'src/__tests__/ShellE2E.test.tsx', '--config', 'vite.config.ts', '--reporter=json'],
  {
    cwd: webDir,
    encoding: 'utf-8'
  }
);

const combinedOutput = `${result.stdout ?? ''}\n${result.stderr ?? ''}`.trim();
const summary = parseVitestSummary(combinedOutput);

if (result.error) {
  writeReport('error', summary, result.stdout ?? '', result.stderr ?? '');
  console.error('Web E2E test runner FAILED:');
  console.error(result.error.message);
  process.exit(1);
}

if ((result.status ?? 1) !== 0) {
  writeReport('failed', summary, result.stdout ?? '', result.stderr ?? '');
  console.error('Web shell end-to-end tests failed.');
  if (combinedOutput) {
    console.error(combinedOutput);
  }
  process.exit(result.status ?? 1);
}

writeReport('passed', summary, result.stdout ?? '', result.stderr ?? '');

if (summary) {
  console.log(
    `Web shell E2E tests passed: ${summary.numPassedTests}/${summary.numTotalTests} assertions across ${summary.numPassedTestSuites}/${summary.numTotalTestSuites} suites.`
  );
} else {
  console.log('Web shell E2E tests passed.');
}
