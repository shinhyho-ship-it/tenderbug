"use client";

import RequestForm from "./RequestForm";

export default function HeroicImage() {
  return (
    <div className="w-full relative max-w-[1072px] mx-auto">
      {/* Desktop ImageContainer */}
      <div className="hidden md:flex gap-[10px] h-[508px] items-start justify-center px-3 py-8 relative rounded-t-[30px] w-full">
        <img
          alt=""
          className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-t-[30px] size-full"
          src="/HeroicImage_bg.png"
        />
        {/* Request Form - Centered */}
        <div className="relative z-10">
          <RequestForm />
        </div>
      </div>

      {/* Mobile ImageContainer */}
      <div className="flex md:hidden flex-col gap-[10px] items-center justify-center pb-10 pt-0 px-0 relative w-full" style={{ aspectRatio: "370/175.34" }}>
        <img
          alt=""
          className="absolute inset-0 max-w-none object-50%-50% object-cover opacity-70 pointer-events-none size-full"
          src="/HeroicImage_bg.png"
        />
        {/* Request Form - Centered */}
        <div className="relative z-10">
          <RequestForm />
        </div>
      </div>
    </div>
  );
}
