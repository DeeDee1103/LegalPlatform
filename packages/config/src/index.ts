import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  type FeatureFlagSummary,
  type ModuleAccessOptions,
  type ModuleConfig,
  type ModuleDomainGroup,
  type ModuleId,
  type ModuleRegistry,
  type ModuleSurface,
  type ModuleVisibility,
  type PackageCatalog,
  type PackagePlan,
  type PackageTier
} from '../../contracts/src/index.js';
import { parseModuleOverrideList } from '../../env/src/index.js';

const currentDir = dirname(fileURLToPath(import.meta.url));
const registryPath = join(currentDir, '../../../config/module-registry.json');
const packageCatalogPath = join(currentDir, '../../../config/package-catalog.json');
const hiddenVisibility: ModuleVisibility = {
  navigation: false,
  routes: false,
  dashboard: false,
  api: false
};

export const moduleRegistry = JSON.parse(
  readFileSync(registryPath, 'utf-8')
) as ModuleRegistry;

export const packageCatalog = JSON.parse(
  readFileSync(packageCatalogPath, 'utf-8')
) as PackageCatalog;

const PACKAGE_TIER_ORDER: Record<PackageTier, number> = {
  starter: 0,
  professional: 1,
  enterprise: 2
};

function getOverrideSets(options: ModuleAccessOptions = {}) {
  return {
    enableModules: new Set<ModuleId>([
      ...parseModuleOverrideList(process.env.LP_ENABLE_MODULES),
      ...(options.enableModules ?? [])
    ]),
    disableModules: new Set<ModuleId>([
      ...parseModuleOverrideList(process.env.LP_DISABLE_MODULES),
      ...(options.disableModules ?? [])
    ])
  };
}

export function getModuleById(moduleId: ModuleId): ModuleConfig | undefined {
  return moduleRegistry.modules.find((moduleConfig) => moduleConfig.id === moduleId);
}

export function getPackageByTier(tier: PackageTier): PackagePlan | undefined {
  return packageCatalog.tiers.find((plan) => plan.tier === tier);
}

export function canAccessModuleForTier(
  moduleId: ModuleId,
  tier: PackageTier
): boolean {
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

export function isModuleEnabled(
  moduleId: ModuleId,
  options: ModuleAccessOptions = {}
): boolean {
  const moduleConfig = getModuleById(moduleId);
  return moduleConfig ? getEffectiveModuleEnabled(moduleConfig, options) : false;
}

export function getModulesForSurface(
  surface: ModuleSurface,
  options: ModuleAccessOptions = {}
): ModuleConfig[] {
  const requestedRole = options.role;

  return moduleRegistry.modules.filter((moduleConfig) => {
    if (requestedRole && !moduleConfig.roles.includes(requestedRole)) {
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

export function getApiEnabledModules(options: ModuleAccessOptions = {}): ModuleConfig[] {
  return getModulesForSurface('api', options);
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

  if (options.role && !moduleConfig.roles.includes(options.role)) {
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
