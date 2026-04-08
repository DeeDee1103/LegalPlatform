import type { McpAuditLevel, McpProviderConfig, PermissionScope } from '../../../packages/contracts/src/index.js';

export interface McpToolRequest {
  toolName: string;
  arguments: Record<string, unknown>;
  requestedBy: string;
  scopes: PermissionScope[];
}

export interface McpToolResult {
  ok: boolean;
  status: 'completed' | 'blocked' | 'not-found';
  providerId: string;
  toolName: string;
  message: string;
  attempts: number;
  data: Record<string, unknown>;
}

export interface McpProviderHealth {
  providerId: string;
  status: 'test-double-ready' | 'disabled' | 'unavailable';
  enabled: boolean;
  initialized: boolean;
  auditLevel: McpAuditLevel;
  tools: string[];
  timeoutMs: number;
  retryCount: number;
}

export interface McpProvider {
  readonly providerId: string;
  readonly config: McpProviderConfig;
  supportsTool(toolName: string): boolean;
  getHealth(): McpProviderHealth;
  requestTool(request: McpToolRequest): Promise<McpToolResult>;
}

const TOOL_SCOPE_MAP: Record<string, PermissionScope[]> = {
  'context.read': ['registry.read', 'shell.read'],
  'registry.read': ['registry.read'],
  'health.read': ['gateway.health.read', 'registry.read']
};

function hasAnyRequiredScope(toolName: string, scopes: PermissionScope[]): boolean {
  const requiredScopes = TOOL_SCOPE_MAP[toolName] ?? ['registry.read'];
  return requiredScopes.some((scope) => scopes.includes(scope));
}

export class LocalTestDoubleProvider implements McpProvider {
  readonly providerId: string;
  readonly config: McpProviderConfig;

  constructor(config: McpProviderConfig) {
    this.providerId = config.providerId;
    this.config = config;
  }

  supportsTool(toolName: string): boolean {
    return this.config.tools.includes(toolName);
  }

  getHealth(): McpProviderHealth {
    return {
      providerId: this.providerId,
      status: 'test-double-ready',
      enabled: this.config.enabled,
      initialized: this.config.initialized,
      auditLevel: this.config.auditLevel,
      tools: [...this.config.tools],
      timeoutMs: this.config.timeoutMs,
      retryCount: this.config.retryCount
    };
  }

  async requestTool(request: McpToolRequest): Promise<McpToolResult> {
    if (!this.supportsTool(request.toolName)) {
      return {
        ok: false,
        status: 'blocked',
        providerId: this.providerId,
        toolName: request.toolName,
        message: `The tool "${request.toolName}" is not registered for this local MCP provider.`,
        attempts: 1,
        data: {
          availableTools: this.config.tools.join(', ')
        }
      };
    }

    if (!hasAnyRequiredScope(request.toolName, request.scopes)) {
      return {
        ok: false,
        status: 'blocked',
        providerId: this.providerId,
        toolName: request.toolName,
        message: 'The request does not include the minimum permission scope for this MCP tool.',
        attempts: 1,
        data: {
          requiredScopes: (TOOL_SCOPE_MAP[request.toolName] ?? ['registry.read']).join(', ')
        }
      };
    }

    return {
      ok: true,
      status: 'completed',
      providerId: this.providerId,
      toolName: request.toolName,
      message: 'The local MCP test double returned a deterministic scaffolded response.',
      attempts: 1,
      data: {
        subject: String(request.arguments.subject ?? 'unspecified-context'),
        requestedBy: request.requestedBy,
        providerMode: 'local-test-double',
        endpoint: this.config.endpoint,
        toolCount: this.config.tools.length
      }
    };
  }
}
