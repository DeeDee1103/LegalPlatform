import { describe, expect, it } from '../apps/web/node_modules/vitest/dist/index.js';

import { ORCHESTRATION_ROLES } from '../packages/contracts/src/index.js';
import {
  getOrchestrationPolicy,
  getOrchestrationServiceHealth,
  getRegisteredAgents,
  orchestrationServiceManifest,
  orchestrationServiceRuntimeConfig,
  recordAiDecision
} from '../services/orchestration-service/src/index.js';
import { getMcpProviderRegistry } from '../services/orchestration-service/src/mcp-registry.js';

describe('Section I AI orchestration skeleton', () => {
  it('keeps registered agents bounded to one orchestration role each', () => {
    const agents = getRegisteredAgents();
    const policy = getOrchestrationPolicy();

    expect(agents.map((agent) => agent.orchestrationRole).sort()).toEqual(
      [...ORCHESTRATION_ROLES].sort()
    );
    expect(new Set(agents.map((agent) => agent.orchestrationRole)).size).toBe(
      ORCHESTRATION_ROLES.length
    );
    expect(policy.reviewRequiredModules).toContain('compliance');
  });

  it('requires a review checkpoint for high-risk module requests', () => {
    const trace = recordAiDecision({
      agentId: 'ai-orchestration-agent',
      requestedBy: 'admin-demo',
      userRole: 'admin',
      moduleId: 'compliance',
      scopes: ['admin.read', 'audit.read', 'compliance.review'],
      promptSummary: 'Summarize compliance drift and recommend the next bounded review step.',
      riskLevel: 'high'
    });

    expect(trace.checkpoint.required).toBe(true);
    expect(trace.checkpoint.status).toBe('required');
    expect(trace.decision.status).toBe('pending-review');
    expect(trace.auditEvent.outcome).toBe('blocked');
  });

  it('refuses out-of-scope requests instead of allowing opaque AI execution', () => {
    const trace = recordAiDecision({
      agentId: 'mcp-integration-agent',
      requestedBy: 'admin-demo',
      userRole: 'admin',
      moduleId: 'contracts',
      scopes: ['admin.read', 'contracts.review'],
      promptSummary: 'Auto-negotiate a contract without review.',
      riskLevel: 'medium'
    });

    expect(trace.decision.status).toBe('refused');
    expect(trace.decision.reason).toMatch(/outside the bounded scope/i);
    expect(trace.auditEvent.outcome).toBe('blocked');
  });

  it('boots a safe-by-default MCP provider registry with local test doubles only', () => {
    const providers = getMcpProviderRegistry();

    expect(providers.length).toBeGreaterThan(0);
    expect(providers[0]?.initialized).toBe(false);
    expect(providers[0]?.enabled).toBe(false);
    expect(providers[0]?.tools.length).toBeGreaterThan(0);
  });

  it('keeps the orchestration service manifest and health snapshot aligned', () => {
    const snapshot = getOrchestrationServiceHealth();

    expect(orchestrationServiceManifest.serviceId).toBe(orchestrationServiceRuntimeConfig.serviceId);
    expect(snapshot.serviceId).toBe('orchestration-service');
    expect(snapshot.status).toBe('scaffolded');
    expect(snapshot.moduleIds).toEqual(orchestrationServiceManifest.moduleIds);
  });
});
