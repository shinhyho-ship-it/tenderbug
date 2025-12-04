"use client";

import { useState } from "react";
import type { Tender } from "@/types/tender";
import { fetchTenderDetails } from "@/lib/api";

interface TenderItemProps {
  tender: Tender;
}

export default function TenderItem({ tender }: TenderItemProps) {
  const [showDetails, setShowDetails] = useState(false);
  const [showAdditionalInfo, setShowAdditionalInfo] = useState(false);
  const [details, setDetails] = useState<string | null>(null);
  const [loadingDetails, setLoadingDetails] = useState(false);
  const [detailsError, setDetailsError] = useState<string | null>(null);
  const formatDate = (dateString?: string) => {
    if (!dateString) return "N/A";
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      });
    } catch {
      return dateString;
    }
  };

  const handleToggleDetails = async () => {
    if (showDetails) {
      setShowDetails(false);
      return;
    }

    // If details already loaded, just show them
    if (details) {
      setShowDetails(true);
      return;
    }

    // Load details
    setLoadingDetails(true);
    setDetailsError(null);
    try {
      const detailsData = await fetchTenderDetails(tender.noticeId);
      setDetails(detailsData.description || "No description available.");
      setShowDetails(true);
    } catch (err) {
      setDetailsError(
        err instanceof Error ? err.message : "Failed to load details"
      );
    } finally {
      setLoadingDetails(false);
    }
  };

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
      <div className="mb-3">
        <h3 className="mb-2 text-lg font-semibold text-gray-900">
          <a
            href={tender.uiLink}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-600 hover:underline"
          >
            {tender.title}
          </a>
        </h3>
        {tender.solicitationNumber && (
          <p className="text-sm text-gray-500">
            Solicitation #: {tender.solicitationNumber}
          </p>
        )}
      </div>

      {tender.summary && (
        <p className="mb-4 text-sm text-gray-700 line-clamp-3">
          {tender.summary}
        </p>
      )}

      <div className="mb-4 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <span className="text-xs font-medium text-gray-500">Posted</span>
          <p className="text-sm text-gray-900">{formatDate(tender.postedDate)}</p>
        </div>
        <div>
          <span className="text-xs font-medium text-gray-500">Deadline</span>
          <p className="text-sm text-gray-900">
            {formatDate(tender.responseDeadlineDate)}
          </p>
        </div>
        {tender.region && (
          <div>
            <span className="text-xs font-medium text-gray-500">Region</span>
            <p className="text-sm text-gray-900">{tender.region}</p>
          </div>
        )}
        {tender.sector && (
          <div>
            <span className="text-xs font-medium text-gray-500">Sector/NAICS</span>
            <p className="text-sm text-gray-900">{tender.sector}</p>
          </div>
        )}
      </div>

      {/* Additional Information Section - Always show button */}
      <div className="mb-4">
        <button
          onClick={() => setShowAdditionalInfo(!showAdditionalInfo)}
          className="text-sm font-medium text-gray-600 hover:text-gray-900"
        >
          {showAdditionalInfo ? "Hide" : "Show"} Additional Information
          <svg
            className={`ml-1 inline h-4 w-4 transition-transform ${showAdditionalInfo ? "rotate-180" : ""}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </button>

        {showAdditionalInfo && (
          <div className="mt-3 space-y-3 rounded-md border border-gray-200 bg-gray-50 p-4">
            {/* Check if any additional information exists */}
            {!tender.isActive && 
             !tender.contractOpportunityType && 
             !tender.department && 
             !tender.office &&
             !tender.classification &&
             !tender.contactInformation &&
             !tender.attachments &&
             !tender.subTier &&
             !tender.majorCommand &&
             !tender.subCommand1 &&
             !tender.relatedNotice &&
             !tender.inactiveDates ? (
              <p className="text-sm text-gray-500 italic">
                No additional information available for this opportunity.
              </p>
            ) : (
              <>
              {tender.isActive !== undefined && (
                <div>
                  <span className="text-xs font-medium text-gray-500">Status</span>
                  <p className="text-sm text-gray-900">
                    {tender.isActive ? (
                      <span className="inline-flex items-center rounded-full bg-green-100 px-2 py-1 text-xs font-medium text-green-800">
                        Active
                      </span>
                    ) : (
                      <span className="inline-flex items-center rounded-full bg-gray-100 px-2 py-1 text-xs font-medium text-gray-800">
                        Inactive
                      </span>
                    )}
                  </p>
                </div>
              )}

              {tender.contractOpportunityType && (
                <div>
                  <span className="text-xs font-medium text-gray-500">Contract Opportunity Type</span>
                  <p className="text-sm text-gray-900">{tender.contractOpportunityType}</p>
                </div>
              )}

              {tender.department && (
                <div>
                  <span className="text-xs font-medium text-gray-500">Department/Agency</span>
                  <p className="text-sm text-gray-900">{tender.department}</p>
                </div>
              )}

              {tender.subTier && (
                <div>
                  <span className="text-xs font-medium text-gray-500">Sub-tier</span>
                  <p className="text-sm text-gray-900">{tender.subTier}</p>
                </div>
              )}

              {tender.office && (
                <div>
                  <span className="text-xs font-medium text-gray-500">Office</span>
                  <p className="text-sm text-gray-900">{tender.office}</p>
                </div>
              )}

              {tender.majorCommand && (
                <div>
                  <span className="text-xs font-medium text-gray-500">Major Command</span>
                  <p className="text-sm text-gray-900">{tender.majorCommand}</p>
                </div>
              )}

              {(tender.subCommand1 || tender.subCommand2 || tender.subCommand3) && (
                <div>
                  <span className="text-xs font-medium text-gray-500">Sub Commands</span>
                  <p className="text-sm text-gray-900">
                    {[tender.subCommand1, tender.subCommand2, tender.subCommand3]
                      .filter(Boolean)
                      .join(", ")}
                  </p>
                </div>
              )}

              {tender.relatedNotice && (
                <div>
                  <span className="text-xs font-medium text-gray-500">Related Notice</span>
                  <p className="text-sm text-gray-900">
                    {Array.isArray(tender.relatedNotice)
                      ? tender.relatedNotice.join(", ")
                      : tender.relatedNotice}
                  </p>
                </div>
              )}

              {tender.inactiveDates && (
                <div>
                  <span className="text-xs font-medium text-gray-500">Inactive Dates</span>
                  <p className="text-sm text-gray-900">
                    {Array.isArray(tender.inactiveDates)
                      ? tender.inactiveDates.map((d) => formatDate(d)).join(" - ")
                      : formatDate(tender.inactiveDates)}
                  </p>
                </div>
              )}

              {tender.classification && (
                <div>
                  <span className="text-xs font-medium text-gray-500">Classification</span>
                  <div className="mt-1 space-y-1 text-sm text-gray-900">
                    {tender.classification.originalSetAside && (
                      <p>
                        Set Aside: {tender.classification.originalSetAside}
                        {tender.classification.originalSetAsideDescription && (
                          <span className="text-gray-600"> ({tender.classification.originalSetAsideDescription})</span>
                        )}
                      </p>
                    )}
                    {tender.classification.productServiceCode && (
                      <p>Product Service Code: {tender.classification.productServiceCode}</p>
                    )}
                    {tender.classification.naicsCodes && tender.classification.naicsCodes.length > 0 ? (
                      <p>NAICS Codes: {tender.classification.naicsCodes.join(", ")}</p>
                    ) : tender.classification.naicsCode ? (
                      <p>NAICS Code: {tender.classification.naicsCode}</p>
                    ) : null}
                    {tender.classification.placeOfPerformance && (
                      <p>
                        Place of Performance:{" "}
                        {[
                          tender.classification.placeOfPerformance.city,
                          tender.classification.placeOfPerformance.state,
                          tender.classification.placeOfPerformance.country,
                          tender.classification.placeOfPerformance.zip,
                        ]
                          .filter(Boolean)
                          .join(", ")}
                      </p>
                    )}
                    {tender.classification.initiative && (
                      <p>Initiative: {tender.classification.initiative}</p>
                    )}
                  </div>
                </div>
              )}

              {tender.contactInformation && (
                <div>
                  <span className="text-xs font-medium text-gray-500">
                    Contact Information
                    {tender.contactInformation.type && (
                      <span className="text-gray-400"> ({tender.contactInformation.type})</span>
                    )}
                  </span>
                  <div className="mt-1 space-y-1 text-sm text-gray-900">
                    {tender.contactInformation.name && (
                      <p>
                        Name: {tender.contactInformation.name}
                        {tender.contactInformation.title && (
                          <span className="text-gray-600"> - {tender.contactInformation.title}</span>
                        )}
                      </p>
                    )}
                    {tender.contactInformation.email && (
                      <p>
                        Email:{" "}
                        <a
                          href={`mailto:${tender.contactInformation.email}`}
                          className="text-blue-600 hover:underline"
                        >
                          {tender.contactInformation.email}
                        </a>
                      </p>
                    )}
                    {tender.contactInformation.phone && (
                      <p>Phone: {tender.contactInformation.phone}</p>
                    )}
                    {tender.contactInformation.fax && <p>Fax: {tender.contactInformation.fax}</p>}
                    {tender.contactInformation.address && (
                      <p>Address: {tender.contactInformation.address}</p>
                    )}
                  </div>
                </div>
              )}

              {tender.attachments && tender.attachments.length > 0 && (
                <div>
                  <span className="text-xs font-medium text-gray-500">Attachments/Links</span>
                  <div className="mt-1 space-y-1">
                    {tender.attachments
                      .filter((att) => att.url && att.url.startsWith("http")) // Only valid HTTP(S) URLs
                      .map((att, idx) => {
                        // Additional safety check: don't render API endpoints
                        const isApiEndpoint = att.url?.toLowerCase().includes("api.sam.gov") || 
                                             att.url?.toLowerCase().includes("/opportunities/v");
                        if (isApiEndpoint) return null;
                        
                        return (
                          <a
                            key={idx}
                            href={att.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block text-sm text-blue-600 hover:underline"
                          >
                            {att.name || att.url} {att.type && `(${att.type})`}
                          </a>
                        );
                      })
                      .filter(Boolean) // Remove null entries
                    }
                  </div>
                </div>
              )}
              </>
            )}
          </div>
        )}
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <a
            href={tender.uiLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-800"
          >
            View Opportunity
            <svg
              className="ml-1 h-4 w-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
              />
            </svg>
          </a>
          <button
            onClick={handleToggleDetails}
            disabled={loadingDetails}
            className="inline-flex items-center text-sm font-medium text-gray-600 hover:text-gray-900 disabled:opacity-50"
          >
            {loadingDetails ? (
              <>
                <svg
                  className="mr-1 h-4 w-4 animate-spin"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                Loading...
              </>
            ) : showDetails ? (
              "Hide Details"
            ) : (
              "Show Details"
            )}
          </button>
        </div>
        {tender.noticeId && (
          <span className="text-xs text-gray-400">ID: {tender.noticeId}</span>
        )}
      </div>

      {/* Details Section */}
      {showDetails && (
        <div className="mt-4 border-t border-gray-200 pt-4">
          {detailsError ? (
            <div className="rounded-md bg-red-50 p-3">
              <p className="text-sm text-red-600">{detailsError}</p>
            </div>
          ) : details ? (
            <div className="prose prose-sm max-w-none">
              <h4 className="mb-2 text-sm font-semibold text-gray-900">
                Full Description
              </h4>
              <div className="max-h-96 overflow-y-auto text-sm text-gray-700 whitespace-pre-wrap">
                {details}
              </div>
            </div>
          ) : (
            <p className="text-sm text-gray-500">No description available.</p>
          )}
        </div>
      )}
    </div>
  );
}

