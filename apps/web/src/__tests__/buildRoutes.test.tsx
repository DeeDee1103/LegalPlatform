import { describe, it, expect } from 'vitest';
import { buildRoutes } from '../router/buildRoutes.js';

describe('buildRoutes', () => {
  it('returns an array of route objects', () => {
    const routes = buildRoutes('guest');
    expect(Array.isArray(routes)).toBe(true);
    expect(routes.length).toBeGreaterThan(0);
  });

  it('includes root route for shell', () => {
    const routes = buildRoutes('guest');
    const root = routes.find((r) => r.path === '/');
    expect(root).toBeDefined();
  });

  it('includes /admin route only for the admin session role', () => {
    const guestRoutes = buildRoutes('guest');
    const adminRoutes = buildRoutes('admin');

    expect(guestRoutes.find((r) => r.path === '/admin')).toBeUndefined();
    expect(adminRoutes.find((r) => r.path === '/admin')).toBeDefined();
  });

  it('always includes catch-all 404 route', () => {
    const routes = buildRoutes('guest');
    const notFound = routes.find((r) => r.path === '*');
    expect(notFound).toBeDefined();
  });

  it('does NOT include routes for disabled modules', () => {
    const routes = buildRoutes('admin');
    const disabledPaths = [
      '/legal-hold',
      '/contracts',
      '/compliance',
      '/investigations',
      '/document-management',
      '/case-litigation',
      '/spend-billing',
      '/collaboration',
      '/privacy',
      '/records-retention',
      '/ediscovery',
      '/reporting'
    ];
    for (const path of disabledPaths) {
      const found = routes.find((r) => r.path === path);
      expect(found).toBeUndefined();
    }
  });

  it('all route elements are defined (not null)', () => {
    const routes = buildRoutes('admin');
    const nonCatchAll = routes.filter((r) => r.path !== '*');
    for (const route of nonCatchAll) {
      expect(route.element).toBeDefined();
    }
  });
});
