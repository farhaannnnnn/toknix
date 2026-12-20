interface RateLimitEntry {
  count: number;
  resetAt: number;
}

const requests = new Map<string, RateLimitEntry>();

interface RateLimitOptions {
  limit: number;
  windowMs: number;
}

export function rateLimit(
  identifier: string,
  options: RateLimitOptions
): {
  success: boolean;
  remaining: number;
  resetAt: number;
} {
  const now = Date.now();

  // Remove expired entries to prevent unlimited memory growth.
  for (const [key, entry] of requests.entries()) {
    if (now >= entry.resetAt) {
      requests.delete(key);
    }
  }

  const existing = requests.get(identifier);

  if (!existing || now >= existing.resetAt) {
    const entry = {
      count: 1,
      resetAt: now + options.windowMs,
    };

    requests.set(identifier, entry);

    return {
      success: true,
      remaining: options.limit - 1,
      resetAt: entry.resetAt,
    };
  }

  if (existing.count >= options.limit) {
    return {
      success: false,
      remaining: 0,
      resetAt: existing.resetAt,
    };
  }

  existing.count += 1;

  return {
    success: true,
    remaining: options.limit - existing.count,
    resetAt: existing.resetAt,
  };
}