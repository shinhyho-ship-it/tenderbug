import { NextRequest, NextResponse } from "next/server";
import { getCachedData, setCachedData, generateCacheKey } from "@/lib/cache";

/**
 * Get tender details by noticeId
 * Endpoint: /api/tenders/[noticeId]
 */
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ noticeId: string }> }
) {
  const { noticeId } = await params;

  if (!noticeId) {
    return NextResponse.json(
      { error: "noticeId parameter is required" },
      { status: 400 }
    );
  }

  // Get API key from environment
  const apiKey = process.env.SAM_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "SAM_API_KEY environment variable is not set" },
      { status: 500 }
    );
  }

  // Check cache first
  // Include today's date in cache key to ensure only one request per day
  const today = new Date().toISOString().split("T")[0]; // YYYY-MM-DD format
  const cacheKey = `tender_details_${noticeId}_${today}`;
  const cachedResult = await getCachedData(cacheKey);
  
  if (cachedResult) {
    return NextResponse.json(cachedResult, {
      headers: {
        "X-Cache": "HIT",
        "Cache-Control": "public, max-age=86400", // 1 day (24 hours)
      },
    });
  }

  // Build SAM.gov API URL for notice description
  const SAM_API_BASE_URL =
    process.env.NEXT_PUBLIC_SAM_API_ENV === "alpha"
      ? "https://api-alpha.sam.gov"
      : "https://api.sam.gov";

  // Try v1 endpoint first (most common)
  const descriptionUrl = `${SAM_API_BASE_URL}/prod/opportunities/v1/noticedesc?noticeid=${noticeId}&api_key=${apiKey}`;

  try {
    const response = await fetch(descriptionUrl, {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
    });

    if (!response.ok) {
      // Handle rate limit error (429) - return cached data if available, otherwise return error
      if (response.status === 429) {
        const errorText = await response.text();
        let errorDetails: any = { raw: errorText };
        
        try {
          const errorJson = JSON.parse(errorText);
          errorDetails = {
            code: errorJson.code,
            message: errorJson.message,
            description: errorJson.description,
            nextAccessTime: errorJson.nextAccessTime,
          };
        } catch {
          // If parsing fails, use raw text
        }

        // Re-check cache in case file cache has the data
        const retryCacheResult = await getCachedData(cacheKey);
        if (retryCacheResult) {
          return NextResponse.json(retryCacheResult, {
            headers: {
              "X-Cache": "HIT",
              "X-Rate-Limit": "exceeded",
              "Cache-Control": "public, max-age=86400", // 1 day (24 hours)
            },
          });
        }

        // No cached data available, return rate limit error
        return NextResponse.json(
          {
            error: `SAM API error: ${response.status} ${response.statusText}`,
            details: errorDetails,
            statusCode: response.status,
          },
          { status: response.status }
        );
      }

      // If v1 fails with 404, try v2 endpoint
      if (response.status === 404) {
        const v2Url = `${SAM_API_BASE_URL}/opportunities/v2/noticedesc?noticeid=${noticeId}&api_key=${apiKey}`;
        const v2Response = await fetch(v2Url, {
          method: "GET",
          headers: {
            Accept: "application/json",
          },
        });

        if (!v2Response.ok) {
          // Handle rate limit for v2 as well
          if (v2Response.status === 429) {
            // Re-check cache in case file cache has the data
            const retryCacheResult = await getCachedData(cacheKey);
            if (retryCacheResult) {
              return NextResponse.json(retryCacheResult, {
                headers: {
                  "X-Cache": "HIT",
                  "X-Rate-Limit": "exceeded",
                  "Cache-Control": "public, max-age=86400", // 1 day (24 hours)
                },
              });
            }
          }

          const errorText = await v2Response.text();
          return NextResponse.json(
            {
              error: `SAM API error: ${v2Response.status} ${v2Response.statusText}`,
              details: errorText,
            },
            { status: v2Response.status }
          );
        }

        const v2Data = await v2Response.json();
        const responseData = {
          noticeId,
          description: v2Data.description || v2Data.content || "",
          raw: v2Data,
        };

        // Cache the response
        // File cache write is non-blocking, but we await to ensure it's initiated
        await setCachedData(cacheKey, responseData);

        return NextResponse.json(responseData, {
          headers: {
            "X-Cache": "MISS",
            "Cache-Control": "public, max-age=86400", // 1 day (24 hours)
          },
        });
      }

      const errorText = await response.text();
      return NextResponse.json(
        {
          error: `SAM API error: ${response.status} ${response.statusText}`,
          details: errorText,
        },
        { status: response.status }
      );
    }

    const data = await response.json();

    // Handle different response formats
    const description =
      data.description ||
      data.content ||
      data.noticeDescription ||
      data.text ||
      "";

    const responseData = {
      noticeId,
      description,
      raw: data,
    };

    // Cache the response
    // File cache write is non-blocking, but we await to ensure it's initiated
    await setCachedData(cacheKey, responseData);

    return NextResponse.json(responseData, {
      headers: {
        "X-Cache": "MISS",
        "Cache-Control": "public, max-age=86400", // 1 day (24 hours)
      },
    });
  } catch (error) {
    console.error("Error fetching tender details:", error);
    return NextResponse.json(
      {
        error: "Failed to fetch tender details",
        details: error instanceof Error ? error.message : String(error),
      },
      { status: 500 }
    );
  }
}

