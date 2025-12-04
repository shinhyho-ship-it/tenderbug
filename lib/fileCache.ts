/**
 * File system cache for API responses
 * Provides persistent cache that survives server restarts
 * Used as fallback when memory cache is not available
 */

import { promises as fs } from "fs";
import path from "path";
import crypto from "crypto";

// Get cache directory - only available on server-side
function getCacheDir(): string | null {
  // process.cwd() is only available on server-side (Node.js)
  // This function should only be called from API routes (server-side)
  try {
    if (typeof process === "undefined" || !process.cwd) {
      return null;
    }
    return path.join(process.cwd(), ".cache", "tenderbug");
  } catch (error) {
    console.warn("Failed to get cache directory:", error);
    return null;
  }
}

const CACHE_DURATION_MS = 25 * 60 * 60 * 1000; // 25 hours to ensure one request per calendar day

interface CacheEntry {
  data: any;
  timestamp: number;
  expiresAt: number;
}

/**
 * Ensure cache directory exists
 */
async function ensureCacheDir(): Promise<boolean> {
  try {
    const cacheDir = getCacheDir();
    if (!cacheDir) {
      return false; // Cache directory not available
    }
    await fs.mkdir(cacheDir, { recursive: true });
    return true;
  } catch (error) {
    // Directory might already exist, ignore error
    const err = error as NodeJS.ErrnoException;
    if (err.code !== "EEXIST") {
      // Log error but don't throw - file cache is optional
      // Memory cache will still work
      console.warn("Failed to create cache directory:", error);
      return false;
    }
    return true;
  }
}

/**
 * Generate file path from cache key
 * Uses hash of key to avoid filesystem issues with special characters
 */
function getCacheFilePath(key: string): string | null {
  // Create a safe filename from cache key
  // Use a simple hash to avoid filesystem issues
  try {
    const hash = crypto.createHash("md5").update(key).digest("hex");
    const cacheDir = getCacheDir();
    if (!cacheDir) {
      return null;
    }
    return path.join(cacheDir, `${hash}.json`);
  } catch (error) {
    console.warn("Failed to generate cache file path:", error);
    return null;
  }
}

/**
 * Get cached data from file system
 * Returns null if cache doesn't exist or is expired
 */
export async function getFileCachedData(key: string): Promise<any | null> {
  try {
    const cacheDirAvailable = await ensureCacheDir();
    if (!cacheDirAvailable) {
      return null; // File cache not available, use memory cache only
    }
    
    const filePath = getCacheFilePath(key);
    if (!filePath) {
      return null; // Failed to generate file path
    }
    
    try {
      const fileContent = await fs.readFile(filePath, "utf-8");
      const entry: CacheEntry = JSON.parse(fileContent);
      
      const now = Date.now();
      
      // Check if cache is expired
      if (now > entry.expiresAt) {
        // Delete expired file
        try {
          await fs.unlink(filePath);
        } catch {
          // Ignore deletion errors
        }
        return null;
      }
      
      return entry.data;
    } catch (error) {
      // File doesn't exist or is invalid
      if ((error as NodeJS.ErrnoException).code === "ENOENT") {
        return null;
      }
      // Invalid JSON or other error
      return null;
    }
  } catch (error) {
    // File system error - return null (fallback to API)
    console.warn("File cache read error:", error);
    return null;
  }
}

/**
 * Store data in file system cache
 */
export async function setFileCachedData(key: string, data: any): Promise<void> {
  try {
    const cacheDirAvailable = await ensureCacheDir();
    if (!cacheDirAvailable) {
      return; // File cache not available, use memory cache only
    }
    
    const filePath = getCacheFilePath(key);
    if (!filePath) {
      return; // Failed to generate file path
    }
    
    const now = Date.now();
    const entry: CacheEntry = {
      data,
      timestamp: now,
      expiresAt: now + CACHE_DURATION_MS,
    };
    
    // Write atomically using temporary file then rename
    const tempPath = `${filePath}.tmp`;
    await fs.writeFile(tempPath, JSON.stringify(entry), "utf-8");
    await fs.rename(tempPath, filePath);
  } catch (error) {
    // File system error - log but don't throw (memory cache will still work)
    console.warn("File cache write error:", error);
  }
}

/**
 * Clear expired cache files
 */
export async function clearExpiredFileCache(): Promise<void> {
  try {
    const cacheDirAvailable = await ensureCacheDir();
    if (!cacheDirAvailable) {
      return; // File cache not available
    }
    
    const cacheDir = getCacheDir();
    if (!cacheDir) {
      return; // Cache directory not available
    }
    
    const files = await fs.readdir(cacheDir);
    const now = Date.now();
    
    for (const file of files) {
      if (!file.endsWith(".json")) continue;
      
      try {
        const filePath = path.join(cacheDir, file);
        const fileContent = await fs.readFile(filePath, "utf-8");
        const entry: CacheEntry = JSON.parse(fileContent);
        
        if (now > entry.expiresAt) {
          await fs.unlink(filePath);
        }
      } catch {
        // Invalid file or read error - try to delete it
        try {
          await fs.unlink(path.join(cacheDir, file));
        } catch {
          // Ignore deletion errors
        }
      }
    }
  } catch (error) {
    // Directory doesn't exist or other error - ignore
    console.warn("File cache cleanup error:", error);
  }
}

/**
 * Clear all file cache
 */
export async function clearAllFileCache(): Promise<void> {
  try {
    const cacheDirAvailable = await ensureCacheDir();
    if (!cacheDirAvailable) {
      return; // File cache not available
    }
    
    const cacheDir = getCacheDir();
    if (!cacheDir) {
      return; // Cache directory not available
    }
    
    const files = await fs.readdir(cacheDir);
    
    for (const file of files) {
      if (file.endsWith(".json") || file.endsWith(".tmp")) {
        try {
          await fs.unlink(path.join(cacheDir, file));
        } catch {
          // Ignore deletion errors
        }
      }
    }
  } catch (error) {
    console.warn("File cache clear error:", error);
  }
}

/**
 * Get file cache statistics
 */
export async function getFileCacheStats() {
  try {
    const cacheDirAvailable = await ensureCacheDir();
    if (!cacheDirAvailable) {
      return {
        totalFiles: 0,
        validFiles: 0,
        expiredFiles: 0,
        totalSize: 0,
      };
    }
    
    const cacheDir = getCacheDir();
    if (!cacheDir) {
      return {
        totalFiles: 0,
        validFiles: 0,
        expiredFiles: 0,
        totalSize: 0,
      };
    }
    
    const files = await fs.readdir(cacheDir);
    const stats = {
      totalFiles: 0,
      validFiles: 0,
      expiredFiles: 0,
      totalSize: 0,
    };
    
    const now = Date.now();
    
    for (const file of files) {
      if (!file.endsWith(".json")) continue;
      
      stats.totalFiles++;
      try {
        const filePath = path.join(cacheDir, file);
        const fileStat = await fs.stat(filePath);
        stats.totalSize += fileStat.size;
        
        const fileContent = await fs.readFile(filePath, "utf-8");
        const entry: CacheEntry = JSON.parse(fileContent);
        
        if (now > entry.expiresAt) {
          stats.expiredFiles++;
        } else {
          stats.validFiles++;
        }
      } catch {
        // Invalid file
      }
    }
    
    return stats;
  } catch (error) {
    return {
      totalFiles: 0,
      validFiles: 0,
      expiredFiles: 0,
      totalSize: 0,
    };
  }
}

