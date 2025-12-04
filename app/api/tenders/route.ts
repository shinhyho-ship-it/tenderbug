import { NextRequest, NextResponse } from "next/server";
import type { FetchTendersOptions } from "@/types/tender";
import { getCachedData, setCachedData, generateCacheKey, clearExpiredCache } from "@/lib/cache";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  
  // Clean up expired cache entries periodically (async, don't block)
  clearExpiredCache().catch((error) => {
    console.warn("Cache cleanup error:", error);
  });

  // Get API key from environment (server-side only)
  const apiKey = process.env.SAM_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "SAM_API_KEY environment variable is not set" },
      { status: 500 }
    );
  }

  // Extract query parameters
  const postedFrom = searchParams.get("postedFrom");
  if (!postedFrom) {
    return NextResponse.json(
      { error: "postedFrom parameter is required (format: YYYY-MM-DD)" },
      { status: 400 }
    );
  }

  const options: FetchTendersOptions = {
    postedFrom,
    postedTo: searchParams.get("postedTo") || undefined,
    ptype: searchParams.get("ptype") || undefined,
    region: searchParams.get("region") || undefined,
    sector: searchParams.get("sector") || undefined,
    limit: searchParams.get("limit")
      ? parseInt(searchParams.get("limit")!, 10)
      : 10, // Reduced default from 25 to 10 for general users
    offset: searchParams.get("offset")
      ? parseInt(searchParams.get("offset")!, 10)
      : 0,
  };

  // Check cache first to avoid unnecessary API calls
  // Allow bypassing cache with ?noCache=true query parameter (development only)
  const bypassCache = process.env.NODE_ENV === "development" && 
                      searchParams.get("noCache") === "true";
  
  // Generate cache key safely
  let cacheKey: string;
  try {
    cacheKey = generateCacheKey(options);
  } catch (error) {
    console.error("Error generating cache key:", error);
    // Continue without cache if key generation fails
    cacheKey = "";
  }
  
  const cachedResult = (bypassCache || !cacheKey) ? null : await getCachedData(cacheKey);
  
  if (cachedResult) {
    // Return cached data with a header indicating it's from cache
    return NextResponse.json(cachedResult, {
      headers: {
        "X-Cache": "HIT",
        "Cache-Control": "public, max-age=86400", // 24 hours
      },
    });
  }

  // Convert date from YYYY-MM-DD to MM/dd/yyyy format (required by SAM.gov API)
  const convertToSAMDateFormat = (dateStr: string): string => {
    // Validate input format (YYYY-MM-DD)
    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
    if (!dateRegex.test(dateStr)) {
      throw new Error(`Invalid date format: ${dateStr}. Expected YYYY-MM-DD`);
    }
    
    const [year, month, day] = dateStr.split("-");
    return `${month}/${day}/${year}`;
  };

  // Validate and convert dates
  let samPostedFrom: string;
  let samPostedTo: string | undefined;
  
  try {
    samPostedFrom = convertToSAMDateFormat(postedFrom);
    if (options.postedTo) {
      samPostedTo = convertToSAMDateFormat(options.postedTo);
    } else {
      // If postedTo is not provided, set it to today's date (within 1 year limit)
      const today = new Date();
      const postedFromDate = new Date(postedFrom);
      const daysDiff = Math.floor((today.getTime() - postedFromDate.getTime()) / (1000 * 60 * 60 * 24));
      
      if (daysDiff > 365) {
        // If more than 1 year, set postedTo to 1 year from postedFrom
        const oneYearLater = new Date(postedFromDate);
        oneYearLater.setFullYear(oneYearLater.getFullYear() + 1);
        samPostedTo = convertToSAMDateFormat(oneYearLater.toISOString().split("T")[0]);
      } else {
        samPostedTo = convertToSAMDateFormat(today.toISOString().split("T")[0]);
      }
    }
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Invalid date format" },
      { status: 400 }
    );
  }

  // Build SAM API URL
  const SAM_API_BASE_URL =
    process.env.NEXT_PUBLIC_SAM_API_ENV === "alpha"
      ? "https://api-alpha.sam.gov/opportunities/v2/search"
      : "https://api.sam.gov/opportunities/v2/search";

  // Build query parameters (using SAM.gov date format: MM/dd/yyyy)
  const params = new URLSearchParams({
    api_key: apiKey,
    postedFrom: samPostedFrom,
    postedTo: samPostedTo,
    limit: (options.limit || 25).toString(),
    offset: (options.offset || 0).toString(),
  });
  if (options.ptype) {
    params.append("ptype", options.ptype);
  }
  if (options.region) {
    params.append("state", options.region);
  }
  if (options.sector) {
    params.append("ncode", options.sector);
  }

  try {
    const response = await fetch(`${SAM_API_BASE_URL}?${params.toString()}`, {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
    });

    if (!response.ok) {
      const errorText = await response.text();
      let errorDetails: any = { raw: errorText };
      
      // Parse rate limit error (429) to extract next access time
      if (response.status === 429) {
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
      }
      
      return NextResponse.json(
        {
          error: `SAM API error: ${response.status} ${response.statusText}`,
          details: errorDetails,
          statusCode: response.status,
        },
        { status: response.status }
      );
    }

    const data = await response.json();

    // Log response for debugging (commented out to reduce console noise during testing)
    // console.log("SAM.gov API Response structure:", {
    //   isArray: Array.isArray(data),
    //   hasData: data?.data !== undefined,
    //   dataType: typeof data,
    //   keys: data && typeof data === "object" ? Object.keys(data) : [],
    // });

    // Validate response structure
    if (!data || typeof data !== "object") {
      return NextResponse.json(
        { 
          error: "Invalid API response format",
          details: "Response is not a valid object",
        },
        { status: 500 }
      );
    }

    // SAM.gov API v2 response structure (based on actual API response)
    // Response format: { opportunitiesData: [...], totalRecords: number, limit: number, offset: number, links: [...] }
    let opportunities: any[] = [];
    let totalRecords = 0;
    let limit = options.limit || 25;
    let offset = options.offset || 0;
    let links: any[] = [];

    // Handle different possible response structures
    if (Array.isArray(data)) {
      // Response is directly an array (unlikely but possible)
      opportunities = data;
      totalRecords = data.length;
    } else if (data.opportunitiesData !== undefined) {
      // Standard SAM.gov API v2 response structure (actual field name)
      if (Array.isArray(data.opportunitiesData)) {
        opportunities = data.opportunitiesData;
        totalRecords = data.totalRecords ?? 0;
        limit = data.limit ?? limit;
        offset = data.offset ?? offset;
        links = Array.isArray(data.links) ? data.links : [];
      } else {
        // opportunitiesData exists but is not an array
        opportunities = [];
        totalRecords = data.totalRecords ?? 0;
      }
    } else if (data.data !== undefined) {
      // Fallback: some versions might use 'data' instead of 'opportunitiesData'
      if (Array.isArray(data.data)) {
        opportunities = data.data;
        totalRecords = data.totalRecords ?? 0;
        limit = data.limit ?? limit;
        offset = data.offset ?? offset;
        links = Array.isArray(data.links) ? data.links : (Array.isArray(data.link) ? data.link : []);
      } else {
        opportunities = [];
        totalRecords = data.totalRecords ?? 0;
      }
    } else {
      // Unexpected structure - return empty result rather than error
      opportunities = [];
      totalRecords = 0;
    }

    // Log first opportunity's raw data for debugging (only in development)
    // Enable detailed logging by setting DEBUG_SAM_API=true in .env.local
    if (opportunities.length > 0 && process.env.NODE_ENV === "development" && process.env.DEBUG_SAM_API === "true") {
      const firstOpp = opportunities[0];
      console.log("=== SAM.gov API Response Analysis ===");
      console.log("Total opportunities:", opportunities.length);
      console.log("First opportunity keys:", Object.keys(firstOpp));
      console.log("Full first opportunity:", JSON.stringify(firstOpp, null, 2));
      console.log("=== End of API Response Analysis ===");
    }

    // Transform SAM.gov API response to our Tender type
    // Based on SAM.gov API v2 documentation field names
    const transformedData = opportunities.map((opp: any) => {
      try {
        // Safety check: skip null/undefined entries
        if (!opp || typeof opp !== "object") {
          return null;
        }
        // Handle placeOfPerformance which can be object or null
        const placeOfPerformance = opp.placeOfPerformance;
        const officeAddress = opp.officeAddress;
      
      // Extract region - can be string, object with code/name, or null
      let region: string | undefined;
      if (typeof placeOfPerformance?.state === "string") {
        region = placeOfPerformance.state;
      } else if (typeof officeAddress?.state === "string") {
        region = officeAddress.state;
      } else if (typeof opp.state === "string") {
        region = opp.state;
      } else if (placeOfPerformance?.country?.code) {
        // Fallback to country code if state not available
        region = placeOfPerformance.country.code;
      } else if (officeAddress?.countryCode) {
        region = officeAddress.countryCode;
      }
      
      // Handle description - can be URL or text
      let summary: string | undefined;
      if (opp.description) {
        // If description is a URL, don't use it as summary
        if (typeof opp.description === "string" && !opp.description.startsWith("http")) {
          summary = opp.description;
        } else if (opp.summary && typeof opp.summary === "string" && !opp.summary.startsWith("http")) {
          summary = opp.summary;
        }
      }

      // Extract classification information
      // Use actual SAM.gov API field names found in response
      const classification = {
        originalSetAside: opp.typeOfSetAside || opp.setAside || opp.originalSetAside || opp.setAsideCode || undefined,
        originalSetAsideDescription: opp.typeOfSetAsideDescription || undefined,
        productServiceCode: opp.classificationCode || opp.productServiceCode || opp.psc || opp.pscCode || undefined,
        naicsCode: (opp.naicsCodes && Array.isArray(opp.naicsCodes) && opp.naicsCodes.length > 0) 
          ? opp.naicsCodes[0] 
          : (opp.naicsCode || opp.ncode || undefined),
        naicsCodes: (opp.naicsCodes && Array.isArray(opp.naicsCodes) && opp.naicsCodes.length > 0)
          ? opp.naicsCodes
          : undefined,
        placeOfPerformance: placeOfPerformance ? {
          state: typeof placeOfPerformance.state === "string" ? placeOfPerformance.state : undefined,
          country: typeof placeOfPerformance.country === "string" 
            ? placeOfPerformance.country 
            : placeOfPerformance.country?.code || placeOfPerformance.country?.name || undefined,
          city: typeof placeOfPerformance.city === "string" ? placeOfPerformance.city : undefined,
          zip: typeof placeOfPerformance.zip === "string" ? placeOfPerformance.zip : undefined,
        } : undefined,
        initiative: opp.initiative || opp.initiativeCode || undefined,
      };

      // Extract contact information
      // SAM.gov API uses pointOfContact as an array
      const pointOfContact = opp.pointOfContact;
      let contactInformation: any = undefined;
      
      if (Array.isArray(pointOfContact) && pointOfContact.length > 0) {
        // Use first contact (usually primary)
        const primaryContact = pointOfContact[0];
        contactInformation = {
          name: primaryContact.fullName || primaryContact.name || undefined,
          email: primaryContact.email || primaryContact.emailAddress || undefined,
          phone: primaryContact.phone || primaryContact.phoneNumber || primaryContact.telephone || undefined,
          fax: primaryContact.fax || primaryContact.faxNumber || undefined,
          type: primaryContact.type || undefined,
          title: primaryContact.title || undefined,
        };
      } else if (pointOfContact && typeof pointOfContact === "object") {
        // Fallback: if it's a single object instead of array
        contactInformation = {
          name: pointOfContact.fullName || pointOfContact.name || undefined,
          email: pointOfContact.email || pointOfContact.emailAddress || undefined,
          phone: pointOfContact.phone || pointOfContact.phoneNumber || pointOfContact.telephone || undefined,
          fax: pointOfContact.fax || pointOfContact.faxNumber || undefined,
          type: pointOfContact.type || undefined,
          title: pointOfContact.title || undefined,
        };
      } else {
        // Try other field names
        const contactInfo = opp.contact || opp.contactInfo;
        if (contactInfo) {
          contactInformation = {
            name: contactInfo.name || contactInfo.fullName || contactInfo.contactName || undefined,
            email: contactInfo.email || contactInfo.emailAddress || undefined,
            phone: contactInfo.phone || contactInfo.phoneNumber || contactInfo.telephone || undefined,
            fax: contactInfo.fax || contactInfo.faxNumber || undefined,
            address: contactInfo.address || contactInfo.streetAddress || undefined,
          };
        }
      }

      // Extract attachments/links
      // Filter out API endpoint links (require API key) and only include user-accessible links
      const attachments: Array<{ name?: string; url?: string; type?: string }> = [];
      
      // Helper function to check if URL is an API endpoint (should be filtered out)
      const isApiEndpoint = (url: string | undefined): boolean => {
        if (!url) return true; // Filter out undefined/null URLs
        const lowerUrl = url.toLowerCase();
        // Filter out all SAM.gov API endpoints
        return lowerUrl.includes("api.sam.gov") || 
               lowerUrl.includes("/opportunities/v") || 
               lowerUrl.includes("api_key=") ||
               (lowerUrl.includes("noticeid=") && lowerUrl.includes("/search")) ||
               lowerUrl.includes("/prod/opportunities/") ||
               lowerUrl.includes("/opportunities/v1/") ||
               lowerUrl.includes("/opportunities/v2/") ||
               lowerUrl.includes("noticedesc") ||
               (lowerUrl.includes("rel") && lowerUrl.includes("self")); // Exclude "self" links
      };
      
      // Helper function to add attachment if it's not an API endpoint
      const addAttachment = (name: string | undefined, url: string | undefined, type: string | undefined) => {
        if (url && !isApiEndpoint(url)) {
          attachments.push({
            name: name || "Link",
            url: url,
            type: type || "link",
          });
        }
      };
      
      // Check for actual attachments
      if (Array.isArray(opp.attachments)) {
        opp.attachments.forEach((att: any) => {
          const url = att.url || att.link || att.href;
          if (url && !isApiEndpoint(url)) {
            attachments.push({
              name: att.name || att.fileName || att.title || "Attachment",
              url: url,
              type: att.type || att.fileType || att.mimeType || "attachment",
            });
          }
        });
      }
      
      // Check for resourceLinks (actual document links)
      if (opp.resourceLinks && Array.isArray(opp.resourceLinks)) {
        opp.resourceLinks.forEach((link: any) => {
          const url = link.url || link.href || link.link;
          addAttachment(link.name || link.title || "Resource", url, link.type || "resource");
        });
      }
      
      // Check for additionalInfoLink
      if (opp.additionalInfoLink) {
        const url = typeof opp.additionalInfoLink === "string" 
          ? opp.additionalInfoLink 
          : (opp.additionalInfoLink.url || opp.additionalInfoLink.href);
        addAttachment("Additional Information", url, "info");
      }
      
      // Filter links array - exclude ALL API endpoints (like "self" links)
      // SAM.gov API's links array typically only contains API endpoint links, not user-accessible documents
      if (Array.isArray(opp.links)) {
        opp.links.forEach((link: any) => {
          const url = link.url || link.href || link.link;
          // Exclude all API-related links (self, search endpoints, etc.)
          // Only include if it's clearly a document or external resource link
          if (url && link.rel !== "self" && !isApiEndpoint(url)) {
            // Additional check: only include if it looks like a document or external link
            const lowerUrl = url.toLowerCase();
            const isDocumentLink = lowerUrl.includes(".pdf") || 
                                  lowerUrl.includes(".doc") || 
                                  lowerUrl.includes(".xls") ||
                                  lowerUrl.includes("sam.gov/workspace") ||
                                  lowerUrl.includes("sam.gov/content") ||
                                  (!lowerUrl.includes("api.sam.gov") && !lowerUrl.includes("/opportunities/"));
            
            if (isDocumentLink) {
              attachments.push({
                name: link.name || link.title || link.rel || "Link",
                url: url,
                type: link.type || "link",
              });
            }
          }
        });
      }
      
      // Check for documents
      if (opp.documents && Array.isArray(opp.documents)) {
        opp.documents.forEach((doc: any) => {
          const url = doc.url || doc.link || doc.href;
          if (url && !isApiEndpoint(url)) {
            attachments.push({
              name: doc.name || doc.fileName || doc.title || "Document",
              url: url,
              type: doc.type || doc.fileType || "document",
            });
          }
        });
      }

      // Extract office information
      // SAM.gov API provides officeAddress object
      const office = opp.office || opp.officeName || 
                    (officeAddress ? `${officeAddress.city || ""}, ${officeAddress.state || ""}`.trim().replace(/^,\s*|,\s*$/g, "") : undefined) ||
                    undefined;

      // Extract department/agency
      // SAM.gov API provides fullParentPathName: "DEPT OF DEFENSE.DEPT OF THE NAVY..."
      const department = opp.fullParentPathName ? 
                        opp.fullParentPathName.split(".")[0] || undefined : // First part (e.g., "DEPT OF DEFENSE")
                        (opp.department || opp.agency || opp.organization || opp.orgName || 
                         opp.departmentName || opp.agencyName || undefined);
      
      // Extract sub-tier from fullParentPathCode
      const subTier = opp.fullParentPathCode || opp.subTier || opp.subTierCode || undefined;

      // Extract related notice
      const relatedNotice = opp.relatedNotice || opp.relatedNotices || 
                           opp.parentNoticeId || opp.parentNotice || undefined;

      // Extract inactive dates
      const inactiveDates = opp.inactiveDate || opp.inactiveDates || 
                           (opp.inactiveFrom && opp.inactiveTo ? [opp.inactiveFrom, opp.inactiveTo] : undefined);

      const transformed = {
        noticeId: opp.noticeId || opp.noticeID || "",
        solicitationNumber: opp.solicitationNumber || opp.solnum || "",
        title: opp.title || "",
        postedDate: opp.postedDate || opp.publishedDate || "",
        responseDeadlineDate: opp.responseDeadLine || opp.responseDeadlineDate || opp.rdl || undefined,
        region,
        sector: opp.naicsCode || opp.ncode || undefined,
        uiLink: opp.uiLink || "",
        summary,
        // Additional fields
        isActive: opp.active !== undefined ? opp.active : (opp.isActive !== undefined ? opp.isActive : (opp.status === "active" || opp.status === "Active")),
        relatedNotice,
        contractOpportunityType: opp.ptype || opp.contractType || opp.opportunityType || opp.type || undefined,
        inactiveDates,
        inactivePolicy: opp.inactivePolicy || undefined,
        department,
        subTier: subTier || undefined,
        majorCommand: opp.majorCommand || opp.command || undefined,
        subCommand1: opp.subCommand1 || opp.subCommand || undefined,
        subCommand2: opp.subCommand2 || undefined,
        subCommand3: opp.subCommand3 || undefined,
        office,
        classification: Object.keys(classification).some(key => classification[key as keyof typeof classification] !== undefined) 
          ? classification 
          : undefined,
        contactInformation,
        attachments: attachments.length > 0 ? attachments : undefined,
        // Include raw data for debugging (only in development)
        raw: process.env.NODE_ENV === "development" ? opp : undefined,
      };

      // Log extracted additional fields for first item (development only, if DEBUG_SAM_API=true)
      if (process.env.NODE_ENV === "development" && 
          process.env.DEBUG_SAM_API === "true" && 
          opportunities.indexOf(opp) === 0) {
        console.log("=== Extracted Additional Fields ===");
        console.log("isActive:", transformed.isActive);
        console.log("contractOpportunityType:", transformed.contractOpportunityType);
        console.log("department:", transformed.department);
        console.log("office:", transformed.office);
        console.log("subTier:", transformed.subTier);
        console.log("classification:", transformed.classification);
        console.log("contactInformation:", transformed.contactInformation);
        console.log("attachments:", transformed.attachments);
        console.log("=== End of Extracted Fields ===");
      }

        return transformed;
      } catch (error) {
        // Log error but don't break the entire response
        console.warn("Error transforming opportunity:", error, "Opportunity data:", opp);
        return null;
      }
    }).filter((item) => item !== null); // Filter out null entries from failed transformations

    const responseData = {
      totalRecords,
      limit,
      offset,
      data: transformedData,
      link: links,
    };

    // Cache the response to avoid future API calls
    // File cache write is non-blocking, but we await to ensure it's initiated
    // Don't let cache errors break the response
    if (cacheKey) {
      setCachedData(cacheKey, responseData).catch((error) => {
        console.warn("Cache write error (response still returned):", error);
      });
    }

    return NextResponse.json(responseData, {
      headers: {
        "X-Cache": "MISS",
        "Cache-Control": "public, max-age=86400", // 24 hours
      },
    });
  } catch (error) {
    console.error("Error fetching tenders:", error);
    return NextResponse.json(
      {
        error: "Failed to fetch tenders",
        details: error instanceof Error ? error.message : String(error),
      },
      { status: 500 }
    );
  }
}

