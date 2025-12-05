"use client";

import { useState, useEffect } from "react";
import NewsletterForm from "./NewsletterForm";

export default function JoinWaitlistSection() {
  const [aspectRatio, setAspectRatio] = useState<number | null>(null);

  useEffect(() => {
    const img = new Image();
    img.src = "/WaitlistContainer_bg.png";
    img.onload = () => {
      const ratio = img.naturalHeight / img.naturalWidth;
      setAspectRatio(ratio);
    };
  }, []);

  return (
    <section className="flex flex-col gap-3 items-center justify-center px-4 sm:px-16 py-16 w-full">
      {/* Desktop Layout */}
      <div className="hidden md:flex flex-col gap-[10px] items-center justify-center p-[45px] rounded-[29px] w-full max-w-[712px] relative" style={{ paddingBottom: aspectRatio ? `${aspectRatio * 100}%` : "100%" }}>
        {/* Background Image */}
        <div className="absolute inset-0 w-full" style={{ paddingBottom: aspectRatio ? `${aspectRatio * 100}%` : "100%" }}>
          <img
            alt=""
            className="absolute inset-0 w-full h-full object-contain object-center opacity-40 pointer-events-none rounded-[29px]"
            src="/WaitlistContainer_bg.png"
          />
        </div>

        {/* Content */}
        <div className="relative z-10 flex flex-col gap-2 items-center w-full">
          <h2 className="font-bold text-[32px] leading-[40px] text-gray-900 text-center">
            Join the waitlist
          </h2>
          <div className="w-full max-w-[392px]">
            <NewsletterForm variant="vertical" />
          </div>
        </div>
      </div>

      {/* Mobile Layout */}
      <div className="flex md:hidden flex-col gap-[10px] items-center justify-center p-[45px] rounded-[29px] w-full max-w-[280px] relative" style={{ paddingBottom: aspectRatio ? `${aspectRatio * 100}%` : "100%" }}>
        {/* Background Image */}
        <div className="absolute inset-0 w-full" style={{ paddingBottom: aspectRatio ? `${aspectRatio * 100}%` : "100%" }}>
          <img
            alt=""
            className="absolute inset-0 w-full h-full object-contain object-center opacity-40 pointer-events-none rounded-[29px]"
            src="/WaitlistContainer_bg.png"
          />
        </div>

        {/* Content */}
        <div className="relative z-10 flex flex-col gap-1 items-center w-full">
          <h2 className="font-medium text-[24px] leading-none text-gray-900 text-center">
            Join the waitlist
          </h2>
          <div className="w-full">
            <NewsletterForm variant="vertical" />
          </div>
        </div>
      </div>
    </section>
  );
}

