"use client";

import NewsletterForm from "./NewsletterForm";
import HeroicImage from "./HeroicImage";

export default function HeroSection() {
  return (
    <section className="relative flex flex-col items-center px-4 sm:px-16 pb-3 pt-16 sm:pt-16 w-full">
      {/* Desktop Layout */}
      <div className="hidden md:flex flex-col gap-12 items-center pb-3 pt-16 px-16 w-full max-w-[1072px]">
        {/* HeadContainer */}
        <div className="flex flex-col gap-[30px] items-center w-full">
          {/* Title */}
          <div className="flex flex-col gap-3 items-center text-center w-full">
            <h1 className="font-bold text-[64px] leading-[1.2] text-gray-900 tracking-[-1.92px] whitespace-pre">
              <span className="block">See Which Opportunities are</span>
              <span className="block">Running Where - At a Glance</span>
            </h1>
            <p className="font-medium text-[32px] leading-[40px] text-gray-600">
              Real-time visibility into global tenders - all in one simple view
            </p>
          </div>

          {/* Newsletter Form */}
          <div className="w-full max-w-[517px]">
            <NewsletterForm />
          </div>
        </div>

        {/* Heroic Image */}
        <div className="relative w-full">
          <HeroicImage />
        </div>
      </div>

      {/* Mobile Layout */}
      <div className="flex md:hidden flex-col gap-3 items-center pb-3 pt-8 px-4 w-full">
        {/* HeadContainer */}
        <div className="flex flex-col gap-4 items-center w-full">
          {/* Title */}
          <div className="flex flex-col gap-1.5 items-center text-center w-full">
            <h1 className="font-bold text-[22px] leading-[1.2] text-gray-900 tracking-[-0.66px] whitespace-pre">
              <span className="block">See Which Opportunities are</span>
              <span className="block">Running Where - At a Glance</span>
            </h1>
            <p className="font-medium text-[10px] leading-[1.3] text-gray-600 tracking-[0.15px]">
              Real-time visibility into global tenders - all in one simple view
            </p>
          </div>

          {/* Newsletter Form */}
          <div className="w-full max-w-[245px]">
            <NewsletterForm />
          </div>
        </div>

        {/* Heroic Image */}
        <div className="relative w-full">
          <HeroicImage />
        </div>
      </div>
    </section>
  );
}

