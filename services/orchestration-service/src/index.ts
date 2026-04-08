import type {
  AiExecutionTrace,
  AiRequest,
  AuditEvent,
  ModuleId,
  OrchestrationAgentDefinition,
  PermissionScope,
  ReviewCheckpoint,
  ServiceHealthSnapshot,
  ServiceManifest
} from '../../../packages/contracts/src/index.js';
import { createServiceRuntimeConfig } from '../../../packages/env/src/index.js';
import { storeAuditEvent } from '../../audit-service/src/index.js';
import {
  getMcpProviderCatalog as getMcpProviderCatalogFromRegistry,
  getMcpProviderHealth as getMcpProviderHealthFromRegistry,
  getMcpProviderRegistry,
  requestToolViaProvider as requestToolViaProviderFromRegistry,
  selectMcpProviderForTool as selectMcpProviderForToolFromRegistry
} from './mcp-registry.js';
import type { McpToolRequest, McpToolResult } from './provider.js';

const REGISTERED_AGENTS: OrchestrationAgentDefinition[] = [
  {
    agentId: 'ai-orchestration-agent',
    orchestrationRole: 'coordinator',
    allowedModules: ['shell', 'admin', 'contracts', 'compliance'],
    refusalRules: [
      'refuse unreviewed legal-risk actions',
      'refuse opaque business-critical execution',
      'require visible trace output'
    ],
    requiresHumanReview: true
  },
  {
    agentId: 'workflow-agent',
    orchestrationRole: 'analyzer',
    allowedModules: ['shell', 'matter-management', 'contracts', 'compliance'],
    refusalRules: [
      'refuse to bypass the active workflow',
      'refuse undocumented automation handoffs'
    ],
    requiresHumanReview: false
  },
  {
    agentId: 'security-agent',
    orchestrationRole: 'reviewer',
    allowedModules: ['admin', 'compliance', 'investigations', 'ediscovery'],
    refusalRules: [
      'refuse weakened controls without evidence',
      'refuse privilege escalation without audit'
    ],
    requiresHumanReview: true
  },
  {
    agentId: 'mcp-integration-agent',
    orchestrationRole: 'executor',
    allowedModules: ['admin'],
    refusalRules: [
      'refuse live provider enablement before a later reviewed section',
      'refuse unbounded tool execution'
    ],
    requiresHumanReview: true
  }
];

const REVIEW_REQUIRED_MODULES: ModuleId[] = [
  'contracts',
  'compliance',
  'investigations',
  'ediscovery'
];

const MODULE_SCOPE_REQUIREMENTS: Record<ModuleId, PermissionScope[]> = {
  shell: ['shell.read'],
  admin: ['admin.read', 'registry.read'],
  'matter-management': ['dashboard.read'],
  intake: ['dashboard.read'],
  'legal-hold': ['dashboard.read'],
  contracts: ['admin.read'],
  compliance: ['audit.read'],
  investigations: ['audit.read'],
  'document-management': ['dashboard.read'],
  'case-litigation': ['audit.read'],
  'spend-billing': ['billing.review'],
  collaboration: ['shell.read'],
  privacy: ['privacy.manage'],
  'records-retention': ['records.manage'],
  reporting: ['audit.read'],
  ediscovery: ['audit.read']
};

export const orchestrationServiceRuntimeConfig = createServiceRuntimeConfig(
  'orchestration-service',
  {
    port: 4105,
    basePath: '/api/orchestration'
  }
);

export const orchestrationServiceManifest: ServiceManifest = {
  serviceId: 'orchestration-service',
  displayName: 'AI Orchestration Service',
  description:
    'Section I-J scaffold for bounded AI coordination, review checkpoints, safe-by-default MCP provider registration, and deterministic local provider invocation.',
  moduleIds: ['admin'],
  defaultPort: 4105,
  basePath: orchestrationServiceRuntimeConfig.basePath,
  healthPath: orchestrationServiceRuntimeConfig.healthPath,
  status: 'scaffolded',
  ownerAgent: 'ai-orchestration-agent',
  dependencies: [
    { id: 'audit-service', kind: 'internal', required: true },
    { id: 'auth', kind: 'package', required: true },
    { id: 'contracts', kind: 'package', required: true },
    { id: 'env', kind: 'package', required: true }
  ]
};

export function getRegisteredAgents(): OrchestrationAgentDefinition[] {
  return [...REGISTERED_AGENTS];
}

export function getOrchestrationPolicy() {
  const providerRegistry = getMcpProviderRegistry();

  return {
    reviewRequiredModules: [...REVIEW_REQUIRED_MODULES],
    reviewRequiredRiskLevels: ['high'] as const,
    providerCount: providerRegistry.length,
    localProviderOnly: providerRegistry.every((provider) =>
      provider.endpoint.startsWith('local://')
    ),
    invocationMode: 'local-test-double-only' as const
  };
}

export function getMcpProviderCatalog() {
  return getMcpProviderCatalogFromRegistry();
}

export function selectMcpProviderForTool(toolName: string) {
  return selectMcpProviderForToolFromRegistry(toolName);
}

export function getMcpProviderHealth(providerId: string) {
  return getMcpProviderHealthFromRegistry(providerId);
}

export async function requestToolViaProvider(
  providerId: string,
  request: McpToolRequest
): Promise<McpToolResult> {
  const result = await requestToolViaProviderFromRegistry(providerId, request);

  storeAuditEvent({
    serviceId: 'orchestration-service',
    action: 'mcp-tool-request',
    outcome: result.ok ? 'allowed' : 'blocked',
    timestamp: new Date().toISOString(),
    userId: request.requestedBy,
    details: {
      providerId,
      toolName: request.toolName,
      status: result.status,
      attempts: result.attempts,
      providerCount: getMcpProviderRegistry().length
    }
  });

  return result;
}

export function getOrchestrationServiceHealth(): ServiceHealthSnapshot {
  return {
    serviceId: 'orchestration-service',
    status: 'scaffolded',
    environment: orchestrationServiceRuntimeConfig.environment,
    timestamp: new Date().toISOString(),
    moduleIds: orchestrationServiceManifest.moduleIds,
    version: '0.1.0'
  };
}

export function recordOrchestrationAuditEvent(
  action: string,
  details: AuditEvent['details'] = {}
): AuditEvent {
  return storeAuditEvent({
    serviceId: 'orchestration-service',
    action,
    outcome: 'scaffolded',
    timestamp: new Date().toISOString(),
    details: {
      basePath: orchestrationServiceRuntimeConfig.basePath,
      auditLogLevel: orchestrationServiceRuntimeConfig.auditLogLevel,
      providerCount: getMcpProviderRegistry().length,
      ...details
    }
  }).event;
}

function createReviewCheckpoint(request: AiRequest): ReviewCheckpoint {
  const requiresReview =
    request.riskLevel === 'high' ||
    REVIEW_REQUIRED_MODULES.includes(request.moduleId) ||
    Boolean(request.requiresMcp);

  return requiresReview
    ? {
        required: true,
        status: 'required',
        reason:
          'This module or request risk level requires an explicit human checkpoint before any AI-assisted action can proceed.',
        reviewerRole: 'admin'
      }
    : {
        required: false,
        status: 'not-required',
        reason: 'No mandatory human checkpoint was triggered for this bounded orchestration trace.',
        reviewerRole: 'admin'
      };
}

export function recordAiDecision(request: AiRequest): AiExecutionTrace {
  const agent = REGISTERED_AGENTS.find((candidate) => candidate.agentId === request.agentId);
  const checkpoint = createReviewCheckpoint(request);
  const requiredScopes = MODULE_SCOPE_REQUIREMENTS[request.moduleId];

  let status: AiExecutionTrace['decision']['status'] = 'scaffolded';
  let reason =
    'The orchestration request is bounded, traceable, and still deferred to human-reviewed execution in later sections.';

  if (!agent) {
    status = 'refused';
    reason = 'The requested orchestration agent is not registered in the bounded Section I catalog.';
  } else if (!agent.allowedModules.includes(request.moduleId)) {
    status = 'refused';
    reason = 'The requested module is outside the bounded scope for this orchestration agent.';
  } else if (requiredScopes.some((scope) => !request.scopes.includes(scope))) {
    status = 'refused';
    reason = 'The request is missing the minimum permission scopes for this module.';
  } else if (checkpoint.required) {
    status = 'pending-review';
    reason = 'A human review checkpoint is required before this AI-assisted action can proceed.';
  }

  const decision = {
    status,
    reason,
    allowedActions:
      status === 'refused'
        ? ['document', 'defer']
        : checkpoint.required
          ? ['summarize', 'route-for-review']
          : ['summarize', 'prepare-context'],
    requiresMcp: Boolean(request.requiresMcp)
  };

  const auditEvent = storeAuditEvent({
    serviceId: 'orchestration-service',
    action: 'ai-orchestration-decision',
    outcome: status === 'scaffolded' ? 'scaffolded' : 'blocked',
    timestamp: new Date().toISOString(),
    moduleId: request.moduleId,
    userId: request.requestedBy,
    grantedBy: agent?.agentId ?? 'unregistered-agent',
    grantedScopes: request.scopes,
    details: {
      agentId: request.agentId,
      orchestrationRole: agent?.orchestrationRole ?? 'unregistered',
      promptSummary: request.promptSummary.slice(0, 120),
      reviewStatus: checkpoint.status,
      riskLevel: request.riskLevel,
      requiresMcp: Boolean(request.requiresMcp),
      providerCount: getMcpProviderRegistry().length
    }
  }).event;

  return {
    request,
    checkpoint,
    decision,
    auditEvent,
    timestamp: new Date().toISOString()
  };
}
