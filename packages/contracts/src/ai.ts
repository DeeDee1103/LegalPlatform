import type {
  AuditEvent,
  ModuleId,
  PermissionScope,
  UserRole
} from './index.js';

export const ORCHESTRATION_ROLES = [
  'coordinator',
  'analyzer',
  'reviewer',
  'executor'
] as const;

export type OrchestrationRole = (typeof ORCHESTRATION_ROLES)[number];
export type OrchestrationAgentId =
  | 'ai-orchestration-agent'
  | 'workflow-agent'
  | 'security-agent'
  | 'mcp-integration-agent';
export type AiRiskLevel = 'low' | 'medium' | 'high';
export type AiDecisionStatus = 'scaffolded' | 'pending-review' | 'refused';
export type ReviewStatus = 'not-required' | 'required' | 'approved' | 'revise';
export type McpAuditLevel = 'minimal' | 'standard' | 'verbose';

export interface OrchestrationAgentDefinition {
  agentId: OrchestrationAgentId;
  orchestrationRole: OrchestrationRole;
  allowedModules: ModuleId[];
  refusalRules: string[];
  requiresHumanReview: boolean;
}

export interface AiRequest {
  agentId: OrchestrationAgentId;
  requestedBy: string;
  userRole: UserRole;
  moduleId: ModuleId;
  scopes: PermissionScope[];
  promptSummary: string;
  riskLevel: AiRiskLevel;
  requiresMcp?: boolean;
}

export interface ReviewCheckpoint {
  required: boolean;
  status: ReviewStatus;
  reason: string;
  reviewerRole: 'admin';
}

export interface AiDecision {
  status: AiDecisionStatus;
  reason: string;
  allowedActions: string[];
  requiresMcp: boolean;
}

export interface AiExecutionTrace {
  request: AiRequest;
  checkpoint: ReviewCheckpoint;
  decision: AiDecision;
  auditEvent: AuditEvent;
  timestamp: string;
}

export interface McpProviderConfig {
  providerId: string;
  displayName: string;
  endpoint: string;
  enabled: boolean;
  initialized: boolean;
  tools: string[];
  retryCount: number;
  timeoutMs: number;
  auditLevel: McpAuditLevel;
}
