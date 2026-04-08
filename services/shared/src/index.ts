import { createServiceRuntimeConfig } from '../../../packages/env/src/index.js';
import type {
  AuditEvent,
  AuditEventOutcome,
  ModuleId,
  ServiceHealthSnapshot,
  ServiceManifest,
  ServiceRuntimeConfig,
  ServiceStatus
} from '../../../packages/contracts/src/index.js';

interface ServiceScaffoldOptions {
  serviceId: ServiceManifest['serviceId'];
  displayName: string;
  description: string;
  moduleIds: ModuleId[];
  defaultPort: number;
  basePath: string;
  ownerAgent?: string;
  dependencies?: ServiceManifest['dependencies'];
  status?: ServiceStatus;
}

export interface ServiceScaffold {
  manifest: ServiceManifest;
  runtimeConfig: ServiceRuntimeConfig;
  getHealthSnapshot: () => ServiceHealthSnapshot;
  recordAuditEvent: (
    action: string,
    outcome?: AuditEventOutcome,
    moduleId?: ModuleId
  ) => AuditEvent;
}

export function createServiceScaffold(
  options: ServiceScaffoldOptions
): ServiceScaffold {
  const runtimeConfig = createServiceRuntimeConfig(options.serviceId, {
    port: options.defaultPort,
    basePath: options.basePath
  });

  const manifest: ServiceManifest = {
    serviceId: options.serviceId,
    displayName: options.displayName,
    description: options.description,
    moduleIds: options.moduleIds,
    defaultPort: options.defaultPort,
    basePath: options.basePath,
    healthPath: runtimeConfig.healthPath,
    status: options.status ?? 'scaffolded',
    ownerAgent: options.ownerAgent ?? 'backend-platform-agent',
    dependencies: options.dependencies ?? []
  };

  return {
    manifest,
    runtimeConfig,
    getHealthSnapshot: () => ({
      serviceId: manifest.serviceId,
      status: manifest.status,
      environment: runtimeConfig.environment,
      timestamp: new Date().toISOString(),
      moduleIds: manifest.moduleIds,
      version: '0.1.0'
    }),
    recordAuditEvent: (action, outcome = 'scaffolded', moduleId) => ({
      serviceId: manifest.serviceId,
      action,
      outcome,
      timestamp: new Date().toISOString(),
      ...(moduleId ? { moduleId } : {}),
      details: {
        basePath: runtimeConfig.basePath,
        healthPath: runtimeConfig.healthPath,
        auditLogLevel: runtimeConfig.auditLogLevel
      }
    })
  };
}
