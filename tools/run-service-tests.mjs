import { existsSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const currentDir = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(currentDir, '..');
const vitestEntry = resolve(rootDir, 'apps/web/node_modules/vitest/vitest.mjs');
const reportPath = resolve(rootDir, '.tmp/service-test-report.json');

if (!existsSync(vitestEntry)) {
  console.error('Service test runner FAILED: expected Vitest at apps/web/node_modules/vitest/vitest.mjs');
  console.error('Install the web dependencies before running the Section G service tests.');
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
  [vitestEntry, 'run', '--config', 'vitest.config.ts', '--reporter=json'],
  {
    cwd: rootDir,
    encoding: 'utf-8'
  }
);

const combinedOutput = `${result.stdout ?? ''}\n${result.stderr ?? ''}`.trim();
const summary = parseVitestSummary(combinedOutput);

if (result.error) {
  writeReport('error', summary, result.stdout ?? '', result.stderr ?? '');
  console.error('Service test runner FAILED:');
  console.error(result.error.message);
  process.exit(1);
}

if ((result.status ?? 1) !== 0) {
  writeReport('failed', summary, result.stdout ?? '', result.stderr ?? '');
  console.error('Service and gateway tests failed.');
  if (combinedOutput) {
    console.error(combinedOutput);
  }
  process.exit(result.status ?? 1);
}

writeReport('passed', summary, result.stdout ?? '', result.stderr ?? '');

if (summary) {
  console.log(
    `Service and gateway tests passed: ${summary.numPassedTests}/${summary.numTotalTests} assertions across ${summary.numPassedTestSuites}/${summary.numTotalTestSuites} suites.`
  );
} else {
  console.log('Service and gateway tests passed.');
}
