import { existsSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const currentDir = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(currentDir, '..');
const providerPath = resolve(rootDir, 'services/orchestration-service/src/provider.ts');
const registryPath = resolve(rootDir, 'services/orchestration-service/src/mcp-registry.ts');
const integrationDocPath = resolve(rootDir, 'docs/integrations/mcp-provider-interface.md');
const issues = [];

for (const requiredPath of [providerPath, registryPath, integrationDocPath]) {
  if (!existsSync(requiredPath)) {
    issues.push(`Missing Section J MCP file: ${requiredPath.replace(`${rootDir}\\`, '')}`);
  }
}

const providerSource = existsSync(providerPath) ? readFileSync(providerPath, 'utf-8') : '';
const registrySource = existsSync(registryPath) ? readFileSync(registryPath, 'utf-8') : '';

for (const requiredToken of ['McpProvider', 'LocalTestDoubleProvider', 'requestTool']) {
  if (!providerSource.includes(requiredToken)) {
    issues.push(`MCP provider abstraction is missing required token: ${requiredToken}`);
  }
}

for (const requiredToken of ['selectMcpProviderForTool', 'requestToolViaProvider', 'getMcpProviderHealth']) {
  if (!registrySource.includes(requiredToken)) {
    issues.push(`MCP registry scaffold is missing required token: ${requiredToken}`);
  }
}

if (issues.length > 0) {
  console.error('MCP scaffold validation FAILED:');
  for (const issue of issues) {
    console.error(`  - ${issue}`);
  }
  process.exit(1);
}

console.log('MCP scaffold validation passed: provider abstraction, registry helpers, and interface documentation are present.');
