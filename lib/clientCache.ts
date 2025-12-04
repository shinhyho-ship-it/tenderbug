/**
 * Client-side cache using localStorage for general users
 * This helps reduce API calls by caching responses in the browser
 */

const CACHE_PREFIX = "tenderbug_cache_";
// Cache duration: 25 hours to ensure we only make one request per calendar day
// General users have only 10 requests per day, so we ensure max 1 request per day
// Using 25 hours instead of 24 ensures cache doesn't expire in the middle of the day
const CACHE_DURATION_MS = 25 * 60 * 60 * 1000; // 25 hours to ensure one request per calendar day

interface CacheEntry {
  data: any;
  timestamp: number;
  expiresAt: number;
}

/**
 * Get today's date in YYYY-MM-DD format for cache key
 * This ensures we only make one API request per day
 */
function getTodayDateKey(): string {
  const now = new Date();
  return now.toISOString().split("T")[0]; // YYYY-MM-DD format
}

/**
 * Generate cache key from request parameters
 * Includes today's date to ensure only one request per day
 */
function generateCacheKey(params: {
  postedFrom: string;
  postedTo?: string;
  ptype?: string;
  region?: string;
  sector?: string;
  limit?: number;
  offset?: number;
}): string {
  const today = getTodayDateKey();
  return JSON.stringify({
    date: today, // Include date to ensure one request per day
    postedFrom: params.postedFrom,
    postedTo: params.postedTo || "",
    ptype: params.ptype || "",
    region: params.region || "",
    sector: params.sector || "",
    limit: params.limit || 10,
    offset: params.offset || 0,
  });
}

/**
 * Get cached data from localStorage
 */
export function getCachedData(key: string): any | null {
  if (typeof window === "undefined") {
    return null; // Server-side: no localStorage
  }

  try {
    const cached = localStorage.getItem(CACHE_PREFIX + key);
    if (!cached) {
      return null;
    }

    const entry: CacheEntry = JSON.parse(cached);
    const now = Date.now();

    // Check if cache is expired
    if (now > entry.expiresAt) {
      localStorage.removeItem(CACHE_PREFIX + key);
      return null;
    }

    return entry.data;
  } catch {
    return null;
  }
}

/**
 * Store data in localStorage cache
 */
export function setCachedData(key: string, data: any): void {
  if (typeof window === "undefined") {
    return; // Server-side: no localStorage
  }

  try {
    const now = Date.now();
    const entry: CacheEntry = {
      data,
      timestamp: now,
      expiresAt: now + CACHE_DURATION_MS,
    };

    localStorage.setItem(CACHE_PREFIX + key, JSON.stringify(entry));
  } catch (error) {
    // localStorage might be full or unavailable
    console.warn("Failed to cache data:", error);
  }
}

/**
 * Clear expired cache entries
 */
export function clearExpiredCache(): void {
  if (typeof window === "undefined") {
    return;
  }

  try {
    const now = Date.now();
    const keysToRemove: string[] = [];

    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith(CACHE_PREFIX)) {
        try {
          const cached = localStorage.getItem(key);
          if (cached) {
            const entry: CacheEntry = JSON.parse(cached);
            if (now > entry.expiresAt) {
              keysToRemove.push(key);
            }
          }
        } catch {
          keysToRemove.push(key);
        }
      }
    }

    keysToRemove.forEach((key) => localStorage.removeItem(key));
  } catch {
    // Ignore errors
  }
}

/**
 * Clear all cache
 */
export function clearAllCache(): void {
  if (typeof window === "undefined") {
    return;
  }

  try {
    const keysToRemove: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith(CACHE_PREFIX)) {
        keysToRemove.push(key);
      }
    }
    keysToRemove.forEach((key) => localStorage.removeItem(key));
  } catch {
    // Ignore errors
  }
}

export { generateCacheKey };

