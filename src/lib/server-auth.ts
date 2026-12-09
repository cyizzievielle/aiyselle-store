import crypto from 'crypto';
import { NextRequest } from 'next/server';

const globalForSecurity = globalThis as unknown as {
  __aiyselleRateLimits?: Map<string, { count: number; resetAt: number }>;
  __aiyselleAdminPasswordHash?: string;
};

const rateLimitStore =
  globalForSecurity.__aiyselleRateLimits ||
  (globalForSecurity.__aiyselleRateLimits = new Map<string, { count: number; resetAt: number }>());

function getAuthSecret(): string {
  return (
    process.env.AIYSELLE_AUTH_SECRET ||
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.FONNTE_TOKEN ||
    'aiyselle-store-local-dev-secret-change-in-prod'
  );
}

export function getClientIp(req: NextRequest): string {
  const fwd = req.headers.get('x-forwarded-for');
  if (fwd) return fwd.split(',')[0].trim();
  const realIp = req.headers.get('x-real-ip');
  if (realIp) return realIp.trim();
  return '127.0.0.1';
}

export function checkRateLimit(
  key: string,
  maxAttempts: number,
  windowMs: number
): { allowed: boolean; retryAfterSeconds: number } {
  const now = Date.now();
  const entry = rateLimitStore.get(key);

  if (!entry || now > entry.resetAt) {
    rateLimitStore.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, retryAfterSeconds: 0 };
  }

  if (entry.count >= maxAttempts) {
    return {
      allowed: false,
      retryAfterSeconds: Math.max(1, Math.ceil((entry.resetAt - now) / 1000)),
    };
  }

  entry.count += 1;
  rateLimitStore.set(key, entry);
  return { allowed: true, retryAfterSeconds: 0 };
}

export function clearRateLimit(key: string) {
  rateLimitStore.delete(key);
}

export function createSignedToken(payload: Record<string, unknown>, ttlSeconds = 60 * 60 * 24 * 7): string {
  const exp = Math.floor(Date.now() / 1000) + ttlSeconds;
  const fullPayload = { ...payload, exp };
  const encoded = Buffer.from(JSON.stringify(fullPayload)).toString('base64url');
  const sig = crypto
    .createHmac('sha256', getAuthSecret())
    .update(encoded)
    .digest('base64url');
  return `${encoded}.${sig}`;
}

export function verifySignedToken<T extends Record<string, unknown>>(token: string | undefined): (T & { exp: number }) | null {
  if (!token || !token.includes('.')) return null;
  const [encoded, sig] = token.split('.');
  if (!encoded || !sig) return null;

  const expectedSig = crypto
    .createHmac('sha256', getAuthSecret())
    .update(encoded)
    .digest('base64url');

  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }

  try {
    const decoded = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8')) as T & { exp: number };
    if (!decoded.exp || Math.floor(Date.now() / 1000) > decoded.exp) {
      return null;
    }
    return decoded;
  } catch {
    return null;
  }
}

export function getAdminPassword(): string {
  if (globalForSecurity.__aiyselleAdminPasswordHash) {
    return globalForSecurity.__aiyselleAdminPasswordHash;
  }
  return process.env.ADMIN_PASSWORD || '1234';
}

export function setAdminPasswordServer(newPassword: string) {
  globalForSecurity.__aiyselleAdminPasswordHash = newPassword;
}
