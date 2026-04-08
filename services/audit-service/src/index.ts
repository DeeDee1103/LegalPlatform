import type { AuditEvent, ServiceHealthSnapshot, ServiceManifest } from '../../../packages/contracts/src/index.js';
import { createServiceRuntimeConfig } from '../../../packages/env/src/index.js';

export interface AuditStoreResult {
  success: true;
  storedIn: 'scaffolded-audit-log';
  event: AuditEvent;
}

export const auditServiceRuntimeConfig = createServiceRuntimeConfig('audit-service', {
  port: 4104,
  basePath: '/api/audit'
});

export const auditServiceManifest: ServiceManifest = {
  serviceId: 'audit-service',
  displayName: 'Audit Service',
  description: 'Microservice scaffold for capturing privileged platform and module audit events with a Section H durable-store contract.',
  moduleIds: ['admin'],
  defaultPort: 4104,
  basePath: '/api/audit',
  healthPath: auditServiceRuntimeConfig.healthPath,
  status: 'scaffolded',
  ownerAgent: 'security-agent',
  dependencies: [
    { id: 'config', kind: 'package', required: true },
    { id: 'contracts', kind: 'package', required: true },
    { id: 'env', kind: 'package', required: true }
  ]
};

export function getAuditServiceHealth(): ServiceHealthSnapshot {
  return {
    serviceId: 'audit-service',
    status: 'scaffolded',
    environment: auditServiceRuntimeConfig.environment,
    timestamp: new Date().toISOString(),
    moduleIds: auditServiceManifest.moduleIds,
    version: '0.1.0'
  };
}

export function storeAuditEvent(event: AuditEvent): AuditStoreResult {
  return {
    success: true,
    storedIn: 'scaffolded-audit-log',
    event: {
      ...event,
      details: {
        persistedBy: 'audit-service-scaffold',
        ...event.details
      }
    }
  };
}

export function recordAuditServiceEvent(action: string): AuditEvent {
  return storeAuditEvent({
    serviceId: 'audit-service',
    action,
    outcome: 'scaffolded',
    timestamp: new Date().toISOString(),
    details: {
      basePath: auditServiceRuntimeConfig.basePath,
      auditLogLevel: auditServiceRuntimeConfig.auditLogLevel
    }
  }).event;
}
