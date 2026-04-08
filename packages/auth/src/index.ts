import { randomUUID } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import type {
  AuthenticatedUser,
  ModuleId,
  PermissionScope,
  RolePermissionMatrix,
  SessionTokenClaims,
  UserRole
} from '../../contracts/src/index.js';

const currentDir = dirname(fileURLToPath(import.meta.url));
const matrixPath = join(currentDir, '../../../config/role-permissions.json');

export const rolePermissionMatrix = JSON.parse(
  readFileSync(matrixPath, 'utf-8')
) as RolePermissionMatrix;

export type SessionValidationReason =
  | 'invalid-token'
  | 'expired-token'
  | 'revoked-token';

export interface GenerateSessionTokenOptions {
  userId: string;
  role: UserRole;
  email: string;
  tenantId?: string;
  scopes?: PermissionScope[];
  expiresInMinutes?: number;
  tokenId?: string;
}

export interface SessionTokenValidationResult {
  authenticated: boolean;
  claims: SessionTokenClaims | null;
  reason?: SessionValidationReason;
}

function encodeSegment(value: Record<string, unknown>): string {
  return Buffer.from(JSON.stringify(value), 'utf-8').toString('base64url');
}

function decodeSegment<T>(value: string): T | null {
  try {
    return JSON.parse(Buffer.from(value, 'base64url').toString('utf-8')) as T;
  } catch {
    return null;
  }
}

export function getRolePermissionMatrix(): RolePermissionMatrix {
  return rolePermissionMatrix;
}

export function getRoleScopes(role: UserRole): PermissionScope[] {
  return [...(rolePermissionMatrix.roles[role]?.scopes ?? [])];
}

export function getAllowedModulesForRole(role: UserRole): ModuleId[] {
  return [...(rolePermissionMatrix.roles[role]?.allowedModules ?? [])];
}

export function generateSessionToken(
  options: GenerateSessionTokenOptions
): string {
  const issuedAt = Math.floor(Date.now() / 1000);
  const expiresInMinutes = options.expiresInMinutes ?? 30;
  const expiresAt = issuedAt + expiresInMinutes * 60;

  const claims: SessionTokenClaims = {
    sub: options.userId,
    role: options.role,
    email: options.email,
    tenantId: options.tenantId ?? 'demo-tenant',
    scopes: options.scopes ?? getRoleScopes(options.role),
    iat: issuedAt,
    exp: expiresAt,
    jti: options.tokenId ?? randomUUID(),
    iss: process.env.AUTH_ISSUER?.trim() || 'legal-platform-local'
  };

  return `${encodeSegment({ alg: 'HS256', typ: 'JWT', kid: 'section-h-demo' })}.${encodeSegment(
    claims as unknown as Record<string, unknown>
  )}.section-h`;
}

export function parseTokenClaims(token: string): SessionTokenClaims | null {
  const segments = token.split('.');

  if (segments.length !== 3) {
    return null;
  }

  const payloadSegment = segments[1];

  if (!payloadSegment) {
    return null;
  }

  const claims = decodeSegment<SessionTokenClaims>(payloadSegment);

  if (
    !claims ||
    typeof claims.sub !== 'string' ||
    typeof claims.role !== 'string' ||
    typeof claims.email !== 'string' ||
    !Array.isArray(claims.scopes) ||
    typeof claims.exp !== 'number' ||
    typeof claims.iat !== 'number' ||
    typeof claims.jti !== 'string' ||
    typeof claims.iss !== 'string'
  ) {
    return null;
  }

  return claims;
}

function getRevokedTokenIds(): Set<string> {
  return new Set(
    (process.env.TOKEN_REVOCATION_LIST ?? '')
      .split(',')
      .map((value) => value.trim())
      .filter(Boolean)
  );
}

export function isTokenRevoked(tokenId: string): boolean {
  return getRevokedTokenIds().has(tokenId);
}

export function validateSessionToken(
  token: string
): SessionTokenValidationResult {
  const claims = parseTokenClaims(token);

  if (!claims) {
    return {
      authenticated: false,
      claims: null,
      reason: 'invalid-token'
    };
  }

  const now = Math.floor(Date.now() / 1000);

  if (claims.exp <= now) {
    return {
      authenticated: false,
      claims,
      reason: 'expired-token'
    };
  }

  if (isTokenRevoked(claims.jti)) {
    return {
      authenticated: false,
      claims,
      reason: 'revoked-token'
    };
  }

  return {
    authenticated: true,
    claims
  };
}

export function claimsToAuthenticatedUser(
  claims: SessionTokenClaims
): AuthenticatedUser {
  return {
    userId: claims.sub,
    role: claims.role,
    email: claims.email,
    authSource: 'session-token',
    scopes: claims.scopes,
    ...(claims.tenantId ? { tenantId: claims.tenantId } : {}),
    tokenId: claims.jti,
    expiresAt: new Date(claims.exp * 1000).toISOString()
  };
}
