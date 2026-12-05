import { Redis } from '@upstash/redis';

let redisClient: Redis | null = null;
let redisInitialized = false;

export function getRedisClient(): Redis | null {
  if (redisInitialized) return redisClient;
  redisInitialized = true;

  // Check 5 common credential prefix variants from Vercel / Upstash integrations
  const url =
    process.env.UPSTASH_REDIS_REST_URL ||
    process.env.KV_REST_API_URL ||
    process.env.REDIS_URL ||
    process.env.STORAGE_REST_URL ||
    process.env.UPSTASH_URL;

  const token =
    process.env.UPSTASH_REDIS_REST_TOKEN ||
    process.env.KV_REST_API_TOKEN ||
    process.env.REDIS_TOKEN ||
    process.env.STORAGE_REST_TOKEN ||
    process.env.UPSTASH_TOKEN;

  if (url && token) {
    try {
      redisClient = new Redis({
        url,
        token,
      });
      return redisClient;
    } catch (e) {
      console.warn('[Redis] Failed to initialize Upstash Redis client, using in-memory store:', e);
      return null;
    }
  }

  return null;
}
