export type ModuleId =
  | 'shell'
  | 'admin'
  | 'matter-management'
  | 'intake'
  | 'legal-hold'
  | 'contracts'
  | 'compliance'
  | 'investigations'
  | 'document-management'
  | 'case-litigation'
  | 'spend-billing'
  | 'collaboration'
  | 'privacy'
  | 'records-retention'
  | 'reporting'
  | 'ediscovery';

export type ModuleSurface = 'navigation' | 'routes' | 'dashboard' | 'api';
export type ModuleDomainGroup =
  | 'platform'
  | 'intake-matter'
  | 'legal-hold'
  | 'contracts'
  | 'compliance'
  | 'investigations'
  | 'documents-knowledge'
  | 'case-litigation'
  | 'spend-billing'
  | 'collaboration'
  | 'privacy'
  | 'records-retention'
  | 'reporting-analytics'
  | 'ediscovery';
export type ModuleRiskTier = 'core' | 'sensitive' | 'privileged' | 'deferred';
export type PackageTier = 'starter' | 'professional' | 'enterprise';
export type AiCapabilityKey =
  | 'classification'
  | 'prioritization'
  | 'duplicate-detection'
  | 'summarization'
  | 'clause-analysis'
  | 'risk-scoring'
  | 'semantic-search'
  | 'recommendation';
export type UserRole = 'guest' | 'user' | 'admin';
export type PermissionScope =
  | 'shell.read'
  | 'dashboard.read'
  | 'admin.read'
  | 'registry.read'
  | 'audit.read'
  | 'gateway.health.read'
  | 'session.manage'
  | 'pricing.read'
  | 'pricing.manage'
  | 'packages.read'
  | 'packages.manage'
  | 'tenant.manage'
  | 'matter.write'
  | 'contracts.review'
  | 'legal-hold.manage'
  | 'compliance.review'
  | 'privacy.manage'
  | 'investigations.manage'
  | 'records.manage'
  | 'billing.review'
  | 'collaboration.manage'
  | 'reporting.read';
export type ModuleLifecycle = 'foundation' | 'scaffolded' | 'pilot' | 'ga';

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

export interface RolePermissionDefinition {
  allowedModules: ModuleId[];
  scopes: PermissionScope[];
}

export interface RolePermissionMatrix {
  version: number;
  description: string;
  roles: Record<UserRole, RolePermissionDefinition>;
}
