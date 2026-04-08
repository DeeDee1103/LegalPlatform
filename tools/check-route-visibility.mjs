/**
 * Tool: check-route-visibility
 *
 * Validates that route registration is driven by the registry helper and that
 * disabled modules cannot leak through hard-coded path entries.
 */
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const currentDir = dirname(fileURLToPath(import.meta.url));
const root = resolve(currentDir, '..');
const registryPath = resolve(root, 'config/module-registry.json');
const routerPath = resolve(root, 'apps/web/src/router/buildRoutes.tsx');

const registry = JSON.parse(readFileSync(registryPath, 'utf-8'));
const routerSource = readFileSync(routerPath, 'utf-8');

const issues = [];

if (!routerSource.includes('getRouteModules')) {
  issues.push('FAIL: buildRoutes.tsx must call getRouteModules() to respect feature flags.');
}

if (!routerSource.includes('mod.defaultRoute')) {
  issues.push('FAIL: buildRoutes.tsx must use the registry-provided defaultRoute values.');
}

const disabledRoutes = registry.modules
  .filter((moduleConfig) => !moduleConfig.enabled)
  .map((moduleConfig) => moduleConfig.defaultRoute);

for (const routePath of disabledRoutes) {
  const escapedRoute = routePath.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const pattern = new RegExp(`['"\`]${escapedRoute}['"\`]`);

  if (pattern.test(routerSource)) {
    issues.push(`FAIL: Disabled module route literal "${routePath}" found in buildRoutes.tsx`);
  }
}

const enabledRouteable = registry.modules.filter(
  (moduleConfig) => moduleConfig.enabled && moduleConfig.visibility.routes
);
const modulePageBlock = routerSource.match(/MODULE_PAGES[^=]*=\s*\{([^}]+)\}/s);
if (modulePageBlock) {
  for (const moduleConfig of enabledRouteable) {
    const block = modulePageBlock[1];
    const hasQuoted = block.includes(`'${moduleConfig.id}'`) || block.includes(`"${moduleConfig.id}"`);
    const hasUnquoted = new RegExp(`\\b${moduleConfig.id}\\s*:`).test(block);
    if (!hasQuoted && !hasUnquoted) {
      issues.push(
        `WARN: Enabled module "${moduleConfig.id}" with routes=true has no page in MODULE_PAGES`
      );
    }
  }
}

if (issues.length > 0) {
  console.error('Route visibility check FAILED:');
  for (const issue of issues) {
    console.error(`  ${issue}`);
  }
  process.exit(1);
}

console.log('Route visibility check passed: feature-flagged routes stay registry-driven and disabled modules do not leak.');
