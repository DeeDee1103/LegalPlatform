import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { REQUIRED_DOC_PATHS } from './generate-docs-index.mjs';

const currentDir = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(currentDir, '..');

function walkMarkdownFiles(directory) {
  const results = [];

  for (const entry of readdirSync(directory)) {
    const absolutePath = join(directory, entry);
    const stats = statSync(absolutePath);

    if (stats.isDirectory()) {
      results.push(...walkMarkdownFiles(absolutePath));
    } else if (entry.endsWith('.md')) {
      results.push(absolutePath);
    }
  }

  return results;
}

for (const requiredFile of REQUIRED_DOC_PATHS) {
  if (!existsSync(resolve(rootDir, requiredFile))) {
    console.error(`Missing required documentation file: ${requiredFile}`);
    process.exit(1);
  }
}

const markdownFiles = [
  resolve(rootDir, 'README.md'),
  ...walkMarkdownFiles(resolve(rootDir, 'docs')),
  ...walkMarkdownFiles(resolve(rootDir, 'workflows')),
  ...walkMarkdownFiles(resolve(rootDir, 'agents'))
];
const linkPattern = /\[[^\]]+\]\((?!https?:\/\/|mailto:|#)([^)]+)\)/g;

for (const markdownFile of markdownFiles) {
  const content = readFileSync(markdownFile, 'utf-8');
  const currentDir = dirname(markdownFile);
  let match;

  while ((match = linkPattern.exec(content)) !== null) {
    const target = match[1].split('#')[0];
    if (!target) {
      continue;
    }

    const resolvedTarget = resolve(currentDir, target);
    if (!existsSync(resolvedTarget)) {
      console.error(`Broken documentation link in ${markdownFile}: ${match[1]}`);
      process.exit(1);
    }
  }
}

console.log(`Documentation validation passed for ${markdownFiles.length} markdown files.`);
