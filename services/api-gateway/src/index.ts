import { getApiEnabledModules } from '../../../packages/config/src/index.js';
import { createServiceRuntimeConfig } from '../../../packages/env/src/index.js';
import type {
  AuditEvent,
  GatewayRouteDefinition,
  ModuleId,
  PermissionScope,
  ServiceHealthSnapshot,
  ServiceId,
  ServiceManifest,
  UserRole
} from '../../../packages/contracts/src/index.js';
import { auditServiceManifest, storeAuditEvent } from '../../audit-service/src/index.js';
import { complianceServiceManifest } from '../../compliance-service/src/index.js';
import { documentServiceManifest } from '../../document-service/src/index.js';
import { matterServiceManifest } from '../../matter-service/src/index.js';
import { orchestrationServiceManifest } from '../../orchestration-service/src/index.js';

export const gatewayRuntimeConfig = createServiceRuntimeConfig('api-gateway', {
  port: 4000,
  basePath: '/api'
});

export const apiGatewayManifest: ServiceManifest = {
  serviceId: 'api-gateway',
  displayName: 'API Gateway',
  description: 'Section E-H BFF scaffold with health, registry-driven routes, auth/authz baseline enforcement, and auditable access hooks.',
  moduleIds: ['shell', 'admin'],
  defaultPort: 4000,
  basePath: gatewayRuntimeConfig.basePath,
  healthPath: gatewayRuntimeConfig.healthPath,
  status: 'scaffolded',
  ownerAgent: 'backend-platform-agent',
  dependencies: [
    { id: 'config', kind: 'package', required: true },
    { id: 'contracts', kind: 'package', required: true },
    { id: 'env', kind: 'package', required: true },
    { id: 'auth', kind: 'package', required: true },
    { id: 'middleware', kind: 'package', required: true },
    { id: 'matter-service', kind: 'internal', required: false },
    { id: 'document-service', kind: 'internal', required: false },
    { id: 'compliance-service', kind: 'internal', required: false },
    { id: 'audit-service', kind: 'internal', required: true },
    { id: 'orchestration-service', kind: 'internal', required: false }
  ]
};

const SERVICE_CATALOG: ServiceManifest[] = [
  apiGatewayManifest,
  matterServiceManifest,
  documentServiceManifest,
  complianceServiceManifest,
  auditServiceManifest,
  orchestrationServiceManifest
];

// Planned backend ownership map for future gateway routing.
// Actual exposure is still filtered by getApiEnabledModules() and module visibility.
const MODULE_SERVICE_MAP: Record<ModuleId, ServiceId> = {
  shell: 'api-gateway',
  admin: 'audit-service',
  'matter-management': 'matter-service',
  intake: 'matter-service',
  'legal-hold': 'matter-service',
  contracts: 'document-service',
  compliance: 'compliance-service',
  investigations: 'compliance-service',
  'document-management': 'document-service',
  'case-litigation': 'matter-service',
  'spend-billing': 'matter-service',
  collaboration: 'document-service',
  privacy: 'compliance-service',
  'records-retention': 'compliance-service',
  reporting: 'compliance-service',
  ediscovery: 'document-service'
};

const MODULE_SCOPE_MAP: Record<ModuleId, PermissionScope[]> = {
  shell: ['shell.read', 'dashboard.read'],
  admin: ['admin.read', 'registry.read'],
  'matter-management': ['shell.read'],
  intake: ['shell.read'],
  'legal-hold': ['shell.read'],
  contracts: ['shell.read'],
  compliance: ['shell.read'],
  investigations: ['audit.read'],
  'document-management': ['shell.read'],
  'case-litigation': ['audit.read'],
  'spend-billing': ['billing.review'],
  collaboration: ['shell.read'],
  privacy: ['privacy.manage'],
  'records-retention': ['records.manage'],
  reporting: ['audit.read'],
  ediscovery: ['audit.read']
};

export function getRegisteredServices(): ServiceManifest[] {
  return [...SERVICE_CATALOG];
}

export function getGatewayExposedModules(
  role: UserRole = 'admin'
): GatewayRouteDefinition[] {
  return getApiEnabledModules({ role }).map((moduleConfig) => ({
    moduleId: moduleConfig.id,
    serviceId: MODULE_SERVICE_MAP[moduleConfig.id],
    routePrefix:
      moduleConfig.defaultRoute === '/'
        ? gatewayRuntimeConfig.basePath
        : `${gatewayRuntimeConfig.basePath}${moduleConfig.defaultRoute}`,
    methods: ['GET'],
    requiresRole: moduleConfig.roles,
    requiredScopes: MODULE_SCOPE_MAP[moduleConfig.id],
    enabled: true
  }));
}

export function getGatewayHealthSnapshot(): ServiceHealthSnapshot {
  return {
    serviceId: 'api-gateway',
    status: 'scaffolded',
    environment: gatewayRuntimeConfig.environment,
    timestamp: new Date().toISOString(),
    moduleIds: [...apiGatewayManifest.moduleIds],
    version: '0.1.0'
  };
}

export function recordGatewayAuditEvent(
  action: string,
  options: {
    moduleId?: ModuleId;
    outcome?: AuditEvent['outcome'];
    userId?: string;
    tenantId?: string;
    grantedBy?: string;
    grantedScopes?: AuditEvent['grantedScopes'];
    details?: AuditEvent['details'];
  } = {}
): AuditEvent {
  const event: AuditEvent = {
    serviceId: 'api-gateway',
    action,
    outcome: options.outcome ?? 'scaffolded',
    timestamp: new Date().toISOString(),
    ...(options.moduleId ? { moduleId: options.moduleId } : {}),
    ...(options.userId ? { userId: options.userId } : {}),
    ...(options.tenantId ? { tenantId: options.tenantId } : {}),
    ...(options.grantedBy ? { grantedBy: options.grantedBy } : {}),
    ...(options.grantedScopes ? { grantedScopes: options.grantedScopes } : {}),
    details: {
      exposedModuleCount: getGatewayExposedModules().length,
      registeredServiceCount: getRegisteredServices().length,
      ...(options.details ?? {})
    }
  };

  return storeAuditEvent(event).event;
}

export const gatewayStatus = {
  service: 'api-gateway',
  runtimeConfig: gatewayRuntimeConfig,
  exposedModules: getGatewayExposedModules().map((route) => route.moduleId),
  registeredServices: getRegisteredServices().map((service) => service.serviceId),
  health: getGatewayHealthSnapshot().status,
  security: 'section-h-auth-baseline',
  auditEvent: recordGatewayAuditEvent('gateway-scaffold-status')
};
