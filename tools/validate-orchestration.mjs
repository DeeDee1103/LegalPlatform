import { existsSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const currentDir = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(currentDir, '..');
const contractPath = resolve(rootDir, 'packages/contracts/src/ai.ts');
const servicePath = resolve(rootDir, 'services/orchestration-service/src/index.ts');
const registryPath = resolve(rootDir, 'services/orchestration-service/src/mcp-registry.ts');
const architectureDocPath = resolve(rootDir, 'docs/architecture/ai-design.md');
const issues = [];

for (const requiredPath of [contractPath, servicePath, registryPath, architectureDocPath]) {
  if (!existsSync(requiredPath)) {
    issues.push(`Missing Section I orchestration file: ${requiredPath.replace(`${rootDir}\\`, '')}`);
  }
}

const contractSource = existsSync(contractPath) ? readFileSync(contractPath, 'utf-8') : '';
const serviceSource = existsSync(servicePath) ? readFileSync(servicePath, 'utf-8') : '';
const registrySource = existsSync(registryPath) ? readFileSync(registryPath, 'utf-8') : '';

for (const requiredToken of ['AiRequest', 'ReviewCheckpoint', 'AiExecutionTrace', 'McpProviderConfig']) {
  if (!contractSource.includes(requiredToken)) {
    issues.push(`AI contracts are missing required token: ${requiredToken}`);
  }
}

for (const requiredToken of ['getRegisteredAgents', 'getOrchestrationPolicy', 'recordAiDecision']) {
  if (!serviceSource.includes(requiredToken)) {
    issues.push(`Orchestration service is missing required token: ${requiredToken}`);
  }
}

for (const requiredToken of ['getMcpProviderRegistry', 'initialized', 'auditLevel']) {
  if (!registrySource.includes(requiredToken)) {
    issues.push(`MCP registry is missing required token: ${requiredToken}`);
  }
}

if (issues.length > 0) {
  console.error('AI orchestration validation FAILED:');
  for (const issue of issues) {
    console.error(`  - ${issue}`);
  }
  process.exit(1);
}

console.log('AI orchestration validation passed: bounded contracts, orchestration service, MCP registry, and architecture doc are present.');
