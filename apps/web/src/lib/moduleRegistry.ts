/**
 * Browser-safe module registry adapter.
 * Imports the authoritative registry JSON at build time via Vite's JSON import.
 * No Node.js fs calls — safe for browser bundles.
 */
import registryData from '../../../../config/module-registry.json';
import rolePermissionsData from '../../../../config/role-permissions.json';
import packageCatalogData from '../../../../config/package-catalog.json';
import type {
  FeatureFlagSummary,
  ModuleAccessOptions,
  ModuleConfig,
  ModuleDomainGroup,
  ModuleId,
  ModuleRegistry,
  ModuleSurface,
  ModuleVisibility,
  PackageCatalog,
  PackagePlan,
  PackageTier,
  PermissionScope,
  RolePermissionMatrix,
  UserRole
} from '../types/module.js';

export const moduleRegistry = registryData as ModuleRegistry;
export const rolePermissionMatrix = rolePermissionsData as RolePermissionMatrix;
export const packageCatalog = packageCatalogData as PackageCatalog;

const PACKAGE_TIER_ORDER: Record<PackageTier, number> = {
  starter: 0,
  professional: 1,
  enterprise: 2
};

const hiddenVisibility: ModuleVisibility = {
  navigation: false,
  routes: false,
  dashboard: false,
  api: false
};

function parseModuleIdList(rawValue: string | undefined): ModuleId[] {
  if (!rawValue) {
    return [];
  }

  return rawValue
    .split(',')
    .map((value) => value.trim())
    .filter((value): value is ModuleId =>
      moduleRegistry.modules.some((moduleConfig) => moduleConfig.id === value)
    );
}

function getOverrideSets(options: ModuleAccessOptions = {}) {
  return {
    enableModules: new Set<ModuleId>([
      ...parseModuleIdList(import.meta.env.VITE_ENABLE_MODULES),
      ...(options.enableModules ?? [])
    ]),
    disableModules: new Set<ModuleId>([
      ...parseModuleIdList(import.meta.env.VITE_DISABLE_MODULES),
      ...(options.disableModules ?? [])
    ])
  };
}

export function getCurrentViewerRole(): UserRole {
  if (typeof window !== 'undefined') {
    const storedRole = window.localStorage.getItem('lp-demo-role');

    if (storedRole === 'guest' || storedRole === 'user' || storedRole === 'admin') {
      return storedRole;
    }
  }

  if (import.meta.env.VITE_PREVIEW_ROLE === 'admin') {
    return 'admin';
  }

  if (import.meta.env.VITE_PREVIEW_ROLE === 'user') {
    return 'user';
  }

  return 'guest';
}

export function getRoleScopes(
  role: UserRole = getCurrentViewerRole()
): PermissionScope[] {
  return [...(rolePermissionMatrix.roles[role]?.scopes ?? [])];
}

export function getModuleById(moduleId: ModuleId): ModuleConfig | undefined {
  return moduleRegistry.modules.find((moduleConfig) => moduleConfig.id === moduleId);
}

export function getPackageByTier(tier: PackageTier): PackagePlan | undefined {
  return packageCatalog.tiers.find((plan) => plan.tier === tier);
}

export function canAccessModuleForTier(moduleId: ModuleId, tier: PackageTier): boolean {
  const moduleConfig = getModuleById(moduleId);

  if (!moduleConfig) {
    return false;
  }

  return PACKAGE_TIER_ORDER[tier] >= PACKAGE_TIER_ORDER[moduleConfig.minimumTier];
}

export function getModulesForTier(tier: PackageTier): ModuleConfig[] {
  return moduleRegistry.modules.filter((moduleConfig) =>
    canAccessModuleForTier(moduleConfig.id, tier)
  );
}

export function getModulesByDomainGroup(domainGroup: ModuleDomainGroup): ModuleConfig[] {
  return moduleRegistry.modules.filter((moduleConfig) => moduleConfig.domainGroup === domainGroup);
}

export function getEffectiveModuleEnabled(
  moduleConfig: ModuleConfig,
  options: ModuleAccessOptions = {}
): boolean {
  const { enableModules, disableModules } = getOverrideSets(options);

  if (moduleConfig.featureFlags.allowEnvironmentOverride) {
    if (disableModules.has(moduleConfig.id)) {
      return false;
    }

    if (enableModules.has(moduleConfig.id)) {
      return true;
    }
  }

  return moduleConfig.enabled;
}

export function getEffectiveVisibility(
  moduleConfig: ModuleConfig,
  options: ModuleAccessOptions = {}
): ModuleVisibility {
  return getEffectiveModuleEnabled(moduleConfig, options)
    ? moduleConfig.visibility
    : hiddenVisibility;
}

export function getEnabledModules(options: ModuleAccessOptions = {}): ModuleConfig[] {
  return moduleRegistry.modules.filter((moduleConfig) =>
    getEffectiveModuleEnabled(moduleConfig, options)
  );
}

export function getModulesForSurface(
  surface: ModuleSurface,
  options: ModuleAccessOptions = {}
): ModuleConfig[] {
  const role = options.role ?? getCurrentViewerRole();

  return moduleRegistry.modules.filter((moduleConfig) => {
    if (!moduleConfig.roles.includes(role)) {
      return false;
    }

    return getEffectiveVisibility(moduleConfig, options)[surface];
  });
}

export function getNavigationModules(options: ModuleAccessOptions = {}): ModuleConfig[] {
  return getModulesForSurface('navigation', options);
}

export function getRouteModules(options: ModuleAccessOptions = {}): ModuleConfig[] {
  return getModulesForSurface('routes', options);
}

export function getDashboardModules(options: ModuleAccessOptions = {}): ModuleConfig[] {
  return getModulesForSurface('dashboard', options);
}

export function isModuleEnabled(
  moduleId: ModuleId,
  options: ModuleAccessOptions = {}
): boolean {
  const moduleConfig = getModuleById(moduleId);
  return moduleConfig ? getEffectiveModuleEnabled(moduleConfig, options) : false;
}

export function canAccessModule(
  moduleId: ModuleId,
  surface: ModuleSurface,
  options: ModuleAccessOptions = {}
): boolean {
  const moduleConfig = getModuleById(moduleId);

  if (!moduleConfig) {
    return false;
  }

  if (!moduleConfig.roles.includes(options.role ?? getCurrentViewerRole())) {
    return false;
  }

  return getEffectiveVisibility(moduleConfig, options)[surface];
}

export function getFeatureFlagSummary(
  options: ModuleAccessOptions = {}
): FeatureFlagSummary {
  const enabledModules = getEnabledModules(options);

  return {
    totalModules: moduleRegistry.modules.length,
    enabledModules: enabledModules.length,
    disabledModules: moduleRegistry.modules.length - enabledModules.length,
    previewableModules: moduleRegistry.modules.filter(
      (moduleConfig) => !getEffectiveModuleEnabled(moduleConfig, options) && moduleConfig.featureFlags.allowEnvironmentOverride
    ).length,
    adminOnlyModules: moduleRegistry.modules.filter(
      (moduleConfig) => moduleConfig.roles.length === 1 && moduleConfig.roles[0] === 'admin'
    ).length,
    auditTrackedModules: moduleRegistry.modules.filter(
      (moduleConfig) => moduleConfig.featureFlags.requiresAudit
    ).length,
    premiumModules: moduleRegistry.modules.filter(
      (moduleConfig) => moduleConfig.minimumTier !== 'starter'
    ).length,
    deferredModules: moduleRegistry.modules.filter(
      (moduleConfig) => moduleConfig.riskTier === 'deferred'
    ).length
  };
}
