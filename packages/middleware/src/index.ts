import {
  claimsToAuthenticatedUser,
  getRoleScopes,
  validateSessionToken
} from '../../auth/src/index.js';
import type {
  AuthenticatedUser,
  GatewayRouteDefinition,
  UserRole
} from '../../contracts/src/index.js';

export type AuthFailureReason =
  | 'missing-token'
  | 'invalid-token'
  | 'expired-token'
  | 'revoked-token'
  | 'insufficient-role'
  | 'insufficient-scope';

export interface AuthValidationResult {
  authenticated: boolean;
  user: AuthenticatedUser | null;
  reason?: AuthFailureReason;
}

export interface AuthorizationResult {
  allowed: boolean;
  statusCode: 200 | 401 | 403;
  reason?: AuthFailureReason;
}

const DEFAULT_ADMIN_TOKEN = 'lp-admin-demo-token';
const DEFAULT_USER_TOKEN = 'lp-user-demo-token';

function normalizeBearerToken(authorizationHeader?: string): string {
  if (!authorizationHeader) {
    return '';
  }

  return authorizationHeader.replace(/^Bearer\s+/i, '').trim();
}

export function validateAuthHeader(
  authorizationHeader?: string
): AuthValidationResult {
  const token = normalizeBearerToken(authorizationHeader);

  if (!token) {
    return {
      authenticated: false,
      user: null,
      reason: 'missing-token'
    };
  }

  const adminToken = process.env.LP_ADMIN_TOKEN?.trim() || DEFAULT_ADMIN_TOKEN;
  const userToken = process.env.LP_USER_TOKEN?.trim() || DEFAULT_USER_TOKEN;

  if (token === adminToken) {
    return {
      authenticated: true,
      user: {
        userId: 'admin-demo',
        role: 'admin',
        email: 'admin@legal-platform.local',
        authSource: process.env.LP_ADMIN_TOKEN ? 'env-token' : 'demo-token',
        scopes: getRoleScopes('admin'),
        tenantId: 'demo-tenant'
      }
    };
  }

  if (token === userToken) {
    return {
      authenticated: true,
      user: {
        userId: 'user-demo',
        role: 'user',
        email: 'user@legal-platform.local',
        authSource: process.env.LP_USER_TOKEN ? 'env-token' : 'demo-token',
        scopes: getRoleScopes('user'),
        tenantId: 'demo-tenant'
      }
    };
  }

  const sessionResult = validateSessionToken(token);

  if (sessionResult.authenticated && sessionResult.claims) {
    return {
      authenticated: true,
      user: claimsToAuthenticatedUser(sessionResult.claims)
    };
  }

  return {
    authenticated: false,
    user: null,
    reason: sessionResult.reason ?? 'invalid-token'
  };
}

export function authorizeRouteAccess(
  routeDefinition: GatewayRouteDefinition,
  user: AuthenticatedUser | null
): AuthorizationResult {
  if (!user) {
    return {
      allowed: false,
      statusCode: 401,
      reason: 'missing-token'
    };
  }

  if (!routeDefinition.requiresRole.includes(user.role)) {
    return {
      allowed: false,
      statusCode: 403,
      reason: 'insufficient-role'
    };
  }

  if (routeDefinition.requiredScopes.some((scope) => !user.scopes.includes(scope))) {
    return {
      allowed: false,
      statusCode: 403,
      reason: 'insufficient-scope'
    };
  }

  return {
    allowed: true,
    statusCode: 200
  };
}

export function getEffectiveRole(
  user: AuthenticatedUser | null,
  fallbackRole: UserRole = 'guest'
): UserRole {
  return user?.role ?? fallbackRole;
}

export function getSecurityHeaders(requestId: string): Record<string, string> {
  return {
    'cache-control': 'no-store, no-cache, must-revalidate, private',
    'content-type': 'application/json; charset=utf-8',
    'content-security-policy': "default-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'",
    'permissions-policy': 'camera=(), microphone=(), geolocation=()',
    'referrer-policy': 'no-referrer',
    'strict-transport-security': 'max-age=31536000; includeSubDomains',
    'x-content-type-options': 'nosniff',
    'x-frame-options': 'DENY',
    'x-request-id': requestId
  };
}

export function getClientAddress(
  forwardedForHeader?: string,
  remoteAddress?: string
): string {
  if (forwardedForHeader) {
    const forwardedAddress = forwardedForHeader.split(',')[0]?.trim();

    if (forwardedAddress) {
      return forwardedAddress;
    }
  }

  return remoteAddress?.trim() || 'local-client';
}
