"use client";

import { useState } from "react";

// Image URLs from Figma MCP server
const imgCityBuildings =
  "http://localhost:3845/assets/018083ec22861cbc96c3d1b8aaed4b71e98d6b07.png";
const imgAddress =
  "http://localhost:3845/assets/aec78f5a38814020e69864595d42fedd9ad4f11a.png";
const imgUsDollarCircled =
  "http://localhost:3845/assets/1343155012a29d029bd7ef2c76c13ad575701777.png";
const imgVector1Stroke =
  "http://localhost:3845/assets/07d5e6b14bf7e2da26a119935a08302977b321c5.png";

interface SearchBoxProps {
  onSearch?: (query: string) => void;
}

export default function SearchBox({ onSearch }: SearchBoxProps) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch?.(query);
  };

  return (
    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white border-2 border-[#f16203] rounded-md p-0 w-full max-w-[517px]">
      <form onSubmit={handleSubmit} className="flex flex-col gap-1.5">
        {/* Search Input */}
        <div className="px-2.5 py-8">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="What kind of Opportunities are you looking for?"
            className="w-full text-base text-black placeholder:text-black placeholder:opacity-50 focus:outline-none"
          />
        </div>

        {/* Filter Pills */}
        <div className="flex gap-4 items-center opacity-50 px-0 pr-2 py-0">
          <div className="flex gap-1 items-center px-2 py-0">
            <img
              src={imgCityBuildings}
              alt="Type"
              className="w-[30.938px] h-[30.938px] object-contain"
            />
            <span className="text-[10px] text-black">Type</span>
          </div>
          <div className="flex gap-1 items-center px-2 py-0">
            <img
              src={imgAddress}
              alt="Location"
              className="w-[28px] h-[28px] object-contain"
            />
            <span className="text-[10px] text-black">Location</span>
          </div>
          <div className="flex gap-1 items-center px-2 py-0">
            <div className="bg-black rounded-[0.6px] p-px w-[14.583px] h-[14px]">
              <div className="bg-white rounded-[0.3px] p-[1.5px] w-full h-full flex flex-col gap-[0.5px]">
                <div className="flex gap-[0.5px]">
                  <div className="bg-black grow h-full" />
                  <div className="bg-black grow h-full" />
                  <div className="bg-black grow h-full" />
                  <div className="bg-black grow h-full" />
                </div>
                <div className="flex gap-[0.5px]">
                  <div className="bg-black grow h-full" />
                  <div className="bg-black grow h-full" />
                  <div className="bg-black grow h-full" />
                  <div className="bg-black grow h-full" />
                </div>
                <div className="flex gap-[0.5px]">
                  <div className="bg-black grow h-full" />
                  <div className="bg-black grow h-full" />
                  <div className="bg-black grow h-full" />
                  <div className="bg-black grow h-full" />
                </div>
              </div>
            </div>
            <span className="text-[10px] text-black">Date</span>
          </div>
          <div className="flex gap-1 items-center px-2 py-0">
            <img
              src={imgUsDollarCircled}
              alt="Value"
              className="w-[28px] h-[28px] object-contain"
            />
            <span className="text-[10px] text-black">Value</span>
          </div>
          <button
            type="submit"
            className="bg-[#f16405] rounded-[20px] p-1.5 w-7 h-7 flex items-center justify-center ml-auto"
            aria-label="Search"
          >
            <img
              src={imgVector1Stroke}
              alt="Search"
              className="w-full h-full object-contain"
            />
          </button>
        </div>
      </form>
    </div>
  );
}


