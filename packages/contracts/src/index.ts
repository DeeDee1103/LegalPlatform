export const MODULE_IDS = [
  'shell',
  'admin',
  'matter-management',
  'intake',
  'legal-hold',
  'contracts',
  'compliance',
  'investigations',
  'document-management',
  'case-litigation',
  'spend-billing',
  'collaboration',
  'privacy',
  'records-retention',
  'reporting',
  'ediscovery'
] as const;

export const MODULE_SURFACES = ['navigation', 'routes', 'dashboard', 'api'] as const;
export const MODULE_DOMAIN_GROUPS = [
  'platform',
  'intake-matter',
  'legal-hold',
  'contracts',
  'compliance',
  'investigations',
  'documents-knowledge',
  'case-litigation',
  'spend-billing',
  'collaboration',
  'privacy',
  'records-retention',
  'reporting-analytics',
  'ediscovery'
] as const;
export const MODULE_RISK_TIERS = ['core', 'sensitive', 'privileged', 'deferred'] as const;
export const PACKAGE_TIERS = ['starter', 'professional', 'enterprise'] as const;
export const AI_CAPABILITY_KEYS = [
  'classification',
  'prioritization',
  'duplicate-detection',
  'summarization',
  'clause-analysis',
  'risk-scoring',
  'semantic-search',
  'recommendation'
] as const;

export type ModuleId = (typeof MODULE_IDS)[number];
export type ModuleSurface = (typeof MODULE_SURFACES)[number];
export type ModuleDomainGroup = (typeof MODULE_DOMAIN_GROUPS)[number];
export type ModuleRiskTier = (typeof MODULE_RISK_TIERS)[number];
export type PackageTier = (typeof PACKAGE_TIERS)[number];
export type AiCapabilityKey = (typeof AI_CAPABILITY_KEYS)[number];
export type UserRole = 'guest' | 'user' | 'admin';
export type ModuleLifecycle = 'foundation' | 'scaffolded' | 'pilot' | 'ga';
export const PERMISSION_SCOPES = [
  'shell.read',
  'dashboard.read',
  'admin.read',
  'registry.read',
  'audit.read',
  'gateway.health.read',
  'session.manage',
  'pricing.read',
  'pricing.manage',
  'packages.read',
  'packages.manage',
  'tenant.manage',
  'matter.write',
  'contracts.review',
  'legal-hold.manage',
  'compliance.review',
  'privacy.manage',
  'investigations.manage',
  'records.manage',
  'billing.review',
  'collaboration.manage',
  'reporting.read'
] as const;
export type PermissionScope = (typeof PERMISSION_SCOPES)[number];

export interface AuthenticatedUser {
  userId: string;
  role: UserRole;
  email: string;
  authSource: 'demo-token' | 'env-token' | 'session-token';
  scopes: PermissionScope[];
  tenantId?: string;
  tokenId?: string;
  expiresAt?: string;
}

export interface ModuleVisibility {
  navigation: boolean;
  routes: boolean;
  dashboard: boolean;
  api: boolean;
}

export interface ModuleFeatureFlags {
  lifecycle: ModuleLifecycle;
  allowEnvironmentOverride: boolean;
  requiresAudit: boolean;
  requiresAiReview: boolean;
  requiresMcp: boolean;
}

export interface ModuleConfig {
  id: ModuleId;
  displayName: string;
  description: string;
  enabled: boolean;
  defaultRoute: string;
  visibility: ModuleVisibility;
  roles: UserRole[];
  featureFlags: ModuleFeatureFlags;
  domainGroup: ModuleDomainGroup;
  riskTier: ModuleRiskTier;
  minimumTier: PackageTier;
  packageAvailability: PackageTier[];
  aiCapabilities: AiCapabilityKey[];
}

export interface ModuleAccessOptions {
  role?: UserRole;
  enableModules?: ModuleId[];
  disableModules?: ModuleId[];
}

export interface ModuleRegistry {
  version: number;
  description: string;
  modules: ModuleConfig[];
}

export interface FeatureFlagSummary {
  totalModules: number;
  enabledModules: number;
  disabledModules: number;
  previewableModules: number;
  adminOnlyModules: number;
  auditTrackedModules: number;
  premiumModules: number;
  deferredModules: number;
}

export interface RolePermissionDefinition {
  allowedModules: ModuleId[];
  scopes: PermissionScope[];
}

export interface RolePermissionMatrix {
  version: number;
  description: string;
  roles: Record<UserRole, RolePermissionDefinition>;
}

export interface PackagePlan {
  tier: PackageTier;
  displayName: string;
  description: string;
  audience: string;
  basePriceUsdMonthly: number | null;
  includedModules: ModuleId[];
  status: 'available' | 'pilot' | 'planned';
  futureHooks: string[];
}

export interface PackageAddOn {
  id: string;
  displayName: string;
  description: string;
  moduleIds: ModuleId[];
  availableFor: PackageTier[];
  priceUsdMonthly: number | null;
  status: 'available' | 'pilot' | 'planned';
}

export interface PackageCatalog {
  version: number;
  description: string;
  honestyNote: string;
  basePlatform: {
    displayName: string;
    description: string;
    basePriceUsdMonthly: number | null;
    includedModules: ModuleId[];
  };
  tiers: PackagePlan[];
  addOns: PackageAddOn[];
}

export interface TenantProvisioning {
  tenantId: string;
  displayName: string;
  tier: PackageTier;
  enabledModules: ModuleId[];
  active: boolean;
  createdAt: string;
  renewalModel: 'monthly' | 'annual' | 'custom';
}

export type MatterPriority = 'low' | 'medium' | 'high' | 'urgent';
export type MatterStatus = 'open' | 'active' | 'in-review' | 'closed';
export type IntakeStatus = 'new' | 'triaged' | 'in-review' | 'converted';

export interface MatterRecord {
  id: string;
  title: string;
  client: string;
  owner: string;
  status: MatterStatus;
  priority: MatterPriority;
  openedAt: string;
  moduleId: 'matter-management';
}

export interface IntakeRequest {
  id: string;
  requestor: string;
  title: string;
  status: IntakeStatus;
  priority: MatterPriority;
  submittedAt: string;
  targetModule: Exclude<ModuleId, 'shell' | 'admin'>;
}

export interface MatterWorkspaceSummary {
  openMatterCount: number;
  openIntakeCount: number;
  urgentIntakeCount: number;
  activeHighPriorityMatters: number;
  databaseDriver: 'scaffolded-memory' | 'postgresql';
}

export type LegalHoldStatus = 'draft' | 'active' | 'released';

export interface LegalHoldRecord {
  id: string;
  matterId: string;
  name: string;
  owner: string;
  status: LegalHoldStatus;
  custodians: number;
  pendingAcknowledgements: number;
  approvalRequired: boolean;
}

export interface LegalHoldSummary {
  activeHoldCount: number;
  pendingAcknowledgementCount: number;
  approvalRequiredCount: number;
  releasedHoldCount: number;
}

export interface SessionTokenClaims {
  sub: string;
  role: UserRole;
  email: string;
  tenantId?: string;
  scopes: PermissionScope[];
  iat: number;
  exp: number;
  jti: string;
  iss: string;
}

export const SERVICE_IDS = [
  'api-gateway',
  'matter-service',
  'document-service',
  'compliance-service',
  'audit-service',
  'orchestration-service'
] as const;

export type ServiceId = (typeof SERVICE_IDS)[number];
export type RuntimeEnvironment = 'development' | 'test' | 'staging' | 'production';
export type ServiceStatus = 'scaffolded' | 'healthy' | 'degraded' | 'disabled';
export type DependencyKind = 'internal' | 'package';
export type AuditEventOutcome = 'scaffolded' | 'allowed' | 'blocked';

export interface ServiceDependency {
  id: ServiceId | 'config' | 'contracts' | 'env' | 'auth' | 'middleware' | 'database';
  kind: DependencyKind;
  required: boolean;
}

export interface ServiceRuntimeConfig {
  serviceId: ServiceId;
  environment: RuntimeEnvironment;
  port: number;
  basePath: string;
  healthPath: string;
  auditLogLevel: string;
}

export interface ServiceManifest {
  serviceId: ServiceId;
  displayName: string;
  description: string;
  moduleIds: ModuleId[];
  defaultPort: number;
  basePath: string;
  healthPath: string;
  status: ServiceStatus;
  ownerAgent: string;
  dependencies: ServiceDependency[];
}

export interface ServiceHealthSnapshot {
  serviceId: ServiceId;
  status: ServiceStatus;
  environment: RuntimeEnvironment;
  timestamp: string;
  moduleIds: ModuleId[];
  version: string;
}

export interface AuditEvent {
  serviceId: ServiceId;
  action: string;
  outcome: AuditEventOutcome;
  timestamp: string;
  moduleId?: ModuleId;
  userId?: string;
  tenantId?: string;
  grantedBy?: string;
  grantedScopes?: PermissionScope[];
  details: Record<string, string | number | boolean | null>;
}

export interface GatewayRouteDefinition {
  moduleId: ModuleId;
  serviceId: ServiceId;
  routePrefix: string;
  methods: Array<'GET' | 'POST' | 'PUT' | 'DELETE'>;
  requiresRole: UserRole[];
  requiredScopes: PermissionScope[];
  enabled: boolean;
}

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
