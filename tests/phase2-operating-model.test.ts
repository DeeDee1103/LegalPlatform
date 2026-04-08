import { describe, expect, it } from '../apps/web/node_modules/vitest/dist/index.js';

import {
  canAccessModuleForTier,
  getModuleById,
  getModulesByDomainGroup,
  getModulesForTier,
  packageCatalog
} from '../packages/config/src/index.js';

describe('Phase 2A operating model scaffold', () => {
  it('exposes the starter, professional, and enterprise package plans', () => {
    expect(packageCatalog.tiers.map((plan) => plan.tier)).toEqual([
      'starter',
      'professional',
      'enterprise'
    ]);
    expect(packageCatalog.addOns.length).toBeGreaterThan(0);
  });

  it('applies tier gates to premium modules', () => {
    expect(canAccessModuleForTier('contracts', 'starter')).toBe(false);
    expect(canAccessModuleForTier('contracts', 'professional')).toBe(true);
    expect(canAccessModuleForTier('investigations', 'professional')).toBe(false);
    expect(canAccessModuleForTier('investigations', 'enterprise')).toBe(true);

    expect(getModulesForTier('starter').some((moduleConfig) => moduleConfig.id === 'contracts')).toBe(false);
    expect(getModulesForTier('enterprise').some((moduleConfig) => moduleConfig.id === 'privacy')).toBe(true);
  });

  it('marks eDiscovery as deferred and groups intake modules correctly', () => {
    const ediscoveryModule = getModuleById('ediscovery');

    expect(ediscoveryModule).toMatchObject({
      riskTier: 'deferred',
      minimumTier: 'enterprise',
      visibility: {
        navigation: false,
        routes: false,
        dashboard: false,
        api: false
      }
    });

    expect(getModulesByDomainGroup('intake-matter').map((moduleConfig) => moduleConfig.id)).toEqual(
      expect.arrayContaining(['intake', 'matter-management'])
    );
  });
});
