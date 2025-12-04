"use client";

import { useState, useEffect } from "react";
import { fetchTenders } from "@/lib/api";
import type { Tender } from "@/types/tender";
import SearchInput from "./SearchInput";
import TenderCard from "./TenderCard";

// Image URLs from Figma MCP server
const imgImage2 =
  "http://localhost:3845/assets/c6ac960845a74a9f0ac4ea92de1800cfc6b20d3a.png";
const imgImage1 =
  "http://localhost:3845/assets/422534581d0ec9882ccf3caab7d1b7ea965f7e4f.png";

export default function SummarySection() {
  const [tenders, setTenders] = useState<Tender[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const loadTenders = async () => {
      try {
        setLoading(true);
        const today = new Date();
        const sevenDaysAgo = new Date(today);
        sevenDaysAgo.setDate(today.getDate() - 7);

        const response = await fetchTenders({
          postedFrom: sevenDaysAgo.toISOString().split("T")[0],
          limit: 3,
          offset: 0,
        });

        setTenders(response.data || []);
      } catch (error) {
        console.error("Failed to load tenders:", error);
        setTenders([]);
      } finally {
        setLoading(false);
      }
    };

    loadTenders();
  }, []);

  const handleSearch = (value: string) => {
    setSearchQuery(value);
    // TODO: Implement search functionality
    console.log("Search:", value);
  };

  return (
    <section className="bg-white flex flex-col lg:flex-row gap-11 items-center px-4 sm:px-16 py-8 sm:py-16 rounded-xl w-full">
      {/* Desktop Layout: Left Column - Images */}
      <div className="hidden lg:flex basis-0 flex-col gap-2.5 items-start h-[485px] grow min-w-0">
        <div className="h-9 w-[117px] relative shrink-0">
          <img
            alt="SAM.gov logo"
            className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
            src={imgImage2}
          />
        </div>
        <div className="aspect-[1726/1990] relative shrink-0 w-full">
          <img
            alt="Contract opportunities"
            className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
            src={imgImage1}
          />
        </div>
      </div>

      {/* Mobile Layout: Images (shown first on mobile) */}
      <div className="lg:hidden flex flex-col gap-2.5 items-start w-full mb-8">
        <div className="h-9 w-[117px] relative shrink-0">
          <img
            alt="SAM.gov logo"
            className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
            src={imgImage2}
          />
        </div>
        <div className="aspect-[1726/1990] relative shrink-0 w-full">
          <img
            alt="Contract opportunities"
            className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
            src={imgImage1}
          />
        </div>
      </div>

      {/* Right Column - Search and Tender List */}
      <div className="flex flex-col gap-2.5 items-start w-full lg:w-auto lg:max-w-[500px]">
        {/* Search Input */}
        <div className="w-full">
          <SearchInput
            placeholder="Placeholder here..."
            onSearch={handleSearch}
          />
        </div>

        {/* Tender List */}
        <div className="flex flex-col gap-2.5 items-start w-full">
          {loading ? (
            <div className="w-full text-center py-8 text-gray-500">
              Loading...
            </div>
          ) : tenders.length > 0 ? (
            tenders.map((tender) => (
              <TenderCard key={tender.noticeId} tender={tender} />
            ))
          ) : (
            <div className="w-full text-center py-8 text-gray-500">
              No tenders available
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

