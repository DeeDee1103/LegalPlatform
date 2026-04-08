import type {
  AuditEvent,
  IntakeRequest,
  LegalHoldRecord,
  LegalHoldSummary,
  MatterRecord,
  MatterWorkspaceSummary,
  ServiceHealthSnapshot,
  ServiceManifest
} from '../../../packages/contracts/src/index.js';
import {
  getLegalHoldSummary as getLegalHoldSummaryFromDatabase,
  getMatterWorkspaceSummary as getMatterWorkspaceSummaryFromDatabase,
  listIntakeRequests,
  listLegalHoldRecords,
  listMatterRecords
} from '../../../packages/database/src/index.js';
import { createServiceRuntimeConfig } from '../../../packages/env/src/index.js';

export const matterServiceRuntimeConfig = createServiceRuntimeConfig('matter-service', {
  port: 4101,
  basePath: '/api/matters'
});

export const matterServiceManifest: ServiceManifest = {
  serviceId: 'matter-service',
  displayName: 'Matter Service',
  description: 'Database-backed scaffold for matter management, intake, and legal-hold workflows.',
  moduleIds: ['matter-management', 'intake', 'legal-hold'],
  defaultPort: 4101,
  basePath: '/api/matters',
  healthPath: matterServiceRuntimeConfig.healthPath,
  status: 'scaffolded',
  ownerAgent: 'backend-platform-agent',
  dependencies: [
    { id: 'audit-service', kind: 'internal', required: true },
    { id: 'database', kind: 'package', required: true },
    { id: 'config', kind: 'package', required: true },
    { id: 'contracts', kind: 'package', required: true },
    { id: 'env', kind: 'package', required: true }
  ]
};

export function getMatterServiceHealth(): ServiceHealthSnapshot {
  return {
    serviceId: 'matter-service',
    status: 'scaffolded',
    environment: matterServiceRuntimeConfig.environment,
    timestamp: new Date().toISOString(),
    moduleIds: matterServiceManifest.moduleIds,
    version: '0.1.0'
  };
}

export function listMatterWorkspaceRecords(): MatterRecord[] {
  return listMatterRecords();
}

export function listIntakeQueue(): IntakeRequest[] {
  return listIntakeRequests();
}

export function listLegalHoldWorkspaceRecords(): LegalHoldRecord[] {
  return listLegalHoldRecords();
}

export function getMatterWorkspaceSummary(): MatterWorkspaceSummary {
  return getMatterWorkspaceSummaryFromDatabase();
}

export function getLegalHoldSummary(): LegalHoldSummary {
  return getLegalHoldSummaryFromDatabase();
}

export function recordMatterServiceAuditEvent(action: string): AuditEvent {
  return {
    serviceId: 'matter-service',
    action,
    outcome: 'scaffolded',
    timestamp: new Date().toISOString(),
    details: {
      basePath: matterServiceRuntimeConfig.basePath,
      auditLogLevel: matterServiceRuntimeConfig.auditLogLevel
    }
  };
}
