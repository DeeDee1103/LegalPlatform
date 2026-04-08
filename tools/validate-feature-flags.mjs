import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const currentDir = dirname(fileURLToPath(import.meta.url));
const registryPath = resolve(currentDir, '../config/module-registry.json');
const registry = JSON.parse(readFileSync(registryPath, 'utf-8'));

if (!Array.isArray(registry.modules)) {
  console.error('module-registry.json must contain a modules array.');
  process.exit(1);
}

const moduleIds = new Set();
let enabledCount = 0;

for (const moduleConfig of registry.modules) {
  if (moduleIds.has(moduleConfig.id)) {
    console.error(`Duplicate module id found: ${moduleConfig.id}`);
    process.exit(1);
  }

  moduleIds.add(moduleConfig.id);

  if (typeof moduleConfig.description !== 'string' || moduleConfig.description.trim().length === 0) {
    console.error(`Module ${moduleConfig.id} must include a non-empty description.`);
    process.exit(1);
  }

  if (typeof moduleConfig.defaultRoute !== 'string' || !moduleConfig.defaultRoute.startsWith('/')) {
    console.error(`Module ${moduleConfig.id} must declare a defaultRoute that starts with "/".`);
    process.exit(1);
  }

  if (!Array.isArray(moduleConfig.roles) || moduleConfig.roles.length === 0) {
    console.error(`Module ${moduleConfig.id} must declare at least one role.`);
    process.exit(1);
  }

  if (!moduleConfig.featureFlags || typeof moduleConfig.featureFlags.allowEnvironmentOverride !== 'boolean') {
    console.error(`Module ${moduleConfig.id} must declare featureFlags metadata.`);
    process.exit(1);
  }

  const visibilityValues = Object.values(moduleConfig.visibility ?? {});
  if (visibilityValues.length !== 4 || visibilityValues.some((flag) => typeof flag !== 'boolean')) {
    console.error(`Module ${moduleConfig.id} must declare boolean navigation/routes/dashboard/api visibility values.`);
    process.exit(1);
  }

  if (moduleConfig.visibility.routes && !moduleConfig.defaultRoute.startsWith('/')) {
    console.error(`Module ${moduleConfig.id} has routes enabled but no valid defaultRoute.`);
    process.exit(1);
  }

  if (moduleConfig.enabled) {
    enabledCount += 1;
  }
}

for (const requiredModule of ['shell', 'admin']) {
  const requiredConfig = registry.modules.find((moduleConfig) => moduleConfig.id === requiredModule);

  if (!requiredConfig) {
    console.error(`Required module is missing from the registry: ${requiredModule}`);
    process.exit(1);
  }

  if (!requiredConfig.enabled) {
    console.error(`Required module must remain enabled in Section C: ${requiredModule}`);
    process.exit(1);
  }
}

const shellModule = registry.modules.find((moduleConfig) => moduleConfig.id === 'shell');
const adminModule = registry.modules.find((moduleConfig) => moduleConfig.id === 'admin');

if (shellModule?.defaultRoute !== '/') {
  console.error('The shell module must use the root route "/".');
  process.exit(1);
}

if (adminModule?.defaultRoute !== '/admin') {
  console.error('The admin module must use the route "/admin".');
  process.exit(1);
}

console.log(`Module registry validation passed. ${enabledCount} enabled / ${registry.modules.length} total modules.`);
