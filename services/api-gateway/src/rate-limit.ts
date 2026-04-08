export interface RateLimitResult {
  allowed: boolean;
  limit: number;
  remaining: number;
  resetAt: string;
  retryAfterSeconds: number;
}

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

interface RateLimiterOptions {
  maxRequests?: number;
  windowMs?: number;
}

function parsePositiveNumber(rawValue: string | undefined, fallback: number): number {
  if (!rawValue) {
    return fallback;
  }

  const parsedValue = Number.parseInt(rawValue, 10);
  return Number.isFinite(parsedValue) && parsedValue > 0 ? parsedValue : fallback;
}

const DEFAULT_MAX_REQUESTS = parsePositiveNumber(
  process.env.GATEWAY_RATE_LIMIT_MAX_REQUESTS,
  5
);
const DEFAULT_WINDOW_MS = parsePositiveNumber(
  process.env.GATEWAY_RATE_LIMIT_WINDOW_MS,
  60_000
);

export function createInMemoryRateLimiter(options: RateLimiterOptions = {}) {
  const maxRequests = options.maxRequests ?? DEFAULT_MAX_REQUESTS;
  const windowMs = options.windowMs ?? DEFAULT_WINDOW_MS;
  const entries = new Map<string, RateLimitEntry>();

  return {
    evaluate(clientKey: string): RateLimitResult {
      const now = Date.now();
      const normalizedClientKey = clientKey.trim() || 'local-client';
      const currentEntry = entries.get(normalizedClientKey);

      if (!currentEntry || currentEntry.resetAt <= now) {
        const nextEntry = {
          count: 1,
          resetAt: now + windowMs
        };
        entries.set(normalizedClientKey, nextEntry);

        return {
          allowed: true,
          limit: maxRequests,
          remaining: Math.max(maxRequests - 1, 0),
          resetAt: new Date(nextEntry.resetAt).toISOString(),
          retryAfterSeconds: Math.ceil(windowMs / 1000)
        };
      }

      currentEntry.count += 1;
      entries.set(normalizedClientKey, currentEntry);

      const remaining = Math.max(maxRequests - currentEntry.count, 0);
      return {
        allowed: currentEntry.count <= maxRequests,
        limit: maxRequests,
        remaining,
        resetAt: new Date(currentEntry.resetAt).toISOString(),
        retryAfterSeconds: Math.max(Math.ceil((currentEntry.resetAt - now) / 1000), 0)
      };
    }
  };
}

const gatewayRateLimiter = createInMemoryRateLimiter();

export function checkGatewayRateLimit(clientKey: string): RateLimitResult {
  return gatewayRateLimiter.evaluate(clientKey);
}
