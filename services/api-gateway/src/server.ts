import { randomUUID } from 'node:crypto';
import {
  createServer,
  type IncomingMessage,
  type Server,
  type ServerResponse
} from 'node:http';

import {
  authorizeRouteAccess,
  getClientAddress,
  getEffectiveRole,
  getSecurityHeaders,
  validateAuthHeader
} from '../../../packages/middleware/src/index.js';
import type {
  AuditEvent,
  GatewayRouteDefinition,
  ModuleId,
  ServiceId,
  ServiceManifest,
  UserRole
} from '../../../packages/contracts/src/index.js';
import {
  gatewayRuntimeConfig,
  getGatewayExposedModules,
  getGatewayHealthSnapshot,
  getRegisteredServices,
  recordGatewayAuditEvent
} from './index.js';
import { checkGatewayRateLimit } from './rate-limit.js';

const DEFAULT_HEALTH_PATH = '/api/health';

type GatewayEndpointMethod = GatewayRouteDefinition['methods'][number];
export type GatewayResponseStatus =
  | 'forbidden'
  | 'healthy'
  | 'method-not-allowed'
  | 'not-found'
  | 'rate-limited'
  | 'scaffolded'
  | 'unauthorized';

export interface GatewayRequestContext {
  authorizationHeader?: string;
  clientAddress?: string;
  forwardedFor?: string;
  role?: UserRole;
  userAgent?: string;
}

type GatewayRequestInput = UserRole | GatewayRequestContext;

export interface GatewayEndpointDefinition {
  kind: 'health' | 'module';
  path: string;
  method: GatewayEndpointMethod;
  serviceId: ServiceId;
  moduleId?: ModuleId;
}

export interface GatewayResponseBody {
  ok: boolean;
  status: GatewayResponseStatus;
  requestId: string;
  method: string;
  path: string;
  role: UserRole;
  message: string;
  audit: AuditEvent;
  route?: GatewayRouteDefinition;
  health?: ReturnType<typeof getGatewayHealthSnapshot>;
  upstream?: Pick<ServiceManifest, 'serviceId' | 'displayName' | 'status' | 'basePath' | 'healthPath'> | null;
  endpoints?: GatewayEndpointDefinition[];
}

export interface GatewayHttpResponse {
  statusCode: number;
  headers: Record<string, string>;
  body: GatewayResponseBody;
}

function normalizeRole(rawRole: string | undefined): UserRole {
  if (rawRole === 'admin' || rawRole === 'user' || rawRole === 'guest') {
    return rawRole;
  }

  return 'guest';
}

function normalizeRequestContext(
  input: GatewayRequestInput = 'admin'
): GatewayRequestContext & { role: UserRole } {
  if (typeof input === 'string') {
    return { role: normalizeRole(input) };
  }

  return {
    ...input,
    role: normalizeRole(input.role)
  };
}

function normalizeRequestPath(requestUrl: string): string {
  const rawPath = requestUrl.split('?')[0] ?? '/';

  if (rawPath.length > 1 && rawPath.endsWith('/')) {
    return rawPath.slice(0, -1);
  }

  return rawPath || '/';
}

function getAllGatewayRoutes(): GatewayRouteDefinition[] {
  const seenRouteKeys = new Set<string>();

  return (['admin', 'user'] as const).flatMap((role) =>
    getGatewayExposedModules(role).filter((routeDefinition) => {
      const routeKey = `${routeDefinition.routePrefix}:${routeDefinition.methods.join(',')}`;

      if (seenRouteKeys.has(routeKey)) {
        return false;
      }

      seenRouteKeys.add(routeKey);
      return true;
    })
  );
}

function resolveRouteDefinition(path: string): GatewayRouteDefinition | undefined {
  return getAllGatewayRoutes().find((routeDefinition) => routeDefinition.routePrefix === path);
}

function createResponse(
  requestId: string,
  statusCode: number,
  body: GatewayResponseBody,
  additionalHeaders: Record<string, string> = {}
): GatewayHttpResponse {
  return {
    statusCode,
    headers: {
      ...getSecurityHeaders(requestId),
      ...additionalHeaders
    },
    body
  };
}

export function getGatewayEndpointCatalog(
  role: UserRole = 'admin'
): GatewayEndpointDefinition[] {
  const routeEndpoints = getGatewayExposedModules(role).flatMap((routeDefinition) =>
    routeDefinition.methods.map((method) => ({
      kind: 'module' as const,
      path: routeDefinition.routePrefix,
      method,
      serviceId: routeDefinition.serviceId,
      moduleId: routeDefinition.moduleId
    }))
  );

  return [
    {
      kind: 'health',
      path: gatewayRuntimeConfig.healthPath || DEFAULT_HEALTH_PATH,
      method: 'GET',
      serviceId: 'api-gateway'
    },
    ...routeEndpoints
  ];
}

export function handleGatewayRequest(
  method: string,
  requestUrl: string,
  input: GatewayRequestInput = 'admin'
): GatewayHttpResponse {
  const context = normalizeRequestContext(input);
  const requestId = randomUUID();
  const normalizedMethod = method.toUpperCase();
  const normalizedPath = normalizeRequestPath(requestUrl);
  const clientAddress = getClientAddress(context.forwardedFor, context.clientAddress);
  const authResult = validateAuthHeader(context.authorizationHeader);
  const effectiveRole = getEffectiveRole(authResult.user, context.role);

  if (normalizedPath === (gatewayRuntimeConfig.healthPath || DEFAULT_HEALTH_PATH)) {
    const healthSnapshot = getGatewayHealthSnapshot();
    const auditEvent = recordGatewayAuditEvent('gateway-health-check', {
      outcome: 'allowed',
      ...(authResult.user?.userId ? { userId: authResult.user.userId } : {}),
      details: {
        authenticated: authResult.authenticated,
        clientAddress,
        endpointCount: getGatewayEndpointCatalog(effectiveRole).length,
        method: normalizedMethod,
        path: normalizedPath,
        role: effectiveRole,
        userAgent: context.userAgent ?? 'unknown'
      }
    });

    return createResponse(requestId, 200, {
      ok: true,
      status: 'healthy',
      requestId,
      method: normalizedMethod,
      path: normalizedPath,
      role: effectiveRole,
      message: 'Section H authentication and authorization baseline is active for the gateway, and the health endpoint remains bounded.',
      audit: auditEvent,
      health: healthSnapshot,
      endpoints: getGatewayEndpointCatalog(effectiveRole)
    });
  }

  const matchingRoute = resolveRouteDefinition(normalizedPath);

  if (!matchingRoute) {
    const auditEvent = recordGatewayAuditEvent('gateway-route-miss', {
      outcome: 'blocked',
      details: {
        clientAddress,
        method: normalizedMethod,
        path: normalizedPath,
        role: effectiveRole,
        userAgent: context.userAgent ?? 'unknown',
        visibleToAdmin: getGatewayExposedModules('admin').some(
          (routeDefinition) => routeDefinition.routePrefix === normalizedPath
        )
      }
    });

    return createResponse(requestId, 404, {
      ok: false,
      status: 'not-found',
      requestId,
      method: normalizedMethod,
      path: normalizedPath,
      role: effectiveRole,
      message:
        'The requested gateway route is not currently registered. Disabled modules stay hidden until enabled and verified.',
      audit: auditEvent
    });
  }

  const rateLimitResult = checkGatewayRateLimit(clientAddress);

  if (!rateLimitResult.allowed) {
    const auditEvent = recordGatewayAuditEvent('gateway-rate-limit-blocked', {
      moduleId: matchingRoute.moduleId,
      outcome: 'blocked',
      ...(authResult.user?.userId ? { userId: authResult.user.userId } : {}),
      details: {
        clientAddress,
        method: normalizedMethod,
        path: normalizedPath,
        retryAfterSeconds: rateLimitResult.retryAfterSeconds,
        role: effectiveRole
      }
    });

    return createResponse(
      requestId,
      429,
      {
        ok: false,
        status: 'rate-limited',
        requestId,
        method: normalizedMethod,
        path: normalizedPath,
        role: effectiveRole,
        message: 'The Section H auth baseline preserved the rate limiting boundary after the local threshold was exceeded.',
        audit: auditEvent,
        route: matchingRoute
      },
      {
        'retry-after': String(rateLimitResult.retryAfterSeconds),
        'x-ratelimit-limit': String(rateLimitResult.limit),
        'x-ratelimit-remaining': String(rateLimitResult.remaining),
        'x-ratelimit-reset': rateLimitResult.resetAt
      }
    );
  }

  if (!authResult.authenticated) {
    const auditEvent = recordGatewayAuditEvent('gateway-auth-blocked', {
      moduleId: matchingRoute.moduleId,
      outcome: 'blocked',
      details: {
        authReason: authResult.reason ?? 'missing-token',
        clientAddress,
        method: normalizedMethod,
        path: normalizedPath,
        role: effectiveRole,
        userAgent: context.userAgent ?? 'unknown'
      }
    });

    return createResponse(
      requestId,
      401,
      {
        ok: false,
        status: 'unauthorized',
        requestId,
        method: normalizedMethod,
        path: normalizedPath,
        role: effectiveRole,
        message: 'A valid demo or session bearer token is required before the Section H gateway will serve this route.',
        audit: auditEvent,
        route: matchingRoute
      },
      {
        'www-authenticate': 'Bearer realm="legal-platform"',
        'x-ratelimit-limit': String(rateLimitResult.limit),
        'x-ratelimit-remaining': String(rateLimitResult.remaining),
        'x-ratelimit-reset': rateLimitResult.resetAt
      }
    );
  }

  const authorizationResult = authorizeRouteAccess(matchingRoute, authResult.user);

  if (!authorizationResult.allowed) {
    const auditEvent = recordGatewayAuditEvent('gateway-rbac-blocked', {
      moduleId: matchingRoute.moduleId,
      outcome: 'blocked',
      ...(authResult.user?.userId ? { userId: authResult.user.userId } : {}),
      details: {
        authReason: authorizationResult.reason ?? 'insufficient-role',
        clientAddress,
        method: normalizedMethod,
        path: normalizedPath,
        requiredRoles: matchingRoute.requiresRole.join(','),
        requiredScopes: matchingRoute.requiredScopes.join(','),
        role: effectiveRole,
        userAgent: context.userAgent ?? 'unknown'
      }
    });

    return createResponse(
      requestId,
      403,
      {
        ok: false,
        status: 'forbidden',
        requestId,
        method: normalizedMethod,
        path: normalizedPath,
        role: effectiveRole,
        message: 'The authenticated user does not meet the Section H role and scope requirements for this route.',
        audit: auditEvent,
        route: matchingRoute
      },
      {
        'x-ratelimit-limit': String(rateLimitResult.limit),
        'x-ratelimit-remaining': String(rateLimitResult.remaining),
        'x-ratelimit-reset': rateLimitResult.resetAt
      }
    );
  }

  if (!matchingRoute.methods.includes(normalizedMethod as GatewayEndpointMethod)) {
    const auditEvent = recordGatewayAuditEvent('gateway-method-not-allowed', {
      moduleId: matchingRoute.moduleId,
      outcome: 'blocked',
      ...(authResult.user?.userId ? { userId: authResult.user.userId } : {}),
      details: {
        allowedMethods: matchingRoute.methods.join(','),
        clientAddress,
        method: normalizedMethod,
        path: normalizedPath,
        role: effectiveRole
      }
    });

    return createResponse(
      requestId,
      405,
      {
        ok: false,
        status: 'method-not-allowed',
        requestId,
        method: normalizedMethod,
        path: normalizedPath,
        role: effectiveRole,
        message: 'This scaffold currently only exposes the registered HTTP methods for the route.',
        audit: auditEvent,
        route: matchingRoute
      },
      {
        'x-ratelimit-limit': String(rateLimitResult.limit),
        'x-ratelimit-remaining': String(rateLimitResult.remaining),
        'x-ratelimit-reset': rateLimitResult.resetAt
      }
    );
  }

  const upstreamService = getRegisteredServices().find(
    (serviceManifest) => serviceManifest.serviceId === matchingRoute.serviceId
  );
  const auditEvent = recordGatewayAuditEvent('gateway-route-stub', {
    moduleId: matchingRoute.moduleId,
    outcome: 'allowed',
    ...(authResult.user?.userId ? { userId: authResult.user.userId } : {}),
    details: {
      clientAddress,
      method: normalizedMethod,
      path: normalizedPath,
      proxyImplemented: false,
      role: effectiveRole,
      upstreamServiceId: matchingRoute.serviceId,
      userAgent: context.userAgent ?? 'unknown'
    }
  });

  return createResponse(
    requestId,
    200,
    {
      ok: true,
      status: 'scaffolded',
      requestId,
      method: normalizedMethod,
      path: normalizedPath,
      role: effectiveRole,
      message:
        `Section H authentication and authorization checks passed and the ${matchingRoute.moduleId} gateway stub remains scaffolded. Proxying and business logic stay deferred to later sections.`,
      audit: auditEvent,
      route: matchingRoute,
      upstream: upstreamService
        ? {
            serviceId: upstreamService.serviceId,
            displayName: upstreamService.displayName,
            status: upstreamService.status,
            basePath: upstreamService.basePath,
            healthPath: upstreamService.healthPath
          }
        : null
    },
    {
      'x-ratelimit-limit': String(rateLimitResult.limit),
      'x-ratelimit-remaining': String(rateLimitResult.remaining),
      'x-ratelimit-reset': rateLimitResult.resetAt
    }
  );
}

export function createGatewayRequestHandler() {
  return (request: IncomingMessage, response: ServerResponse): void => {
    const rawAuthorizationHeader = request.headers.authorization;
    const authorizationHeader = Array.isArray(rawAuthorizationHeader)
      ? rawAuthorizationHeader[0]
      : rawAuthorizationHeader;
    const rawForwardedFor = request.headers['x-forwarded-for'];
    const forwardedFor = Array.isArray(rawForwardedFor) ? rawForwardedFor[0] : rawForwardedFor;
    const rawRoleHeader = request.headers['x-user-role'];
    const roleHeader = Array.isArray(rawRoleHeader) ? rawRoleHeader[0] : rawRoleHeader;
    const rawUserAgent = request.headers['user-agent'];
    const userAgent = Array.isArray(rawUserAgent) ? rawUserAgent[0] : rawUserAgent;

    const gatewayResponse = handleGatewayRequest(request.method ?? 'GET', request.url ?? '/', {
      ...(authorizationHeader ? { authorizationHeader } : {}),
      clientAddress: request.socket.remoteAddress || 'local-client',
      ...(forwardedFor ? { forwardedFor } : {}),
      role: normalizeRole(roleHeader),
      ...(userAgent ? { userAgent } : {})
    });

    response.writeHead(gatewayResponse.statusCode, gatewayResponse.headers);
    response.end(JSON.stringify(gatewayResponse.body, null, 2));
  };
}

export function createGatewayServer(): Server {
  return createServer(createGatewayRequestHandler());
}

export function startGatewayServer(
  port: number = gatewayRuntimeConfig.port,
  host = '127.0.0.1'
): Promise<Server> {
  const server = createGatewayServer();

  return new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(port, host, () => resolve(server));
  });
}
