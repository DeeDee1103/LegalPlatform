import { describe, it, expect } from 'vitest';
import {
  canAccessModule,
  getDashboardModules,
  getEnabledModules,
  getFeatureFlagSummary,
  getNavigationModules,
  getRouteModules,
  isModuleEnabled,
  moduleRegistry
} from '../lib/moduleRegistry.js';

describe('moduleRegistry', () => {
  it('loads registry with expected structure', () => {
    expect(moduleRegistry).toHaveProperty('version');
    expect(moduleRegistry).toHaveProperty('modules');
    expect(Array.isArray(moduleRegistry.modules)).toBe(true);
  });

  it('shell and admin modules are enabled', () => {
    expect(isModuleEnabled('shell')).toBe(true);
    expect(isModuleEnabled('admin')).toBe(true);
  });

  it('non-Phase-2C modules remain disabled by default', () => {
    const disabled = [
      'contracts',
      'compliance',
      'investigations',
      'document-management',
      'case-litigation',
      'spend-billing',
      'collaboration',
      'privacy',
      'records-retention',
      'ediscovery',
      'reporting'
    ] as const;
    for (const id of disabled) {
      expect(isModuleEnabled(id)).toBe(false);
    }
  });

  it('getEnabledModules returns only enabled modules', () => {
    const enabled = getEnabledModules();
    expect(enabled.every((moduleConfig) => moduleConfig.enabled)).toBe(true);
    expect(enabled.map((moduleConfig) => moduleConfig.id)).toEqual([
      'shell',
      'admin',
      'matter-management',
      'intake',
      'legal-hold'
    ]);
  });

  it('getNavigationModules returns only enabled modules for the preview role', () => {
    const navModules = getNavigationModules({ role: 'admin' });
    expect(navModules.every((moduleConfig) => moduleConfig.visibility.navigation)).toBe(true);
    expect(navModules.map((moduleConfig) => moduleConfig.id)).toEqual([
      'shell',
      'admin',
      'matter-management',
      'intake',
      'legal-hold'
    ]);
  });

  it('applies role-aware access rules for user and admin views', () => {
    expect(getNavigationModules({ role: 'user' }).map((moduleConfig) => moduleConfig.id)).toEqual([
      'shell',
      'matter-management',
      'intake'
    ]);
    expect(getDashboardModules({ role: 'user' }).map((moduleConfig) => moduleConfig.id)).toEqual([
      'shell',
      'matter-management',
      'intake'
    ]);
    expect(canAccessModule('admin', 'routes', { role: 'user' })).toBe(false);
    expect(canAccessModule('admin', 'routes', { role: 'admin' })).toBe(true);
  });

  it('getRouteModules returns only route-enabled modules', () => {
    const routeModules = getRouteModules({ role: 'admin' });
    expect(routeModules.every((moduleConfig) => moduleConfig.visibility.routes)).toBe(true);
    expect(routeModules.map((moduleConfig) => moduleConfig.defaultRoute)).toEqual([
      '/',
      '/admin',
      '/matter-management',
      '/intake',
      '/legal-hold'
    ]);
  });

  it('supports controlled preview overrides for scaffolded modules', () => {
    const previewModules = getNavigationModules({
      role: 'admin',
      enableModules: ['contracts']
    });

    expect(previewModules.map((moduleConfig) => moduleConfig.id)).toContain('contracts');
    expect(canAccessModule('contracts', 'routes', {
      role: 'admin',
      enableModules: ['contracts']
    })).toBe(true);
  });

  it('summarizes feature-flag posture for the admin UI', () => {
    expect(getFeatureFlagSummary()).toMatchObject({
      totalModules: 16,
      enabledModules: 5,
      disabledModules: 11,
      previewableModules: 11,
      adminOnlyModules: 9,
      auditTrackedModules: 15,
      premiumModules: 10,
      deferredModules: 1
    });
  });
});
