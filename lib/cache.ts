/**
 * Hybrid cache system: Memory + File System
 * - Memory cache: Fast, but lost on server restart
 * - File cache: Persistent, survives server restarts
 * This ensures only one API request per day even after server restarts
 */

import { getFileCachedData, setFileCachedData } from "./fileCache";

interface CacheEntry {
  data: any;
  timestamp: number;
  expiresAt: number;
}

const cache = new Map<string, CacheEntry>();

// Cache duration: 25 hours to ensure we only make one request per calendar day
// General users have only 10 requests per day, so we ensure max 1 request per day
// Using 25 hours instead of 24 ensures cache doesn't expire in the middle of the day
const CACHE_DURATION_MS = 25 * 60 * 60 * 1000; // 25 hours to ensure one request per calendar day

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
  try {
    const today = getTodayDateKey();
    return JSON.stringify({
      date: today, // Include date to ensure one request per day
      postedFrom: params.postedFrom || "",
      postedTo: params.postedTo || "",
      ptype: params.ptype || "",
      region: params.region || "",
      sector: params.sector || "",
      limit: params.limit || 10,
      offset: params.offset || 0,
    });
  } catch (error) {
    // Fallback: use simple string concatenation if JSON.stringify fails
    console.warn("Error generating cache key with JSON.stringify, using fallback:", error);
    return `cache_${params.postedFrom}_${params.limit || 10}_${params.offset || 0}`;
  }
}

/**
 * Get cached data if available and not expired
 * Hybrid approach: Check memory cache first, then file cache
 * This is async to support file I/O, but we maintain sync interface for memory cache
 * This function never throws - always returns null on error
 */
export async function getCachedData(key: string): Promise<any | null> {
  try {
    // First, check memory cache (fastest)
    const entry = cache.get(key);
    
    if (entry) {
      const now = Date.now();
      
      // Check if cache is expired
      if (now > entry.expiresAt) {
        cache.delete(key);
      } else {
        // Memory cache hit - return immediately
        return entry.data;
      }
    }
    
    // Memory cache miss - check file cache (persistent)
    try {
      const fileData = await getFileCachedData(key);
      if (fileData) {
        // Restore to memory cache for faster future access
        const now = Date.now();
        cache.set(key, {
          data: fileData,
          timestamp: now,
          expiresAt: now + CACHE_DURATION_MS,
        });
        return fileData;
      }
    } catch (error) {
      // File cache error - continue without it
      console.warn("File cache read error, using memory cache only:", error);
    }
    
    return null;
  } catch (error) {
    // Catch any unexpected errors - never throw
    console.warn("Unexpected error in getCachedData:", error);
    return null;
  }
}

/**
 * Store data in cache
 * Hybrid approach: Store in both memory and file cache
 * This function never throws - always succeeds (at least memory cache will work)
 */
export async function setCachedData(key: string, data: any): Promise<void> {
  try {
    const now = Date.now();
    const entry: CacheEntry = {
      data,
      timestamp: now,
      expiresAt: now + CACHE_DURATION_MS,
    };
    
    // Store in memory cache (fast) - this always works
    cache.set(key, entry);
    
    // Store in file cache (persistent) - don't await to avoid blocking
    setFileCachedData(key, data).catch((error) => {
      // Log but don't throw - memory cache is still working
      console.warn("File cache write error (memory cache still active):", error);
    });
  } catch (error) {
    // Catch any unexpected errors - never throw
    console.warn("Unexpected error in setCachedData:", error);
    // Still try to store in memory cache as fallback
    try {
      cache.set(key, {
        data,
        timestamp: Date.now(),
        expiresAt: Date.now() + CACHE_DURATION_MS,
      });
    } catch {
      // Even memory cache failed - log but don't throw
      console.error("Critical: Both memory and file cache failed");
    }
  }
}

/**
 * Clear expired cache entries (cleanup)
 * Cleans both memory and file cache
 */
export async function clearExpiredCache(): Promise<void> {
  const now = Date.now();
  
  // Clear expired memory cache
  for (const [key, entry] of cache.entries()) {
    if (now > entry.expiresAt) {
      cache.delete(key);
    }
  }
  
  // Clear expired file cache (async, don't block)
  import("./fileCache").then(({ clearExpiredFileCache }) => {
    clearExpiredFileCache().catch((error) => {
      console.warn("File cache cleanup error:", error);
    });
  });
}

/**
 * Clear all cache
 */
export function clearAllCache(): void {
  cache.clear();
}

/**
 * Get cache statistics
 */
export function getCacheStats() {
  return {
    size: cache.size,
    entries: Array.from(cache.entries()).map(([key, entry]) => ({
      key,
      age: Date.now() - entry.timestamp,
      expiresIn: entry.expiresAt - Date.now(),
    })),
  };
}

export { generateCacheKey };

