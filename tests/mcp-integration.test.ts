import { describe, expect, it } from '../apps/web/node_modules/vitest/dist/index.js';

import {
  getMcpProviderCatalog,
  getMcpProviderHealth,
  requestToolViaProvider,
  selectMcpProviderForTool
} from '../services/orchestration-service/src/index.js';

describe('Section J MCP integration scaffold', () => {
  it('publishes a bounded provider catalog with a local test double only', () => {
    const catalog = getMcpProviderCatalog();

    expect(catalog.length).toBeGreaterThan(0);
    expect(catalog[0]?.providerId).toBe('local-mcp-test-double');
    expect(catalog[0]?.endpoint).toMatch(/^local:\/\//i);
    expect(catalog[0]?.enabled).toBe(false);
  });

  it('selects the local test-double provider for supported tools', () => {
    const provider = selectMcpProviderForTool('registry.read');

    expect(provider?.providerId).toBe('local-mcp-test-double');
  });

  it('returns deterministic responses for local MCP tool requests', async () => {
    const result = await requestToolViaProvider('local-mcp-test-double', {
      toolName: 'context.read',
      arguments: {
        subject: 'matter-summary'
      },
      requestedBy: 'admin-demo',
      scopes: ['registry.read']
    });

    expect(result.ok).toBe(true);
    expect(result.providerId).toBe('local-mcp-test-double');
    expect(result.toolName).toBe('context.read');
    expect(result.data.subject).toBe('matter-summary');
  });

  it('blocks requests for tools that are not registered for the provider', async () => {
    const result = await requestToolViaProvider('local-mcp-test-double', {
      toolName: 'contracts.write',
      arguments: {},
      requestedBy: 'admin-demo',
      scopes: ['registry.read']
    });

    expect(result.ok).toBe(false);
    expect(result.status).toBe('blocked');
    expect(result.message).toMatch(/not registered/i);
  });

  it('exposes bounded health metadata for the MCP provider', () => {
    const health = getMcpProviderHealth('local-mcp-test-double');

    expect(health.providerId).toBe('local-mcp-test-double');
    expect(health.status).toBe('test-double-ready');
    expect(health.auditLevel).toBe('standard');
  });
});
