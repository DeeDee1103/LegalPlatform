import { existsSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const currentDir = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(currentDir, '..');
const issues = [];

const requiredFiles = [
  'config/package-catalog.json',
  'tests/phase2-operating-model.test.ts',
  'tests/phase2b-intake-matter.test.ts',
  'tests/phase2c-legal-hold.test.ts',
  'workflows/phase2_roadmap.md',
  'workflows/phase2_saas_packaging_pricing.md',
  'workflows/premium_ui_ux_shell.md',
  'workflows/testing_and_validation_phase2.md',
  'workflows/documentation_update_phase2.md',
  'workflows/phase2b_intake_matter_management.md',
  'workflows/phase2c_legal_hold_management.md',
  'agents/pricing-packaging-agent.md',
  'agents/ui-ux-premium-agent.md',
  'agents/database-agent.md',
  'packages/database/src/index.ts',
  'apps/web/src/pages/LegalHoldPage.tsx',
  'apps/web/src/data/legalHoldDemo.ts',
  'docs/architecture/domain-map.md',
  'docs/architecture/database-layer.md',
  'docs/security/rbac-matrix.md',
  'docs/testing/phase2-test-plan.md',
  'docs/legal-domains/README.md'
];

for (const relativePath of requiredFiles) {
  if (!existsSync(resolve(rootDir, relativePath))) {
    issues.push(`Missing Phase 2 scaffold file: ${relativePath}`);
  }
}

const registryPath = resolve(rootDir, 'config/module-registry.json');
const packageCatalogPath = resolve(rootDir, 'config/package-catalog.json');

if (existsSync(registryPath)) {
  const registry = JSON.parse(readFileSync(registryPath, 'utf-8'));
  const requiredModuleIds = [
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
  ];

  for (const moduleId of requiredModuleIds) {
    const moduleConfig = registry.modules.find((entry) => entry.id === moduleId);

    if (!moduleConfig) {
      issues.push(`Module registry is missing a required Phase 2 module: ${moduleId}`);
      continue;
    }

    for (const field of ['domainGroup', 'riskTier', 'minimumTier', 'packageAvailability', 'aiCapabilities']) {
      if (!(field in moduleConfig)) {
        issues.push(`Module ${moduleId} is missing required Phase 2 field: ${field}`);
      }
    }
  }

  const intakeModule = registry.modules.find((entry) => entry.id === 'intake');
  const matterModule = registry.modules.find((entry) => entry.id === 'matter-management');
  const legalHoldModule = registry.modules.find((entry) => entry.id === 'legal-hold');

  if (!intakeModule?.enabled || !matterModule?.enabled || !legalHoldModule?.enabled) {
    issues.push('Phase 2C requires the intake, matter-management, and legal-hold modules to be enabled in the registry.');
  }

  const ediscovery = registry.modules.find((entry) => entry.id === 'ediscovery');
  if (!ediscovery || ediscovery.enabled || ediscovery.visibility.navigation || ediscovery.visibility.routes) {
    issues.push('eDiscovery must remain deferred and hidden by default through Phase 2C.');
  }
}

if (existsSync(packageCatalogPath)) {
  const packageCatalog = JSON.parse(readFileSync(packageCatalogPath, 'utf-8'));
  const tiers = packageCatalog.tiers?.map((entry) => entry.tier) ?? [];

  for (const requiredTier of ['starter', 'professional', 'enterprise']) {
    if (!tiers.includes(requiredTier)) {
      issues.push(`Package catalog is missing tier: ${requiredTier}`);
    }
  }

  if (!packageCatalog.honestyNote) {
    issues.push('Package catalog must include an honesty note marking the pricing scaffold as non-binding.');
  }

  if (!Array.isArray(packageCatalog.addOns) || packageCatalog.addOns.length === 0) {
    issues.push('Package catalog must include at least one add-on scaffold.');
  }
}

if (issues.length > 0) {
  console.error('Phase 2A-2B operating-model validation FAILED:');
  for (const issue of issues) {
    console.error(`  - ${issue}`);
  }
  process.exit(1);
}

console.log('Phase 2A-2C operating-model validation passed: legal domains, SaaS packages, active intake/matter/legal-hold scaffolding, and deferred eDiscovery safeguards are present.');
