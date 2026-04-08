import type { AuditEvent, ServiceHealthSnapshot, ServiceManifest } from '../../../packages/contracts/src/index.js';
import { createServiceRuntimeConfig } from '../../../packages/env/src/index.js';

export const complianceServiceRuntimeConfig = createServiceRuntimeConfig('compliance-service', {
  port: 4103,
  basePath: '/api/compliance'
});

export const complianceServiceManifest: ServiceManifest = {
  serviceId: 'compliance-service',
  displayName: 'Compliance Service',
  description: 'Microservice scaffold for compliance monitoring, investigations, and reporting workflows.',
  moduleIds: ['compliance', 'investigations', 'reporting'],
  defaultPort: 4103,
  basePath: '/api/compliance',
  healthPath: complianceServiceRuntimeConfig.healthPath,
  status: 'scaffolded',
  ownerAgent: 'backend-platform-agent',
  dependencies: [
    { id: 'audit-service', kind: 'internal', required: true },
    { id: 'config', kind: 'package', required: true },
    { id: 'contracts', kind: 'package', required: true },
    { id: 'env', kind: 'package', required: true }
  ]
};

export function getComplianceServiceHealth(): ServiceHealthSnapshot {
  return {
    serviceId: 'compliance-service',
    status: 'scaffolded',
    environment: complianceServiceRuntimeConfig.environment,
    timestamp: new Date().toISOString(),
    moduleIds: complianceServiceManifest.moduleIds,
    version: '0.1.0'
  };
}

export function recordComplianceServiceAuditEvent(action: string): AuditEvent {
  return {
    serviceId: 'compliance-service',
    action,
    outcome: 'scaffolded',
    timestamp: new Date().toISOString(),
    details: {
      basePath: complianceServiceRuntimeConfig.basePath,
      auditLogLevel: complianceServiceRuntimeConfig.auditLogLevel
    }
  };
}
