import { existsSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { buildDocsIndex, REQUIRED_DOC_PATHS } from './generate-docs-index.mjs';

const currentDir = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(currentDir, '..');
const docsRoot = resolve(rootDir, 'docs');
const docsReadmePath = resolve(docsRoot, 'README.md');

for (const requiredPath of REQUIRED_DOC_PATHS) {
  if (!existsSync(resolve(rootDir, requiredPath))) {
    console.error(`Documentation automation validation failed: missing required file ${requiredPath}`);
    process.exit(1);
  }
}

const expectedContent = buildDocsIndex(docsRoot);
const currentContent = readFileSync(docsReadmePath, 'utf-8');

if (currentContent !== expectedContent) {
  console.error('Documentation automation validation failed: docs/README.md is stale.');
  console.error('Run `npm.cmd run docs:index` and commit the updated generated hub.');
  process.exit(1);
}

console.log(
  `Documentation automation validation passed: docs hub is synchronized across ${REQUIRED_DOC_PATHS.length} required references.`
);
