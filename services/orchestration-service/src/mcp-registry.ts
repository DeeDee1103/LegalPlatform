import type { McpProviderConfig } from '../../../packages/contracts/src/index.js';
import {
  LocalTestDoubleProvider,
  type McpProvider,
  type McpProviderHealth,
  type McpToolRequest,
  type McpToolResult
} from './provider.js';

const DEFAULT_PROVIDER_REGISTRY: McpProviderConfig[] = [
  {
    providerId: 'local-mcp-test-double',
    displayName: 'Local MCP Test Double',
    endpoint: 'local://mcp-test-double',
    enabled: false,
    initialized: false,
    tools: ['context.read', 'registry.read', 'health.read'],
    retryCount: 1,
    timeoutMs: 5000,
    auditLevel: 'standard'
  }
];

function normalizeProviderConfig(provider: McpProviderConfig): McpProviderConfig {
  return {
    providerId: provider.providerId,
    displayName: provider.displayName,
    endpoint: provider.endpoint,
    enabled: Boolean(provider.enabled) && !provider.endpoint.startsWith('local://'),
    initialized: false,
    tools: Array.isArray(provider.tools) ? provider.tools.filter(Boolean) : [],
    retryCount:
      Number.isInteger(provider.retryCount) && provider.retryCount >= 0 && provider.retryCount <= 3
        ? provider.retryCount
        : 1,
    timeoutMs:
      Number.isInteger(provider.timeoutMs) && provider.timeoutMs >= 1000
        ? provider.timeoutMs
        : 5000,
    auditLevel:
      provider.auditLevel === 'minimal' || provider.auditLevel === 'verbose'
        ? provider.auditLevel
        : 'standard'
  };
}

function parseProviderRegistry(): McpProviderConfig[] {
  const rawProviders = process.env.ORCHESTRATION_MCP_PROVIDERS?.trim();

  if (!rawProviders) {
    return DEFAULT_PROVIDER_REGISTRY.map(normalizeProviderConfig);
  }

  try {
    const parsedProviders = JSON.parse(rawProviders) as McpProviderConfig[];

    if (!Array.isArray(parsedProviders) || parsedProviders.length === 0) {
      return DEFAULT_PROVIDER_REGISTRY.map(normalizeProviderConfig);
    }

    return parsedProviders.map(normalizeProviderConfig);
  } catch {
    return DEFAULT_PROVIDER_REGISTRY.map(normalizeProviderConfig);
  }
}

function createProviderInstance(config: McpProviderConfig): McpProvider | undefined {
  if (config.endpoint.startsWith('local://')) {
    return new LocalTestDoubleProvider(config);
  }

  return undefined;
}

export function getMcpProviderRegistry(): McpProviderConfig[] {
  return parseProviderRegistry();
}

export function getMcpProviderCatalog(): McpProviderConfig[] {
  return getMcpProviderRegistry();
}

export function getMcpProviderById(providerId: string): McpProviderConfig | undefined {
  return getMcpProviderRegistry().find((provider) => provider.providerId === providerId);
}

export function getMcpProviderInstances(): McpProvider[] {
  return getMcpProviderRegistry()
    .map((provider) => createProviderInstance(provider))
    .filter((provider): provider is McpProvider => Boolean(provider));
}

export function selectMcpProviderForTool(toolName: string): McpProvider | undefined {
  return getMcpProviderInstances().find((provider) => provider.supportsTool(toolName));
}

export function getMcpProviderHealth(providerId: string): McpProviderHealth {
  const provider = getMcpProviderInstances().find((candidate) => candidate.providerId === providerId);

  if (provider) {
    return provider.getHealth();
  }

  const providerConfig = getMcpProviderById(providerId);

  return {
    providerId,
    status: providerConfig ? 'disabled' : 'unavailable',
    enabled: providerConfig?.enabled ?? false,
    initialized: providerConfig?.initialized ?? false,
    auditLevel: providerConfig?.auditLevel ?? 'standard',
    tools: [...(providerConfig?.tools ?? [])],
    timeoutMs: providerConfig?.timeoutMs ?? 0,
    retryCount: providerConfig?.retryCount ?? 0
  };
}

export async function requestToolViaProvider(
  providerId: string,
  request: McpToolRequest
): Promise<McpToolResult> {
  const provider = getMcpProviderInstances().find((candidate) => candidate.providerId === providerId);

  if (!provider) {
    return {
      ok: false,
      status: 'not-found',
      providerId,
      toolName: request.toolName,
      message: `The MCP provider "${providerId}" is not available in the current bounded registry.`,
      attempts: 0,
      data: {}
    };
  }

  return provider.requestTool(request);
}
