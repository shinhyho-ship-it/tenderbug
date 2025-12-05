"use client";

import { useState } from "react";
import type { Tender } from "@/types/tender";

// Image URLs from Figma MCP server
const imgCityBuildings =
  "http://localhost:3845/assets/018083ec22861cbc96c3d1b8aaed4b71e98d6b07.png";
const imgAddress =
  "http://localhost:3845/assets/aec78f5a38814020e69864595d42fedd9ad4f11a.png";
const imgUsDollarCircled =
  "http://localhost:3845/assets/1343155012a29d029bd7ef2c76c13ad575701777.png";
const imgAccountMale =
  "http://localhost:3845/assets/ba910575bb339650935b1de7ac7945fcf2b7162a.png";
const imgHammer =
  "http://localhost:3845/assets/330033bd241fa4041083b7de9b0353359e0754e4.png";
const imgImage7 =
  "http://localhost:3845/assets/051f313069717dc0ad615595d1b3b4ea750fbd76.png";
const imgValue =
  "http://localhost:3845/assets/07d5e6b14bf7e2da26a119935a08302977b321c5.png";

interface TenderDetailsPanelProps {
  tender: Tender | null;
}

export default function TenderDetailsPanel({ tender }: TenderDetailsPanelProps) {
  const [activeTab, setActiveTab] = useState<"details" | "contact" | "sources">("details");

  if (!tender) {
    return (
      <div className="bg-white flex flex-col grow items-end p-2 w-full">
        <div className="flex flex-col items-start justify-center w-full">
          <p className="text-sm text-gray-600">Select a tender to view details</p>
        </div>
      </div>
    );
  }

  // Calculate days left until deadline
  const getDaysLeft = (deadlineDate?: string) => {
    if (!deadlineDate) return null;
    try {
      const deadline = new Date(deadlineDate);
      const today = new Date();
      const diffTime = deadline.getTime() - today.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      return diffDays > 0 ? `${diffDays} days left` : null;
    } catch {
      return null;
    }
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return "N/A";
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "2-digit",
      });
    } catch {
      return dateString;
    }
  };

  const daysLeft = getDaysLeft(tender.responseDeadlineDate);

  return (
    <div className="bg-white flex flex-col gap-1.5 grow items-end p-2 w-full">
      {/* Header with Title and Buttons */}
      <div className="flex gap-1.5 items-center w-[629px]">
        <div className="flex grow items-center min-w-0 px-0.5 py-0">
          <p className="font-bold text-base text-black text-nowrap">
            {tender.title || "Tender Title"}
          </p>
        </div>
        <button className="bg-white border border-gray-300 rounded-md h-[34px] px-2.5 py-0 shrink-0">
          <p className="font-medium leading-[34px] text-[#f16405] text-[10px] text-nowrap">
            Edit Template
          </p>
        </button>
        <button className="bg-white border border-gray-300 rounded-md h-[34px] px-2.5 py-0 shrink-0">
          <p className="font-medium leading-[34px] text-[#f16405] text-[10px] text-nowrap">
            Save
          </p>
        </button>
      </div>

      {/* Main Content */}
      <div className="flex flex-col gap-1.5 grow items-start w-full">
        {/* Top Section - 2 Columns */}
        <div className="flex gap-1.5 items-start w-full">
          {/* Left Column - Project Info */}
          <div className="border border-gray-300 grow min-h-[40px] rounded">
            <div className="flex flex-col items-start w-full">
              {/* Project Type */}
              <div className="border border-gray-300 flex items-center min-h-[40px] w-full">
                <div className="bg-[#f3f1ed] flex gap-1.5 items-center p-2.5 w-[123px] shrink-0">
                  <img
                    src={imgCityBuildings}
                    alt="Project Type"
                    className="w-5 h-5 object-contain"
                  />
                  <p className="font-semibold text-xs leading-[1.2] text-gray-900 text-nowrap">
                    Project Type
                  </p>
                </div>
                <div className="flex flex-col gap-1.5 grow items-start justify-center min-h-0 overflow-hidden p-2.5">
                  <p className="font-medium text-[10px] text-gray-900 w-full">
                    {tender.contractOpportunityType || "N/A"}
                  </p>
                </div>
              </div>

              {/* Location */}
              <div className="border border-gray-300 flex items-center min-h-[40px] w-full">
                <div className="bg-[#f3f1ed] flex gap-1.5 items-center p-2.5 w-[123px] shrink-0">
                  <img src={imgAddress} alt="Location" className="w-5 h-5 object-contain" />
                  <p className="font-semibold text-xs leading-[1.2] text-gray-900 text-nowrap">
                    Location
                  </p>
                </div>
                <div className="flex flex-col gap-1.5 grow items-start justify-center min-h-0 overflow-hidden p-2.5">
                  <p className="font-medium text-[10px] text-gray-900 text-nowrap">
                    {tender.region || "N/A"}
                  </p>
                </div>
              </div>

              {/* Bid Date */}
              <div className="border border-gray-300 flex items-center min-h-[40px] w-full">
                <div className="bg-[#f3f1ed] flex gap-1.5 items-center p-2.5 w-[123px] shrink-0">
                  <div className="bg-black rounded-[0.6px] p-px w-5 h-[19.2px]">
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
                  <p className="font-semibold text-xs leading-[1.2] text-gray-900 text-nowrap">
                    Bid Date
                  </p>
                </div>
                <div className="flex gap-1.5 grow items-center min-h-0 overflow-hidden p-2.5">
                  <p className="font-medium text-[10px] text-gray-900 text-nowrap">
                    {formatDate(tender.responseDeadlineDate)}
                  </p>
                  {daysLeft && (
                    <div className="flex gap-2.5 grow items-center justify-end min-w-0 opacity-50">
                      <p className="font-medium text-[10px] text-gray-900 text-nowrap">
                        {daysLeft}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Owner Type */}
              <div className="border border-gray-300 flex items-center min-h-[40px] w-full">
                <div className="bg-[#f3f1ed] flex gap-1.5 items-center p-2.5 w-[123px] shrink-0">
                  <img src={imgAccountMale} alt="Owner Type" className="w-5 h-5 object-contain" />
                  <p className="font-semibold text-xs leading-[1.2] text-gray-900 text-nowrap">
                    Owner Type
                  </p>
                </div>
                <div className="flex flex-col gap-1.5 grow items-start justify-center min-h-0 overflow-hidden p-2.5">
                  <p className="font-medium text-[10px] text-gray-900 text-nowrap">Private</p>
                </div>
              </div>

              {/* Type of Work */}
              <div className="border border-gray-300 flex items-center min-h-[40px] w-full">
                <div className="bg-[#f3f1ed] flex gap-1.5 items-center p-2.5 shrink-0">
                  <img src={imgHammer} alt="Type of Work" className="w-5 h-5 object-contain" />
                  <p className="font-semibold text-xs leading-[1.2] text-gray-900 text-nowrap">
                    Type of Work
                  </p>
                </div>
                <div className="flex flex-col gap-1.5 grow items-start justify-center min-h-0 overflow-hidden p-2.5">
                  <p className="font-medium text-[10px] text-gray-900 text-nowrap">
                    Renovation / TI
                  </p>
                </div>
              </div>

              {/* Est. Value */}
              <div className="border border-gray-300 flex items-center min-h-[40px] w-full">
                <div className="bg-[#f3f1ed] flex gap-1.5 items-center p-2.5 w-[123px] shrink-0">
                  <img src={imgUsDollarCircled} alt="Est. Value" className="w-5 h-5 object-contain" />
                  <p className="font-semibold text-xs leading-[1.2] text-gray-900 text-nowrap">
                    Est. Value
                  </p>
                </div>
                <div className="flex gap-1.5 grow items-center min-h-0 overflow-hidden p-2.5">
                  <p className="font-medium text-[10px] text-gray-900 text-nowrap">$1.8M</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Details Tabs */}
          <div className="flex flex-col grow items-start min-h-0 self-stretch shrink-0">
            {/* Tabs */}
            <div className="flex gap-2.5 items-center w-full">
              <div className="bg-[#f3f1ed] border border-b-0 border-gray-300 h-10 rounded-t shrink-0 w-24">
                <div className="flex gap-1.5 items-center p-2.5 h-10 w-24">
                  <p className="font-semibold text-[10px] leading-[1.2] text-gray-900 text-nowrap">
                    Details
                  </p>
                </div>
              </div>
              <div className="flex gap-2.5 items-center shrink-0 w-[55px]">
                <p className="font-medium text-[10px] leading-[1.2] opacity-30 text-gray-900 text-nowrap">
                  Contact
                </p>
              </div>
              <div className="flex gap-2.5 items-center shrink-0 w-[55px]">
                <p className="font-medium text-[10px] leading-[1.2] opacity-30 text-gray-900 text-nowrap">
                  Sources
                </p>
              </div>
            </div>

            {/* Tab Content */}
            <div className="border border-gray-300 rounded-br rounded-tr shrink-0">
              <div className="flex flex-col items-start rounded">
                {/* Structural Info */}
                <div className="border border-gray-300 flex h-10 items-center min-h-[40px] w-[311.5px]">
                  <div className="bg-[#f3f1ed] flex gap-1.5 items-center p-2.5 w-24 shrink-0">
                    <p className="font-medium text-[10px] leading-[1.2] text-gray-900 text-nowrap">
                      Structural Info
                    </p>
                  </div>
                  <div className="flex flex-col gap-1.5 grow items-start justify-center min-h-0 overflow-hidden p-2.5">
                    <p className="font-medium text-[10px] text-gray-900 w-full">1</p>
                  </div>
                </div>

                {/* Buildings */}
                <div className="border border-gray-300 flex h-10 items-center min-h-[40px] w-[311.5px]">
                  <div className="bg-[#f3f1ed] flex gap-1.5 items-center p-2.5 w-24 shrink-0">
                    <p className="font-medium text-[10px] leading-[1.2] text-gray-900 text-nowrap">
                      Buildings
                    </p>
                  </div>
                  <div className="flex flex-col gap-1.5 grow items-start justify-center min-h-0 overflow-hidden p-2.5">
                    <p className="font-medium text-[10px] text-gray-900 w-full">1</p>
                  </div>
                </div>

                {/* Stories */}
                <div className="border border-gray-300 flex h-10 items-center min-h-[40px] w-[311.5px]">
                  <div className="bg-[#f3f1ed] flex gap-1.5 items-center p-2.5 w-24 shrink-0">
                    <p className="font-medium text-[10px] leading-[1.2] text-gray-900 text-nowrap">
                      Stories
                    </p>
                  </div>
                  <div className="flex flex-col gap-1.5 grow items-start justify-center min-h-0 overflow-hidden p-2.5">
                    <p className="font-medium text-[10px] text-gray-900 text-nowrap">
                      20 / 3 (above/below grade)
                    </p>
                  </div>
                </div>

                {/* Total Floor Area */}
                <div className="border border-gray-300 flex h-10 items-center min-h-[40px] w-[311.5px]">
                  <div className="bg-[#f3f1ed] flex gap-1.5 items-center p-2.5 shrink-0">
                    <div className="font-medium text-[10px] leading-[1.2] text-gray-900 text-nowrap">
                      <p className="mb-0">Total Floor Area</p>
                      <p>/ Total Square</p>
                    </div>
                  </div>
                  <div className="flex gap-1.5 grow items-center min-h-0 overflow-hidden p-2.5">
                    <p className="font-medium text-[10px] text-gray-900 text-nowrap">
                      28,000 SF
                    </p>
                  </div>
                </div>

                {/* Building Frame */}
                <div className="border border-gray-300 flex h-10 items-center min-h-[40px] w-[311.5px]">
                  <div className="bg-[#f3f1ed] flex gap-1.5 items-center p-2.5 w-24 shrink-0">
                    <p className="font-medium text-[10px] leading-[1.2] text-gray-900 text-nowrap">
                      Builiding Frame
                    </p>
                  </div>
                  <div className="flex flex-col gap-1.5 grow items-start justify-center min-h-0 overflow-hidden p-2.5">
                    <p className="font-medium text-[10px] text-gray-900 text-nowrap">
                      Structural Steel + Concrete (high-rise)
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section - 2 Columns */}
        <div className="flex gap-1.5 items-start w-full p-0">
          {/* Left Column - Description */}
          <div className="border border-gray-300 grow h-full min-h-[40px] rounded">
            <div className="flex flex-col items-start min-h-inherit w-full">
              <div className="bg-[#f3f1ed] flex gap-1.5 items-center p-2.5 w-full">
                <p className="font-semibold text-xs leading-[1.2] text-gray-900 text-nowrap">
                  Description
                </p>
              </div>
              <div className="flex flex-col gap-3 items-start justify-center overflow-hidden p-2 w-full">
                <div className="flex gap-2.5 items-center w-full">
                  <div className="font-medium grow leading-[1.4] min-w-0 text-xs text-gray-900">
                    <p className="mb-0">
                      Refresh two occupied office suites (~28,000 SF).{" "}
                    </p>
                    <p className="mb-0">
                      Includes selective demo, new partitions, ACT ceilings, paint,
                      carpet/LVT, minor millwork, and door/hardware updates.{" "}
                    </p>
                    <p className="mb-0">
                      Electrical covers lighting swaps and device relocations;
                      mechanical is limited to diffuser/duct tweaks and TAB.{" "}
                    </p>
                    <p>
                      Must follow building rules for dust/noise, elevator scheduling,
                      and after-hours work. Coordinate any FA impacts with the building
                      vendor and include allowances/unit rates for above-ceiling
                      surprises.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Summary */}
          <div className="flex flex-col gap-1.5 grow h-full items-start justify-center min-h-0 shrink-0">
            <div className="border border-gray-300 grow min-h-[40px] rounded w-full">
              <div className="flex flex-col items-start min-h-inherit w-full">
                <div className="bg-[#f3f1ed] flex gap-1.5 items-center p-2.5 w-full">
                  <div className="flex items-center self-stretch">
                    <div className="aspect-[228.848/274.512] h-full relative shrink-0">
                      <div className="absolute inset-0 overflow-hidden pointer-events-none">
                        <img
                          alt="Summary icon"
                          className="absolute h-[373.03%] left-[-29.66%] max-w-none top-[-134.25%] w-[447.46%]"
                          src={imgImage7}
                        />
                      </div>
                    </div>
                  </div>
                  <p className="font-bold text-xs leading-[1.2] text-gray-900 text-nowrap">
                    Summary
                  </p>
                </div>
                <div className="flex flex-col gap-1.5 grow items-start min-w-0 overflow-hidden px-1 py-2.5 w-full">
                  <div className="flex gap-2.5 items-center w-full">
                    <ul className="block font-medium grow leading-none min-w-0 text-xs text-gray-900">
                      <li className="ms-[18px]">
                        <span className="leading-none">
                          TI refresh: demo + new partitions, ceilings, carpet/LVT, paint,
                          lights, minor HVAC balancing.
                        </span>
                      </li>
                    </ul>
                  </div>
                  <div className="flex gap-2.5 items-center w-full">
                    <ul className="block font-medium grow leading-none min-w-0 text-xs text-gray-900">
                      <li className="ms-[18px]">
                        <span className="leading-none">
                          Night/weekend work likely; coordinate with property management
                          rules + freight elevator schedule.
                        </span>
                      </li>
                    </ul>
                  </div>
                  <div className="flex gap-2.5 items-center w-full">
                    <ul className="block font-medium grow leading-none min-w-0 text-xs text-gray-900">
                      <li className="ms-[18px]">
                        <span className="leading-none">
                          Good "fill-in" project—confirm lead time on lighting and
                          door/hardware.
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* TenderSearchBox Variant5 */}
            <TenderSearchBoxVariant5 />
          </div>
        </div>
      </div>
    </div>
  );
}

function TenderSearchBoxVariant5() {
  return (
    <div className="flex flex-col items-start w-full">
      <div className="bg-white border border-gray-300 rounded-md flex gap-0 items-center px-2 py-1.5 w-full">
        <div className="flex flex-col gap-1.5 grow items-start min-w-0">
          <div className="flex gap-2.5 items-center overflow-hidden px-1 py-3">
            <p className="font-medium leading-none opacity-50 text-xs text-black">
              Ask anything
            </p>
          </div>
        </div>
        <div className="flex items-center self-stretch">
          <div className="flex gap-2.5 items-center">
            <div className="relative shrink-0 size-[18px]">
              <div className="absolute inset-0">
                <img
                  alt="Search"
                  className="block max-w-none size-full"
                  src={imgValue}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="flex h-[0.1px] items-start overflow-hidden pl-0 pr-2 py-1.5 w-full">
        <div className="flex gap-1 grow items-center min-w-0 px-2 py-0">
          <img
            src={imgCityBuildings}
            alt="Type"
            className="aspect-[30.938/30.938] h-full object-contain"
          />
          <p className="font-normal leading-none text-[10px] text-black text-nowrap">Type</p>
        </div>
        <div className="flex gap-1 grow items-center min-w-0 px-2 py-0">
          <img
            src={imgAddress}
            alt="Location"
            className="aspect-[60/60] h-full object-contain"
          />
          <p className="font-normal leading-none text-[10px] text-black text-nowrap">Location</p>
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
          <p className="font-normal leading-none text-[10px] text-black text-nowrap">Date</p>
        </div>
        <div className="flex gap-1 items-center min-w-[73px] px-2 py-0">
          <img
            src={imgUsDollarCircled}
            alt="Value"
            className="aspect-[60/60] h-full object-contain"
          />
          <p className="font-normal grow leading-none min-w-0 text-[10px] text-black">Value</p>
        </div>
        <div className="h-full shrink-0 w-[18px]" />
      </div>
    </div>
  );
}


