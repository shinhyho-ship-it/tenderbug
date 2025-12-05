"use client";

import { useState, useEffect, useRef } from "react";

const FULL_TEXT = "What kind of Opportunities are you looking for?";

export default function RequestForm() {
  const [isVisible, setIsVisible] = useState(false);
  const [displayedText, setDisplayedText] = useState("");
  const [showCursor, setShowCursor] = useState(true);
  const [inputFontSize, setInputFontSize] = useState<string>("24px");
  const [mobileInputFontSize, setMobileInputFontSize] = useState<string>("24px");
  const inputSectionRef = useRef<HTMLDivElement>(null);
  const mobileInputSectionRef = useRef<HTMLDivElement>(null);
  const formContainerRef = useRef<HTMLDivElement>(null);
  const mobileFormContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Trigger popup animation after component mounts
    const popupTimer = setTimeout(() => {
      setIsVisible(true);
    }, 100);

    return () => clearTimeout(popupTimer);
  }, []);

  useEffect(() => {
    // Calculate font size based on Input Section height (Desktop)
    const updateFontSize = () => {
      if (inputSectionRef.current) {
        const height = inputSectionRef.current.offsetHeight;
        if (height > 0) {
          const fontSize = height * 0.2; // 20% of height
          setInputFontSize(`${fontSize}px`);
        }
      }
    };

    // Calculate font size based on Input Section height (Mobile)
    const updateMobileFontSize = () => {
      if (mobileInputSectionRef.current) {
        const height = mobileInputSectionRef.current.offsetHeight;
        if (height > 0) {
          const fontSize = height * 0.2; // 20% of height
          setMobileInputFontSize(`${fontSize}px`);
        }
      }
    };

    // Wait for layout to be ready
    const timeoutId = setTimeout(() => {
      updateFontSize();
      updateMobileFontSize();
    }, 100);

    // Update on resize - observe both container and input section
    const resizeObserver = new ResizeObserver(() => {
      updateFontSize();
      updateMobileFontSize();
    });

    if (formContainerRef.current) {
      resizeObserver.observe(formContainerRef.current);
    }
    if (inputSectionRef.current) {
      resizeObserver.observe(inputSectionRef.current);
    }
    if (mobileFormContainerRef.current) {
      resizeObserver.observe(mobileFormContainerRef.current);
    }
    if (mobileInputSectionRef.current) {
      resizeObserver.observe(mobileInputSectionRef.current);
    }

    // Also listen to window resize
    window.addEventListener('resize', () => {
      updateFontSize();
      updateMobileFontSize();
    });

    return () => {
      clearTimeout(timeoutId);
      resizeObserver.disconnect();
      window.removeEventListener('resize', () => {
        updateFontSize();
        updateMobileFontSize();
      });
    };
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
        ref={formContainerRef}
        className={`hidden md:flex bg-[#f5f5f3] border border-[#d9d9d9] border-solid rounded-[22px] flex-col gap-[8px] p-[8px] w-[80%] max-w-[680px] aspect-[680/196] items-stretch shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] transition-all duration-500 ease-out ${
          isVisible
            ? "opacity-100 translate-y-0 scale-100"
            : "opacity-0 translate-y-4 scale-95"
        }`}
      >
        {/* Input Section */}
        <div ref={inputSectionRef} className="bg-white flex gap-[10px] items-center opacity-70 px-[16px] py-0 rounded-[16px] w-full flex-[0_0_70%] min-h-0">
          <p className="font-normal leading-none opacity-30 text-black whitespace-pre relative" style={{ fontSize: inputFontSize }}>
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
        <div className="flex gap-[48px] items-stretch opacity-50 w-full flex-1 min-h-0">
          {/* Filter Options */}
          <div className="flex grow h-full items-center min-w-0">
            {/* Type Filter */}
            <div className="flex gap-[4px] grow items-center h-full min-w-0 px-0 py-0">
              <div className="relative shrink-0 h-full aspect-[30.938/30.938]">
                <img
                  alt="Type"
                  className="absolute inset-0 max-w-none object-contain pointer-events-none size-full"
                  src="/icons/icon_type.png"
                />
              </div>
              <p className="font-normal leading-none shrink-0 text-black whitespace-pre" style={{ fontSize: 'clamp(12px, 50%, 18px)' }}>
                Type
              </p>
            </div>

            {/* Location Filter */}
            <div className="flex gap-[4px] grow items-center h-full min-w-0 px-0 py-0">
              <div className="relative shrink-0 h-full aspect-[60/60]">
                <img
                  alt="Location"
                  className="absolute inset-0 max-w-none object-contain pointer-events-none size-full"
                  src="/icons/icon_location.png"
                />
              </div>
              <p className="font-normal leading-none shrink-0 text-black whitespace-pre" style={{ fontSize: 'clamp(12px, 50%, 18px)' }}>
                Location
              </p>
            </div>

            {/* Date Filter */}
            <div className="flex gap-[4px] grow items-center h-full min-w-0 px-0 py-0">
              <div className="relative shrink-0 h-full aspect-[112/112]">
                <img
                  alt="Date"
                  className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
                  src="/icons/icon_date.png"
                />
              </div>
              <p className="font-normal leading-none shrink-0 text-black whitespace-pre" style={{ fontSize: 'clamp(12px, 50%, 18px)' }}>
                Date
              </p>
            </div>

            {/* Value Filter */}
            <div className="flex gap-[4px] grow items-center h-full min-w-0 px-0 py-0">
              <div className="relative shrink-0 h-full aspect-[60/60]">
                <img
                  alt="Value"
                  className="absolute inset-0 max-w-none object-contain pointer-events-none size-full"
                  src="/icons/icon_value.png"
                />
              </div>
              <p className="font-normal leading-none shrink-0 text-black whitespace-pre" style={{ fontSize: 'clamp(12px, 50%, 18px)' }}>
                Value
              </p>
            </div>
          </div>

          {/* Send Button */}
          <div className="aspect-[28/28] relative self-stretch shrink-0">
            <img
              alt="Send"
              className="block max-w-none size-full"
              src="/icons/SendBtn.svg"
            />
          </div>
        </div>
      </div>

      {/* Mobile Version */}
      <div
        ref={mobileFormContainerRef}
        className={`flex md:hidden bg-[#f5f5f3] border border-[#d9d9d9] border-solid rounded-[22px] flex-col gap-[8px] p-[8px] w-[80%] max-w-[680px] aspect-[680/196] items-stretch shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] transition-all duration-500 ease-out ${
          isVisible
            ? "opacity-100 translate-y-0 scale-100"
            : "opacity-0 translate-y-4 scale-95"
        }`}
      >
        {/* Input Section */}
        <div ref={mobileInputSectionRef} className="bg-white flex gap-[10px] items-center opacity-70 px-[16px] py-0 rounded-[16px] w-full flex-[0_0_70%] min-h-0">
          <p className="font-normal leading-none opacity-30 text-black whitespace-pre relative" style={{ fontSize: mobileInputFontSize }}>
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
        <div className="flex gap-[48px] items-stretch opacity-50 w-full flex-1 min-h-0">
          {/* Filter Options */}
          <div className="flex grow h-full items-center min-w-0">
            {/* Type Filter */}
            <div className="flex gap-[4px] grow items-center h-full min-w-0 px-0 py-0">
              <div className="relative shrink-0 h-full aspect-[30.938/30.938]">
                <img
                  alt="Type"
                  className="absolute inset-0 max-w-none object-contain pointer-events-none size-full"
                  src="/icons/icon_type.png"
                />
              </div>
              <p className="font-normal leading-none shrink-0 text-black whitespace-pre" style={{ fontSize: 'clamp(12px, 50%, 18px)' }}>
                Type
              </p>
            </div>

            {/* Location Filter */}
            <div className="flex gap-[4px] grow items-center h-full min-w-0 px-0 py-0">
              <div className="relative shrink-0 h-full aspect-[60/60]">
                <img
                  alt="Location"
                  className="absolute inset-0 max-w-none object-contain pointer-events-none size-full"
                  src="/icons/icon_location.png"
                />
              </div>
              <p className="font-normal leading-none shrink-0 text-black whitespace-pre" style={{ fontSize: 'clamp(12px, 50%, 18px)' }}>
                Location
              </p>
            </div>

            {/* Date Filter */}
            <div className="flex gap-[4px] grow items-center h-full min-w-0 px-0 py-0">
              <div className="relative shrink-0 h-full aspect-[112/112]">
                <img
                  alt="Date"
                  className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
                  src="/icons/icon_date.png"
                />
              </div>
              <p className="font-normal leading-none shrink-0 text-black whitespace-pre" style={{ fontSize: 'clamp(12px, 50%, 18px)' }}>
                Date
              </p>
            </div>

            {/* Value Filter */}
            <div className="flex gap-[4px] grow items-center h-full min-w-0 px-0 py-0">
              <div className="relative shrink-0 h-full aspect-[60/60]">
                <img
                  alt="Value"
                  className="absolute inset-0 max-w-none object-contain pointer-events-none size-full"
                  src="/icons/icon_value.png"
                />
              </div>
              <p className="font-normal leading-none shrink-0 text-black whitespace-pre" style={{ fontSize: 'clamp(12px, 50%, 18px)' }}>
                Value
              </p>
            </div>
          </div>

          {/* Send Button */}
          <div className="aspect-[28/28] relative self-stretch shrink-0">
            <img
              alt="Send"
              className="block max-w-none size-full"
              src="/icons/SendBtn.svg"
            />
          </div>
        </div>
      </div>
    </>
  );
}

