"use client";

import { useState, useEffect, useMemo } from "react";
import { fetchTenders } from "@/lib/api";
import type { Tender } from "@/types/tender";
import TenderItem from "@/components/TenderItem";

type SortOption = "posted-newest" | "posted-oldest" | "closing-soonest" | "closing-latest";

export default function SearchPage() {
  const [tenders, setTenders] = useState<Tender[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [keyword, setKeyword] = useState("");
  const [regionFilter, setRegionFilter] = useState("");
  const [sectorFilter, setSectorFilter] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("posted-newest");
  const [offset, setOffset] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [totalRecords, setTotalRecords] = useState(0);

  // Get date N days ago - reduced to 7 days for testing to minimize API requests
  const getDateDaysAgo = (days: number): string => {
    const date = new Date();
    date.setDate(date.getDate() - days);
    return date.toISOString().split("T")[0];
  };

  // Initial load - reduced limit for testing to minimize API requests
  useEffect(() => {
    const loadInitialTenders = async () => {
      setLoading(true);
      setError(null);
      try {
        // Reduced from 30 days to 7 days for testing to minimize API requests
        const postedFrom = getDateDaysAgo(7);
        // Reduced from 50 to 10 to minimize API requests during testing
        const response = await fetchTenders({
          postedFrom,
          limit: 10,
          offset: 0,
        });
        setTenders(response.data);
        setTotalRecords(response.totalRecords);
        setHasMore(response.data.length < response.totalRecords);
        setOffset(response.data.length);
      } catch (err) {
        // If rate limit error, show empty list instead of error message
        if (err instanceof Error && (err.message.includes("429") || err.message.toLowerCase().includes("rate limit"))) {
          console.warn("Rate limit exceeded. Showing empty list until next access time.");
          setTenders([]);
          setTotalRecords(0);
          setHasMore(false);
          setError(null); // Don't show error, just show empty list
        } else {
          let errorMessage = "Failed to load tenders";
          if (err instanceof Error) {
            errorMessage = err.message;
          }
          setError(errorMessage);
        }
        console.error("Error loading tenders:", err);
      } finally {
        setLoading(false);
      }
    };

    loadInitialTenders();
  }, []);

  // Load more tenders - reduced limit for testing
  const loadMore = async () => {
    if (loadingMore || !hasMore) return;

    setLoadingMore(true);
    try {
      // Reduced from 30 days to 7 days for testing to minimize API requests
      const postedFrom = getDateDaysAgo(7);
      // Reduced from 50 to 10 to minimize API requests during testing
      const response = await fetchTenders({
        postedFrom,
        limit: 10,
        offset,
      });
      setTenders((prev) => [...prev, ...response.data]);
      setHasMore(response.data.length < response.totalRecords - offset);
      setOffset((prev) => prev + response.data.length);
      } catch (err) {
        // If rate limit error, silently fail (don't show error)
        if (err instanceof Error && (err.message.includes("429") || err.message.toLowerCase().includes("rate limit"))) {
          console.warn("Rate limit exceeded. Cannot load more tenders.");
          setHasMore(false); // Stop trying to load more
        } else {
          console.error("Error loading more tenders:", err);
        }
      } finally {
        setLoadingMore(false);
      }
  };

  // Client-side filtering and sorting
  const filteredAndSortedTenders = useMemo(() => {
    let filtered = [...tenders];

    // Keyword filter (title or summary)
    if (keyword.trim()) {
      const keywordLower = keyword.toLowerCase();
      filtered = filtered.filter(
        (tender) =>
          tender.title.toLowerCase().includes(keywordLower) ||
          tender.summary?.toLowerCase().includes(keywordLower)
      );
    }

    // Region filter
    if (regionFilter) {
      filtered = filtered.filter(
        (tender) => tender.region?.toLowerCase() === regionFilter.toLowerCase()
      );
    }

    // Sector filter
    if (sectorFilter) {
      filtered = filtered.filter(
        (tender) => tender.sector?.toLowerCase() === sectorFilter.toLowerCase()
      );
    }

    // Sort
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "posted-newest":
          return new Date(b.postedDate).getTime() - new Date(a.postedDate).getTime();
        case "posted-oldest":
          return new Date(a.postedDate).getTime() - new Date(b.postedDate).getTime();
        case "closing-soonest":
          if (!a.responseDeadlineDate && !b.responseDeadlineDate) return 0;
          if (!a.responseDeadlineDate) return 1;
          if (!b.responseDeadlineDate) return -1;
          return (
            new Date(a.responseDeadlineDate).getTime() -
            new Date(b.responseDeadlineDate).getTime()
          );
        case "closing-latest":
          if (!a.responseDeadlineDate && !b.responseDeadlineDate) return 0;
          if (!a.responseDeadlineDate) return 1;
          if (!b.responseDeadlineDate) return -1;
          return (
            new Date(b.responseDeadlineDate).getTime() -
            new Date(a.responseDeadlineDate).getTime()
          );
        default:
          return 0;
      }
    });

    return filtered;
  }, [tenders, keyword, regionFilter, sectorFilter, sortBy]);

  // Get unique regions and sectors for filter options
  const uniqueRegions = useMemo(() => {
    const regions = tenders
      .map((t) => t.region)
      .filter((r): r is string => Boolean(r));
    return Array.from(new Set(regions)).sort();
  }, [tenders]);

  const uniqueSectors = useMemo(() => {
    const sectors = tenders
      .map((t) => t.sector)
      .filter((s): s is string => Boolean(s));
    return Array.from(new Set(sectors)).sort();
  }, [tenders]);

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.currentTarget.blur();
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <div className="mb-4 h-12 w-12 animate-spin rounded-full border-4 border-gray-200 border-t-blue-600 mx-auto" />
          <p className="text-gray-600">Loading tenders...</p>
        </div>
      </div>
    );
  }

  // Only show error if it's not a rate limit error (rate limit shows empty list instead)
  if (error && !error.includes("429") && !error.toLowerCase().includes("rate limit")) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="rounded-lg bg-red-50 border border-red-200 p-4">
          <h2 className="text-lg font-semibold text-red-800 mb-2">Error</h2>
          <p className="text-red-600">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          <h1 className="text-3xl font-bold text-gray-900">Search Opportunities</h1>

          {/* Keyword Search */}
          <div>
            <label htmlFor="keyword" className="sr-only">
              Search by keyword
            </label>
            <input
              id="keyword"
              type="text"
              placeholder="Search by title or summary..."
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              onKeyPress={handleKeyPress}
              className="w-full rounded-md border border-gray-300 px-4 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Filters and Sort */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {/* Region Filter */}
            <div>
              <label htmlFor="region" className="mb-1 block text-sm font-medium text-gray-700">
                Region/State
              </label>
              <select
                id="region"
                value={regionFilter}
                onChange={(e) => setRegionFilter(e.target.value)}
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">All Regions</option>
                {uniqueRegions.map((region) => (
                  <option key={region} value={region}>
                    {region}
                  </option>
                ))}
              </select>
            </div>

            {/* Sector Filter */}
            <div>
              <label htmlFor="sector" className="mb-1 block text-sm font-medium text-gray-700">
                Sector/NAICS
              </label>
              <select
                id="sector"
                value={sectorFilter}
                onChange={(e) => setSectorFilter(e.target.value)}
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">All Sectors</option>
                {uniqueSectors.map((sector) => (
                  <option key={sector} value={sector}>
                    {sector}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort */}
            <div>
              <label htmlFor="sort" className="mb-1 block text-sm font-medium text-gray-700">
                Sort By
              </label>
              <select
                id="sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="posted-newest">Posted: Newest First</option>
                <option value="posted-oldest">Posted: Oldest First</option>
                <option value="closing-soonest">Closing: Soonest First</option>
                <option value="closing-latest">Closing: Latest First</option>
              </select>
            </div>
          </div>

          {/* Results Count */}
          <div className="text-sm text-gray-600">
            Showing {filteredAndSortedTenders.length} of {totalRecords} opportunities
            {keyword && ` (filtered by "${keyword}")`}
          </div>
        </div>

        {/* Tender List */}
        {filteredAndSortedTenders.length === 0 ? (
          <div className="rounded-lg bg-white p-8 text-center">
            <p className="text-gray-500">No opportunities found matching your criteria.</p>
          </div>
        ) : (
          <>
            <div className="space-y-4">
              {filteredAndSortedTenders.map((tender) => (
                <TenderItem key={tender.noticeId} tender={tender} />
              ))}
            </div>

            {/* Load More Button */}
            {hasMore && filteredAndSortedTenders.length === tenders.length && (
              <div className="mt-8 text-center">
                <button
                  onClick={loadMore}
                  disabled={loadingMore}
                  className="rounded-md bg-blue-600 px-6 py-2 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loadingMore ? "Loading..." : "Load More"}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

