"use client";

import { useState, useEffect } from "react";

const FULL_TEXT = "What kind of Opportunities are you looking for?";

export default function RequestForm() {
  const [isVisible, setIsVisible] = useState(false);
  const [displayedText, setDisplayedText] = useState("");
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    // Trigger popup animation after component mounts
    const popupTimer = setTimeout(() => {
      setIsVisible(true);
    }, 100);

    return () => clearTimeout(popupTimer);
  }, []);

  useEffect(() => {
    // Start typing animation after popup animation completes (500ms + 100ms delay)
    if (!isVisible) return;

    const typingDelay = 600; // Wait for popup to complete
    const typingTimer = setTimeout(() => {
      let currentIndex = 0;

      const typingInterval = setInterval(() => {
        if (currentIndex < FULL_TEXT.length) {
          setDisplayedText(FULL_TEXT.slice(0, currentIndex + 1));
          currentIndex++;
        } else {
          clearInterval(typingInterval);
          // Blink cursor after typing completes
          const cursorInterval = setInterval(() => {
            setShowCursor((prev) => !prev);
          }, 530);
          // Stop cursor blinking after a while
          setTimeout(() => {
            clearInterval(cursorInterval);
            setShowCursor(false);
          }, 2000);
        }
      }, 30); // Typing speed: 30ms per character (faster)

      return () => clearInterval(typingInterval);
    }, typingDelay);

    return () => clearTimeout(typingTimer);
  }, [isVisible]);

  return (
    <>
      {/* Desktop Version */}
      <div
        className={`hidden md:flex bg-[#f5f5f3] border border-[#d9d9d9] border-solid rounded-[24px] flex-col gap-1.5 px-0 py-1.5 w-full max-w-[680px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] transition-all duration-500 ease-out ${
          isVisible
            ? "opacity-100 translate-y-0 scale-100"
            : "opacity-0 translate-y-4 scale-95"
        }`}
      >
        {/* Input Section */}
        <div className="flex gap-[10px] items-center overflow-hidden px-0 py-2 w-full">
          <div className="basis-0 bg-white flex gap-[10px] grow h-24 items-center min-w-0 opacity-70 px-4 py-0 rounded-[16px]">
            <p className="font-normal leading-none opacity-30 text-[24px] text-black whitespace-pre relative">
              {/* Invisible full text to reserve space and prevent layout shift */}
              <span className="invisible">{FULL_TEXT}</span>
              {/* Visible typing text */}
              <span className="absolute inset-0">
                {displayedText}
                {/* Cursor with fixed space to prevent layout shift */}
                <span className={`inline-block ${showCursor ? 'w-0.5' : 'w-0.5 opacity-0'} h-4 ml-1 ${showCursor ? 'bg-[#f16203] animate-pulse' : ''}`} />
              </span>
            </p>
          </div>
        </div>

        {/* Option/Filter Section */}
        <div className="flex gap-12 items-start opacity-50 pl-0 pr-2 py-0 w-full">
          {/* Filter Options */}
          <div className="flex grow h-[34px] items-center min-w-0">
            {/* Type Filter */}
            <div className="flex gap-1 grow items-center min-w-0 px-0 py-0">
              <div className="relative shrink-0 h-full aspect-[30.938/30.938]">
                <img
                  alt="Type"
                  className="absolute inset-0 max-w-none object-contain pointer-events-none size-full"
                  src="/icons/icon_type.png"
                />
              </div>
              <p className="font-normal leading-none shrink-0 text-[18px] text-black whitespace-pre">
                Type
              </p>
            </div>

            {/* Location Filter */}
            <div className="flex gap-1 grow items-center min-w-0 px-0 py-0">
              <div className="relative shrink-0 h-full aspect-[60/60]">
                <img
                  alt="Location"
                  className="absolute inset-0 max-w-none object-contain pointer-events-none size-full"
                  src="/icons/icon_location.png"
                />
              </div>
              <p className="font-normal leading-none shrink-0 text-[18px] text-black whitespace-pre">
                Location
              </p>
            </div>

            {/* Date Filter */}
            <div className="flex gap-1 grow items-center min-w-0 px-0 py-0">
              <div className="relative shrink-0 h-full aspect-[112/112]">
                <img
                  alt="Date"
                  className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
                  src="/icons/icon_date.png"
                />
              </div>
              <p className="font-normal leading-none shrink-0 text-[18px] text-black whitespace-pre">
                Date
              </p>
            </div>

            {/* Value Filter */}
            <div className="flex gap-1 grow items-center min-w-0 px-0 py-0">
              <div className="relative shrink-0 h-full aspect-[60/60]">
                <img
                  alt="Value"
                  className="absolute inset-0 max-w-none object-contain pointer-events-none size-full"
                  src="/icons/icon_value.png"
                />
              </div>
              <p className="font-normal leading-none shrink-0 text-[18px] text-black whitespace-pre">
                Value
              </p>
            </div>
          </div>

          {/* Send Button */}
          <button className="bg-[#f16405] flex gap-[10px] items-center justify-center px-0 py-1.5 rounded-[20px] self-stretch shrink-0 w-[34px] h-[34px] hover:bg-[#e55a04] transition-colors">
            <img
              src="/icons/sendBtn.png"
              alt="Send"
              className="w-full h-full object-contain"
            />
          </button>
        </div>
      </div>

      {/* Mobile Version */}
      <div
        className={`flex md:hidden bg-white border-[0.7px] border-[#383838] border-solid rounded-[6px] flex-col gap-0 px-0 py-0 w-full max-w-[245px] shadow-[0px_0px_4px_0px_rgba(0,0,0,0.25)] transition-all duration-500 ease-out ${
          isVisible
            ? "opacity-100 translate-y-0 scale-100"
            : "opacity-0 translate-y-4 scale-95"
        }`}
      >
        {/* Input Section */}
        <div className="flex gap-[10px] items-center overflow-hidden px-[10px] py-3 w-full">
          <p className="font-normal leading-none opacity-50 text-[8px] text-black whitespace-pre relative">
            {/* Invisible full text to reserve space and prevent layout shift */}
            <span className="invisible">{FULL_TEXT}</span>
            {/* Visible typing text */}
            <span className="absolute inset-0">
              {displayedText}
              {/* Cursor with fixed space to prevent layout shift */}
              <span className={`inline-block ${showCursor ? 'w-0.5' : 'w-0.5 opacity-0'} h-4 ml-1 ${showCursor ? 'bg-[#f16203] animate-pulse' : ''}`} />
            </span>
          </p>
        </div>

        {/* Option/Filter Section */}
        <div className="flex gap-4 items-center opacity-50 px-1.5 py-0.5 w-full">
          {/* Filter Options */}
          <div className="flex grow h-4 items-center min-w-0">
            {/* Type Filter */}
            <div className="flex gap-0.5 grow items-center min-w-0 pl-0 pr-1 py-0">
              <div className="relative shrink-0 size-3">
                <img
                  alt="Type"
                  className="absolute inset-0 max-w-none object-contain pointer-events-none size-full"
                  src="/icons/icon_type.png"
                />
              </div>
              <p className="font-normal leading-none shrink-0 text-[6px] text-black whitespace-pre">
                Type
              </p>
            </div>

            {/* Location Filter */}
            <div className="flex gap-0.5 grow items-center min-w-0 pl-0 pr-1 py-0">
              <div className="relative shrink-0 size-3">
                <img
                  alt="Location"
                  className="absolute inset-0 max-w-none object-contain pointer-events-none size-full"
                  src="/icons/icon_location.png"
                />
              </div>
              <p className="font-normal leading-none shrink-0 text-[6px] text-black whitespace-pre">
                Location
              </p>
            </div>

            {/* Date Filter */}
            <div className="flex gap-0.5 grow items-center min-w-0 pl-0 pr-1 py-0">
              <div className="relative shrink-0 size-3">
                <img
                  alt="Date"
                  className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
                  src="/icons/icon_date.png"
                />
              </div>
              <p className="font-normal leading-none shrink-0 text-[6px] text-black whitespace-pre">
                Date
              </p>
            </div>

            {/* Value Filter */}
            <div className="flex gap-0.5 grow items-center min-w-0 pl-0 pr-1 py-0">
              <div className="relative shrink-0 size-3">
                <img
                  alt="Value"
                  className="absolute inset-0 max-w-none object-contain pointer-events-none size-full"
                  src="/icons/icon_value.png"
                />
              </div>
              <p className="font-normal leading-none shrink-0 text-[6px] text-black whitespace-pre">
                Value
              </p>
            </div>
          </div>

          {/* Send Button */}
          <button className="bg-[#f16405] flex gap-[10px] items-center justify-center px-0 py-1.5 rounded-[20px] self-stretch shrink-0 w-3 h-3 hover:bg-[#e55a04] transition-colors">
            <img
              src="/icons/sendBtn.png"
              alt="Send"
              className="w-full h-full object-contain"
            />
          </button>
        </div>
      </div>
    </>
  );
}

