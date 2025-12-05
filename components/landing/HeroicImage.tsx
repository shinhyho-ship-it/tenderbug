"use client";

import { useState, useEffect } from "react";
import RequestForm from "./RequestForm";

export default function HeroicImage() {
  const [aspectRatio, setAspectRatio] = useState<number | null>(null);

  useEffect(() => {
    const img = new Image();
    img.src = "/HeroicImage_bg.png";
    img.onload = () => {
      const ratio = img.naturalHeight / img.naturalWidth;
      setAspectRatio(ratio);
    };
  }, []);

  return (
    <div className="w-full relative max-w-[1072px] mx-auto">
      {/* Desktop ImageContainer */}
      <div className="hidden md:flex gap-[10px] items-center justify-center px-3 py-8 relative rounded-t-[30px] w-full" style={{ paddingBottom: aspectRatio ? `${aspectRatio * 100}%` : '47.4%' }}>
        <div className="absolute inset-0 w-full" style={{ paddingBottom: aspectRatio ? `${aspectRatio * 100}%` : '47.4%' }}>
          <img
            alt=""
            className="absolute inset-0 w-full h-full object-contain object-center pointer-events-none rounded-t-[30px]"
            src="/HeroicImage_bg.png"
          />
        </div>
        {/* Request Form - Centered */}
        <div className="absolute inset-0 flex items-center justify-center z-10">
          <RequestForm />
        </div>
      </div>

      {/* Mobile ImageContainer */}
      <div className="flex md:hidden flex-col gap-[10px] items-center justify-center pb-10 pt-0 px-0 relative w-full" style={{ paddingBottom: aspectRatio ? `${aspectRatio * 100}%` : "47.4%" }}>
        <div className="absolute inset-0 w-full" style={{ paddingBottom: aspectRatio ? `${aspectRatio * 100}%` : "47.4%" }}>
          <img
            alt=""
            className="absolute inset-0 w-full h-full object-contain object-center opacity-70 pointer-events-none"
            src="/HeroicImage_bg.png"
          />
        </div>
        {/* Request Form - Centered */}
        <div className="absolute inset-0 flex items-center justify-center z-10">
          <RequestForm />
        </div>
      </div>
    </div>
  );
}
