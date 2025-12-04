import type { ApiResponse, FetchTendersOptions, TenderDetails } from "@/types/tender";
import { getCachedData, setCachedData, generateCacheKey } from "@/lib/clientCache";

/**
 * Fetch tenders from SAM.gov API via Next.js API route
 * This function calls the server-side API route which handles the API key securely
 * Includes client-side caching to minimize API calls for general users
 */
export async function fetchTenders(
  options: FetchTendersOptions
): Promise<ApiResponse> {
  const { postedFrom, postedTo, ptype, region, sector, limit = 10, offset = 0 } = options;
  
  // Check client-side cache first
  const cacheKey = generateCacheKey(options);
  const cachedResult = getCachedData(cacheKey);
  
  if (cachedResult) {
    return cachedResult;
  }

  // Validate required field
  if (!postedFrom) {
    throw new Error("postedFrom is required (format: YYYY-MM-DD)");
  }

  // Validate date format
  const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
  if (!dateRegex.test(postedFrom)) {
    throw new Error("postedFrom must be in YYYY-MM-DD format");
  }
  if (postedTo && !dateRegex.test(postedTo)) {
    throw new Error("postedTo must be in YYYY-MM-DD format");
  }

  // Build query parameters for API route
  const params = new URLSearchParams({
    postedFrom,
    limit: limit.toString(),
    offset: offset.toString(),
  });

  if (postedTo) {
    params.append("postedTo", postedTo);
  }
  if (ptype) {
    params.append("ptype", ptype);
  }
  if (region) {
    params.append("region", region);
  }
  if (sector) {
    params.append("sector", sector);
  }

  try {
    // Call Next.js API route (server-side)
    const response = await fetch(`/api/tenders?${params.toString()}`, {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      
      // Handle rate limit error (429) with more details
      if (response.status === 429 && errorData.details) {
        const details = errorData.details;
        let errorMessage = errorData.error || "Rate limit exceeded";
        
        if (details.nextAccessTime) {
          const nextAccess = new Date(details.nextAccessTime);
          errorMessage += `. Next access available: ${nextAccess.toLocaleString()}`;
        } else if (details.description) {
          errorMessage += `. ${details.description}`;
        }
        
        throw new Error(errorMessage);
      }
      
      throw new Error(
        errorData.error || `API error: ${response.status} ${response.statusText}`
      );
    }

    const data: ApiResponse = await response.json();

    // Validate response structure
    if (!data || typeof data !== "object") {
      throw new Error("Invalid API response format");
    }

    // Ensure data array exists
    if (!Array.isArray(data.data)) {
      throw new Error("API response missing data array");
    }

    const result = {
      totalRecords: data.totalRecords ?? 0,
      limit: data.limit ?? limit,
      offset: data.offset ?? offset,
      data: data.data,
      link: data.link,
    };

    // Cache the result on client-side
    setCachedData(cacheKey, result);

    return result;
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error(`Failed to fetch tenders: ${String(error)}`);
  }
}

/**
 * Fetch tender details by noticeId
 * Includes client-side caching to minimize API calls
 */
export async function fetchTenderDetails(noticeId: string): Promise<TenderDetails> {
  if (!noticeId) {
    throw new Error("noticeId is required");
  }

  // Check client-side cache first
  // Include today's date in cache key to ensure only one request per day
  const today = new Date().toISOString().split("T")[0]; // YYYY-MM-DD format
  const cacheKey = `tender_details_${noticeId}_${today}`;
  const cachedResult = getCachedData(cacheKey);

  if (cachedResult) {
    return cachedResult;
  }

  try {
    const response = await fetch(`/api/tenders/${noticeId}`, {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      
      // Handle rate limit error (429) - check cache first
      if (response.status === 429) {
        // Try to get cached data even if API call failed
        const cachedData = getCachedData(cacheKey);
        if (cachedData) {
          console.warn("Rate limit exceeded, but returning cached data");
          return cachedData;
        }
        
        throw new Error("Rate limit exceeded. Please try again later.");
      }
      
      throw new Error(
        errorData.error || `API error: ${response.status} ${response.statusText}`
      );
    }

    const data: TenderDetails = await response.json();

    // Cache the result on client-side
    setCachedData(cacheKey, data);

    return data;
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error(`Failed to fetch tender details: ${String(error)}`);
  }
}
