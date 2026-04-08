import type { AuditEvent, ServiceHealthSnapshot, ServiceManifest } from '../../../packages/contracts/src/index.js';
import { createServiceRuntimeConfig } from '../../../packages/env/src/index.js';

export const documentServiceRuntimeConfig = createServiceRuntimeConfig('document-service', {
  port: 4102,
  basePath: '/api/documents'
});

export const documentServiceManifest: ServiceManifest = {
  serviceId: 'document-service',
  displayName: 'Document Service',
  description: 'Microservice scaffold for contracts, document management, and eDiscovery workflows.',
  moduleIds: ['contracts', 'document-management', 'ediscovery'],
  defaultPort: 4102,
  basePath: '/api/documents',
  healthPath: documentServiceRuntimeConfig.healthPath,
  status: 'scaffolded',
  ownerAgent: 'backend-platform-agent',
  dependencies: [
    { id: 'audit-service', kind: 'internal', required: true },
    { id: 'config', kind: 'package', required: true },
    { id: 'contracts', kind: 'package', required: true },
    { id: 'env', kind: 'package', required: true }
  ]
};

export function getDocumentServiceHealth(): ServiceHealthSnapshot {
  return {
    serviceId: 'document-service',
    status: 'scaffolded',
    environment: documentServiceRuntimeConfig.environment,
    timestamp: new Date().toISOString(),
    moduleIds: documentServiceManifest.moduleIds,
    version: '0.1.0'
  };
}

export function recordDocumentServiceAuditEvent(action: string): AuditEvent {
  return {
    serviceId: 'document-service',
    action,
    outcome: 'scaffolded',
    timestamp: new Date().toISOString(),
    details: {
      basePath: documentServiceRuntimeConfig.basePath,
      auditLogLevel: documentServiceRuntimeConfig.auditLogLevel
    }
  };
}
