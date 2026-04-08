import { describe, expect, it } from '../apps/web/node_modules/vitest/dist/index.js';

import {
  apiGatewayManifest,
  gatewayRuntimeConfig,
  getGatewayHealthSnapshot,
  recordGatewayAuditEvent
} from '../services/api-gateway/src/index.js';
import {
  auditServiceManifest,
  auditServiceRuntimeConfig,
  getAuditServiceHealth,
  recordAuditServiceEvent
} from '../services/audit-service/src/index.js';
import {
  complianceServiceManifest,
  complianceServiceRuntimeConfig,
  getComplianceServiceHealth,
  recordComplianceServiceAuditEvent
} from '../services/compliance-service/src/index.js';
import {
  documentServiceManifest,
  documentServiceRuntimeConfig,
  getDocumentServiceHealth,
  recordDocumentServiceAuditEvent
} from '../services/document-service/src/index.js';
import {
  getMatterServiceHealth,
  matterServiceManifest,
  matterServiceRuntimeConfig,
  recordMatterServiceAuditEvent
} from '../services/matter-service/src/index.js';
import {
  getOrchestrationServiceHealth,
  orchestrationServiceManifest,
  orchestrationServiceRuntimeConfig,
  recordOrchestrationAuditEvent
} from '../services/orchestration-service/src/index.js';

const serviceCases = [
  {
    name: 'api-gateway',
    manifest: apiGatewayManifest,
    runtimeConfig: gatewayRuntimeConfig,
    health: getGatewayHealthSnapshot,
    audit: () => recordGatewayAuditEvent('section-g-test', {
      outcome: 'allowed',
      userId: 'admin-demo',
      details: {
        clientAddress: 'service-scaffold-suite'
      }
    })
  },
  {
    name: 'matter-service',
    manifest: matterServiceManifest,
    runtimeConfig: matterServiceRuntimeConfig,
    health: getMatterServiceHealth,
    audit: () => recordMatterServiceAuditEvent('section-g-test')
  },
  {
    name: 'document-service',
    manifest: documentServiceManifest,
    runtimeConfig: documentServiceRuntimeConfig,
    health: getDocumentServiceHealth,
    audit: () => recordDocumentServiceAuditEvent('section-g-test')
  },
  {
    name: 'compliance-service',
    manifest: complianceServiceManifest,
    runtimeConfig: complianceServiceRuntimeConfig,
    health: getComplianceServiceHealth,
    audit: () => recordComplianceServiceAuditEvent('section-g-test')
  },
  {
    name: 'audit-service',
    manifest: auditServiceManifest,
    runtimeConfig: auditServiceRuntimeConfig,
    health: getAuditServiceHealth,
    audit: () => recordAuditServiceEvent('section-g-test')
  },
  {
    name: 'orchestration-service',
    manifest: orchestrationServiceManifest,
    runtimeConfig: orchestrationServiceRuntimeConfig,
    health: getOrchestrationServiceHealth,
    audit: () => recordOrchestrationAuditEvent('section-g-test')
  }
] as const;
describe('Section G service scaffold integrity', () => {
  for (const serviceCase of serviceCases) {
    it(`keeps ${serviceCase.name} manifest and runtime config aligned`, () => {
      expect(serviceCase.manifest.serviceId).toBe(serviceCase.runtimeConfig.serviceId);
      expect(serviceCase.manifest.basePath).toBe(serviceCase.runtimeConfig.basePath);
      expect(serviceCase.manifest.healthPath).toBe(serviceCase.runtimeConfig.healthPath);
      expect(serviceCase.manifest.status).toBe('scaffolded');
      expect(serviceCase.manifest.dependencies.length).toBeGreaterThan(0);
    });

    it(`keeps ${serviceCase.name} health snapshots aligned to the manifest`, () => {
      const snapshot = serviceCase.health();

      expect(snapshot.serviceId).toBe(serviceCase.manifest.serviceId);
      expect(snapshot.status).toBe('scaffolded');
      expect(snapshot.moduleIds).toEqual(serviceCase.manifest.moduleIds);
      expect(snapshot.version).toBe('0.1.0');
    });

    it(`keeps ${serviceCase.name} audit event creators bounded and typed`, () => {
      const event = serviceCase.audit();

      expect(event.serviceId).toBe(serviceCase.manifest.serviceId);
      expect(event.action).toBe('section-g-test');
      expect(['scaffolded', 'allowed', 'blocked']).toContain(event.outcome);
      expect(event.timestamp).toEqual(expect.any(String));
      expect(event.details).toBeTruthy();

      if (serviceCase.manifest.serviceId !== 'api-gateway') {
        expect(event.details.basePath).toBe(serviceCase.runtimeConfig.basePath);
        expect(event.details.auditLogLevel).toBe(serviceCase.runtimeConfig.auditLogLevel);
      } else {
        expect(event.userId).toBe('admin-demo');
        expect(event.details.clientAddress).toBe('service-scaffold-suite');
      }
    });
  }
});
