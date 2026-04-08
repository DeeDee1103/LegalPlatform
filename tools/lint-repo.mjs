import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';

const rootDir = resolve('.');
const allowedExtensions = new Set(['.md', '.ts', '.tsx', '.mjs', '.json', '.yml', '.yaml', '.css', '.html']);
const ignoredDirectories = new Set(['node_modules', 'dist', 'coverage', '.git', '.tmp']);
const issues = [];

function walk(directory) {
  for (const entry of readdirSync(directory)) {
    if (ignoredDirectories.has(entry)) {
      continue;
    }

    const absolutePath = join(directory, entry);
    const stats = statSync(absolutePath);

    if (stats.isDirectory()) {
      walk(absolutePath);
      continue;
    }

    const extension = entry.slice(entry.lastIndexOf('.'));
    if (!allowedExtensions.has(extension)) {
      continue;
    }

    const content = readFileSync(absolutePath, 'utf-8').split(/\r?\n/);
    content.forEach((line, index) => {
      if (/\s+$/.test(line)) {
        issues.push(`${relative(rootDir, absolutePath)}:${index + 1} has trailing whitespace`);
      }
      if (/^\t+/.test(line)) {
        issues.push(`${relative(rootDir, absolutePath)}:${index + 1} uses tab indentation`);
      }
    });
  }
}

walk(rootDir);

if (issues.length > 0) {
  console.error('Lint validation failed:');
  for (const issue of issues) {
    console.error(`- ${issue}`);
  }
  process.exit(1);
}

console.log('Repo lint validation passed. No trailing whitespace or tab-indentation issues found.');
