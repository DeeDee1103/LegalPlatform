/**
 * Configuration-driven route builder.
 * Only registers routes for modules that are enabled AND have routes visibility set.
 * Disabled modules produce NO route entry — they cannot be reached by URL.
 */
import type { RouteObject } from 'react-router-dom';
import { getCurrentViewerRole, getRouteModules } from '../lib/moduleRegistry.js';
import { DashboardPage } from '../pages/DashboardPage.js';
import { AdminPage } from '../pages/AdminPage.js';
import { IntakePage } from '../pages/IntakePage.js';
import { LegalHoldPage } from '../pages/LegalHoldPage.js';
import { MatterManagementPage } from '../pages/MatterManagementPage.js';
import { NotFoundPage } from '../pages/NotFoundPage.js';
import type { ModuleId, UserRole } from '../types/module.js';

type PageComponent = () => JSX.Element;

const MODULE_PAGES: Partial<Record<ModuleId, PageComponent>> = {
  shell: DashboardPage,
  admin: AdminPage,
  'matter-management': MatterManagementPage,
  intake: IntakePage,
  'legal-hold': LegalHoldPage
};

export function buildRoutes(role: UserRole = getCurrentViewerRole()): RouteObject[] {
  const enabledRouteModules = getRouteModules({ role });
  const routes: RouteObject[] = [];

  for (const mod of enabledRouteModules) {
    const Page = MODULE_PAGES[mod.id];
    if (!Page) {
      continue;
    }

    routes.push({ path: mod.defaultRoute, element: <Page /> });
  }

  routes.push({ path: '*', element: <NotFoundPage /> });

  return routes;
}
