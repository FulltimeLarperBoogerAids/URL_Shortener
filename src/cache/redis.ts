import { redis } from "./index.js";

const URL_CACHE_PREFIX = "url:";
const DEFAULT_TTL_SECONDS = 86400;

function urlKey(code: string): string {
  return `${URL_CACHE_PREFIX}${code}`;
}

export async function getCachedUrl(code: string): Promise<string | null> {
  try {
    return await redis.get(urlKey(code));
  } catch (err) {
    console.error(`Cache read failed for ${code}:`, err);
    return null;
  }
}

export async function setCachedUrl(
  code: string,
  originalUrl: string,
  ttlSeconds: number = DEFAULT_TTL_SECONDS,
): Promise<void> {
  try {
    await redis.set(urlKey(code), originalUrl, { EX: ttlSeconds });
  } catch (err) {
    console.error(`Cache write failed for ${code}:`, err);
  }
}

export async function invalidateCachedUrl(code: string): Promise<void> {
  try {
    await redis.del(urlKey(code));
  } catch (err) {
    console.error(`Cache delete failed for ${code}:`, err);
  }
}

export async function getCachedEntry<T>(code: string): Promise<T | null> {
  try {
    const raw = await redis.get(code);
    if (!raw) {
      return null;
    }
    return JSON.parse(raw) as T;
  } catch (err) {
    console.error(`Cache read failed for ${code}:`, err);
    return null;
  }
}

export async function setCachedEntry<T>(
  code: string,
  value: T,
  ttlSeconds: number = DEFAULT_TTL_SECONDS,
): Promise<void> {
  try {
    const serialized = JSON.stringify(value);
    await redis.set(urlKey(code), serialized, { EX: ttlSeconds });
  } catch (err) {
    console.error(`Cache write failed for ${code}:`, err);
  }
}
