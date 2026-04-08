const KNOWN_MODULE_IDS = [
  'shell',
  'admin',
  'matter-management',
  'intake',
  'legal-hold',
  'contracts',
  'compliance',
  'investigations',
  'document-management',
  'ediscovery',
  'reporting'
] as const;

export type ModuleOverrideId = (typeof KNOWN_MODULE_IDS)[number];
export type RuntimeEnvironment = 'development' | 'test' | 'staging' | 'production';
export type ServiceId =
  | 'api-gateway'
  | 'matter-service'
  | 'document-service'
  | 'compliance-service'
  | 'audit-service'
  | 'orchestration-service';

export interface ServiceRuntimeConfig {
  serviceId: ServiceId;
  environment: RuntimeEnvironment;
  port: number;
  basePath: string;
  healthPath: string;
  auditLogLevel: string;
}

const VALID_ENVIRONMENTS = new Set<RuntimeEnvironment>([
  'development',
  'test',
  'staging',
  'production'
]);

interface ServiceRuntimeOverrides {
  port?: number;
  basePath?: string;
  healthPath?: string;
}

function parsePort(rawValue: string | undefined, fallback: number): number {
  if (!rawValue) {
    return fallback;
  }

  const parsedValue = Number.parseInt(rawValue, 10);
  return Number.isFinite(parsedValue) && parsedValue > 0 ? parsedValue : fallback;
}

export function getRuntimeEnvironment(): RuntimeEnvironment {
  const rawEnvironment = process.env.NODE_ENV;

  if (rawEnvironment && VALID_ENVIRONMENTS.has(rawEnvironment as RuntimeEnvironment)) {
    return rawEnvironment as RuntimeEnvironment;
  }

  return 'development';
}

export function parseModuleOverrideList(rawValue: string | undefined): ModuleOverrideId[] {
  if (!rawValue) {
    return [];
  }

  return rawValue
    .split(',')
    .map((value) => value.trim())
    .filter((value): value is ModuleOverrideId =>
      KNOWN_MODULE_IDS.includes(value as ModuleOverrideId)
    );
}

export function createServiceRuntimeConfig(
  serviceId: ServiceId,
  overrides: ServiceRuntimeOverrides = {}
): ServiceRuntimeConfig {
  const environment = getRuntimeEnvironment();
  const envKey = serviceId.toUpperCase().replace(/-/g, '_');
  const basePath = overrides.basePath ?? '/';
  const normalizedBasePath = basePath === '/' ? '' : basePath;

  return Object.freeze({
    serviceId,
    environment,
    port: parsePort(process.env[`${envKey}_PORT`], overrides.port ?? 4000),
    basePath,
    healthPath: overrides.healthPath ?? `${normalizedBasePath}/health`,
    auditLogLevel: process.env.AUDIT_LOG_LEVEL ?? 'info'
  });
}
