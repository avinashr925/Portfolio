export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  resetInSeconds: number;
  mode: 'upstash' | 'stateless-fallback';
}

const WINDOW_SECONDS = 600; // 10 minutes
const MAX_REQUESTS = 5;

// Ephemeral per-isolate bounded map used only when Upstash env vars are not set.
// No module-level setInterval so serverless isolates never leak open handles.
const ephemeralStore = new Map<string, number[]>();
const MAX_EPHEMERAL_KEYS = 500;

async function checkUpstashSlidingWindow(key: string): Promise<RateLimitResult | null> {
  const baseUrl = process.env.UPSTASH_REDIS_REST_URL?.trim().replace(/\/$/, '');
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();
  if (!baseUrl || !token) return null;

  const redisKey = `rl:contact:${key}`;
  try {
    const res = await fetch(`${baseUrl}/pipeline`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify([
        ['INCR', redisKey],
        ['EXPIRE', redisKey, WINDOW_SECONDS, 'NX'],
        ['TTL', redisKey],
      ]),
      cache: 'no-store',
    });

    if (!res.ok) return null;
    const data = (await res.json()) as Array<{ result?: number }>;
    const count = Number(data?.[0]?.result ?? 1);
    const ttl = Math.max(1, Number(data?.[2]?.result ?? WINDOW_SECONDS));

    return {
      allowed: count <= MAX_REQUESTS,
      remaining: Math.max(0, MAX_REQUESTS - count),
      resetInSeconds: ttl,
      mode: 'upstash',
    };
  } catch {
    return null;
  }
}

export async function checkContactRateLimit(ip: string): Promise<RateLimitResult> {
  const upstash = await checkUpstashSlidingWindow(ip);
  if (upstash) return upstash;

  const now = Date.now();
  const windowMs = WINDOW_SECONDS * 1000;

  if (ephemeralStore.size > MAX_EPHEMERAL_KEYS) {
    ephemeralStore.clear();
  }

  const recent = (ephemeralStore.get(ip) ?? []).filter((ts) => now - ts < windowMs);
  if (recent.length >= MAX_REQUESTS) {
    const oldest = recent[0] ?? now;
    return {
      allowed: false,
      remaining: 0,
      resetInSeconds: Math.max(1, Math.ceil((oldest + windowMs - now) / 1000)),
      mode: 'stateless-fallback',
    };
  }

  recent.push(now);
  ephemeralStore.set(ip, recent);

  return {
    allowed: true,
    remaining: Math.max(0, MAX_REQUESTS - recent.length),
    resetInSeconds: WINDOW_SECONDS,
    mode: 'stateless-fallback',
  };
}
