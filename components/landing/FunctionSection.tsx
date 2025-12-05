"use client";

import { useState, useEffect, useRef } from "react";

export default function FunctionSection() {
  // Desktop image aspect ratios
  const [desktopImage1Ratio, setDesktopImage1Ratio] = useState<number | null>(null);
  const [desktopImage2Ratio, setDesktopImage2Ratio] = useState<number | null>(null);
  const [desktopImage3Ratio, setDesktopImage3Ratio] = useState<number | null>(null);
  const [desktopImage4Ratio, setDesktopImage4Ratio] = useState<number | null>(null);
  
  // Mobile image aspect ratios
  const [mobileImage1Ratio, setMobileImage1Ratio] = useState<number | null>(null);
  const [mobileImage2Ratio, setMobileImage2Ratio] = useState<number | null>(null);
  const [mobileImage3Ratio, setMobileImage3Ratio] = useState<number | null>(null);
  const [mobileImage4Ratio, setMobileImage4Ratio] = useState<number | null>(null);
  
  const desktopImage1Ref = useRef<HTMLImageElement>(null);
  const desktopImage2Ref = useRef<HTMLImageElement>(null);
  const desktopImage3Ref = useRef<HTMLImageElement>(null);
  const desktopImage4Ref = useRef<HTMLImageElement>(null);
  const mobileImage1Ref = useRef<HTMLImageElement>(null);
  const mobileImage2Ref = useRef<HTMLImageElement>(null);
  const mobileImage3Ref = useRef<HTMLImageElement>(null);
  const mobileImage4Ref = useRef<HTMLImageElement>(null);

  // Desktop Image 1
  useEffect(() => {
    if (desktopImage1Ref.current) {
      const img = desktopImage1Ref.current;
      const handleLoad = () => {
        if (img.naturalWidth > 0 && img.naturalHeight > 0) {
          const ratio = img.naturalHeight / img.naturalWidth;
          setDesktopImage1Ratio(ratio);
        }
      };
      if (img.complete) {
        handleLoad();
      } else {
        img.addEventListener("load", handleLoad);
        return () => img.removeEventListener("load", handleLoad);
      }
    }
  }, []);

  // Desktop Image 2
  useEffect(() => {
    if (desktopImage2Ref.current) {
      const img = desktopImage2Ref.current;
      const handleLoad = () => {
        if (img.naturalWidth > 0 && img.naturalHeight > 0) {
          const ratio = img.naturalHeight / img.naturalWidth;
          setDesktopImage2Ratio(ratio);
        }
      };
      if (img.complete) {
        handleLoad();
      } else {
        img.addEventListener("load", handleLoad);
        return () => img.removeEventListener("load", handleLoad);
      }
    }
  }, []);

  // Desktop Image 3
  useEffect(() => {
    if (desktopImage3Ref.current) {
      const img = desktopImage3Ref.current;
      const handleLoad = () => {
        if (img.naturalWidth > 0 && img.naturalHeight > 0) {
          const ratio = img.naturalHeight / img.naturalWidth;
          setDesktopImage3Ratio(ratio);
        }
      };
      if (img.complete) {
        handleLoad();
      } else {
        img.addEventListener("load", handleLoad);
        return () => img.removeEventListener("load", handleLoad);
      }
    }
  }, []);

  // Desktop Image 4
  useEffect(() => {
    if (desktopImage4Ref.current) {
      const img = desktopImage4Ref.current;
      const handleLoad = () => {
        if (img.naturalWidth > 0 && img.naturalHeight > 0) {
          const ratio = img.naturalHeight / img.naturalWidth;
          setDesktopImage4Ratio(ratio);
        }
      };
      if (img.complete) {
        handleLoad();
      } else {
        img.addEventListener("load", handleLoad);
        return () => img.removeEventListener("load", handleLoad);
      }
    }
  }, []);

  // Mobile Image 1
  useEffect(() => {
    if (mobileImage1Ref.current) {
      const img = mobileImage1Ref.current;
      const handleLoad = () => {
        if (img.naturalWidth > 0 && img.naturalHeight > 0) {
          const ratio = img.naturalHeight / img.naturalWidth;
          setMobileImage1Ratio(ratio);
        }
      };
      if (img.complete) {
        handleLoad();
      } else {
        img.addEventListener("load", handleLoad);
        return () => img.removeEventListener("load", handleLoad);
      }
    }
  }, []);

  // Mobile Image 2
  useEffect(() => {
    if (mobileImage2Ref.current) {
      const img = mobileImage2Ref.current;
      const handleLoad = () => {
        if (img.naturalWidth > 0 && img.naturalHeight > 0) {
          const ratio = img.naturalHeight / img.naturalWidth;
          setMobileImage2Ratio(ratio);
        }
      };
      if (img.complete) {
        handleLoad();
      } else {
        img.addEventListener("load", handleLoad);
        return () => img.removeEventListener("load", handleLoad);
      }
    }
  }, []);

  // Mobile Image 3
  useEffect(() => {
    if (mobileImage3Ref.current) {
      const img = mobileImage3Ref.current;
      const handleLoad = () => {
        if (img.naturalWidth > 0 && img.naturalHeight > 0) {
          const ratio = img.naturalHeight / img.naturalWidth;
          setMobileImage3Ratio(ratio);
        }
      };
      if (img.complete) {
        handleLoad();
      } else {
        img.addEventListener("load", handleLoad);
        return () => img.removeEventListener("load", handleLoad);
      }
    }
  }, []);

  // Mobile Image 4
  useEffect(() => {
    if (mobileImage4Ref.current) {
      const img = mobileImage4Ref.current;
      const handleLoad = () => {
        if (img.naturalWidth > 0 && img.naturalHeight > 0) {
          const ratio = img.naturalHeight / img.naturalWidth;
          setMobileImage4Ratio(ratio);
        }
      };
      if (img.complete) {
        handleLoad();
      } else {
        img.addEventListener("load", handleLoad);
        return () => img.removeEventListener("load", handleLoad);
      }
    }
  }, []);

  return (
    <section className="flex flex-col gap-3 items-center justify-center px-4 sm:px-16 py-16 w-full">
      {/* Desktop Layout */}
      <div className="hidden md:flex flex-col gap-3 items-center w-full max-w-[1072px]">
        {/* Title Container */}
        <div className="flex flex-col gap-1.5 items-start text-center w-full">
          <h2 className="font-bold text-[32px] leading-[40px] text-gray-900 w-full">
            Scan all the Opportunities Seemlessly!
          </h2>
          <p className="font-medium text-[24px] leading-[40px] text-gray-600 w-full">
            Real-time visibility into global tenders - all in one simple view
          </p>
        </div>

        {/* Function Container */}
        <div className="bg-gradient-to-t from-[rgba(244,135,22,0.5)] to-[rgba(244,135,22,0)] flex flex-col gap-4 items-center justify-start p-[45px] rounded-[29px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] w-full">
          {/* Function Card 1 */}
          <div className="bg-white flex flex-col gap-3 items-start p-4 rounded-xl w-full max-w-[982px]">
            <div className="flex flex-col gap-2 items-start text-black w-full">
              <h3 className="font-bold text-[20px] leading-none text-black whitespace-pre">
                Search exactly the Opportunities You want
              </h3>
              <div className="font-normal text-base leading-[1.3] text-black w-[950px]">
                <p className="mb-0">Type any opportunities you are looking for now. Our AI read and compare it with all the tenders' information up to details.</p>
                <p>Empower your searching process with more delicated but easy way.</p>
              </div>
            </div>
            {/* ImageContainer */}
            <div className="rounded-[12px] w-full relative overflow-hidden" style={{ paddingBottom: desktopImage1Ratio ? `${desktopImage1Ratio * 100}%` : "0.001%" }}>
              <img
                ref={desktopImage1Ref}
                src="/FunctionCard 1.png"
                alt="Function Card 1"
                className="absolute inset-0 w-full h-full object-contain object-center"
              />
            </div>
          </div>

          {/* Function Card 2 */}
          <div className="bg-white flex flex-col gap-4 items-start p-4 rounded-xl w-full max-w-[982px]">
            <div className="flex flex-col gap-2 items-start text-black w-full">
              <h3 className="font-bold text-[20px] leading-none text-black whitespace-pre">
                AI Summary & Analyze
              </h3>
              <p className="font-normal text-base leading-[1.3] text-black">
                Do not waste your time on reading & oraganizing massive tenders' information. Tenderbug automatically proceed and provide the key informations you need.
              </p>
            </div>
            {/* ImageContainer */}
            <div className="rounded-[12px] w-full relative overflow-hidden" style={{ paddingBottom: desktopImage2Ratio ? `${desktopImage2Ratio * 100}%` : "0.001%" }}>
              <img
                ref={desktopImage2Ref}
                src="/FunctionCard 2.png"
                alt="Function Card 2"
                className="absolute inset-0 w-full h-full object-contain object-center"
              />
            </div>
          </div>

          {/* Function Card 3 & 4 Container - Keep them on the same row */}
          <div className="flex gap-4 items-stretch w-full max-w-[982px]">
            {/* Function Card 3 */}
            <div className="bg-white flex flex-col gap-4 items-start p-4 rounded-xl flex-[0_0_58%] min-w-0">
              <div className="flex flex-col gap-2 items-start text-black whitespace-pre">
                <h3 className="font-bold text-[20px] leading-none text-black">
                  All Tender in One Place
                </h3>
                <p className="font-normal text-base leading-[1.3] text-black">
                  You can see all the opporunities in here.
                </p>
              </div>
              {/* ImageContainer */}
              <div className="rounded-[12px] w-full relative overflow-hidden" style={{ paddingBottom: desktopImage3Ratio ? `${desktopImage3Ratio * 100}%` : "0.001%" }}>
                <img
                  ref={desktopImage3Ref}
                  src="/FunctionCard 3.png"
                  alt="Function Card 3"
                  className="absolute inset-0 w-full h-full object-contain object-center"
                />
              </div>
            </div>

            {/* Function Card 4 */}
            <div className="bg-white flex flex-col gap-[10px] items-start p-4 rounded-xl flex-1 min-w-0">
              <div className="flex flex-col gap-2 items-start text-black whitespace-pre">
                <h3 className="font-bold text-[20px] leading-none text-black">
                  Catch up Recent News on your Bid
                </h3>
                <p className="font-normal text-base leading-[1.5] text-black">
                  manage for you not to miss things.
                </p>
              </div>
              {/* ImageContainer */}
              <div className="rounded-[12px] w-full relative overflow-hidden" style={{ paddingBottom: desktopImage4Ratio ? `${desktopImage4Ratio * 100}%` : "0.001%" }}>
                <img
                  ref={desktopImage4Ref}
                  src="/FunctionCard 4.png"
                  alt="Function Card 4"
                  className="absolute inset-0 w-full h-full object-contain object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Layout */}
      <div className="flex md:hidden flex-col gap-3 items-center w-full">
        {/* Title Container */}
        <div className="flex flex-col gap-1 items-start text-center w-full">
          <h2 className="font-medium text-base leading-none text-gray-900 w-full">
            Scan all the Opportunities Seemlessly!
          </h2>
          <p className="font-medium text-[10px] leading-[1.3] text-gray-600 tracking-[0.15px] w-full">
            Real-time visibility into global tenders - all in one simple view
          </p>
        </div>

        {/* Function Container */}
        <div className="bg-gradient-to-b from-[rgba(244,135,22,0.3)] to-[#f48716] flex flex-col gap-2 items-start p-2 rounded-xl shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] w-[370px]">
          {/* Function Card 1 */}
          <div className="bg-white flex flex-col gap-1.5 items-start p-2 rounded-lg w-full">
            <div className="flex flex-col gap-0.5 items-start text-gray-900 w-full">
              <h3 className="font-bold text-[8px] leading-none w-full">
                Search exactly the Opportunities You want
              </h3>
              <div className="font-normal text-[6px] leading-[1.3] w-full">
                <p className="mb-0">Type any opportunities you are looking for now. AI read and compare it with all the tenders' information up to details.</p>
                <p>Empower your searching process with more delicated but easy way.</p>
              </div>
            </div>
            {/* ImageContainer */}
            <div className="rounded-lg w-full relative overflow-hidden" style={{ paddingBottom: mobileImage1Ratio ? `${mobileImage1Ratio * 100}%` : "0.001%" }}>
              <img
                ref={mobileImage1Ref}
                src="/FunctionCard 1.png"
                alt="Function Card 1"
                className="absolute inset-0 w-full h-full object-contain object-center"
              />
            </div>
          </div>

          {/* Function Card 2 */}
          <div className="bg-white flex flex-col gap-1.5 items-start p-2 rounded-lg w-full">
            <div className="flex flex-col gap-0.5 items-start text-gray-900 w-full">
              <h3 className="font-bold text-[8px] leading-none w-full">
                AI Summary & Analyze
              </h3>
              <p className="font-normal text-[6px] leading-[1.3] w-full">
                Do not waste your time on reading & oraganizing massive tenders' information. Tenderbug automatically proceed and provide the key informations you need.
              </p>
            </div>
            {/* ImageContainer */}
            <div className="rounded-lg w-full relative overflow-hidden" style={{ paddingBottom: mobileImage2Ratio ? `${mobileImage2Ratio * 100}%` : "0.001%" }}>
              <img
                ref={mobileImage2Ref}
                src="/FunctionCard 2.png"
                alt="Function Card 2"
                className="absolute inset-0 w-full h-full object-contain object-center"
              />
            </div>
          </div>

          {/* Function Card 3 & 4 Container - Keep them on the same row */}
          <div className="flex gap-2 items-stretch w-full">
            {/* Function Card 3 */}
            <div className="bg-white flex flex-col gap-1.5 items-start p-2 rounded-lg flex-[0_0_58%] min-w-0">
              <div className="flex flex-col gap-0.5 items-start text-gray-900 w-full">
                <h3 className="font-bold text-[8px] leading-none w-full">
                  All Tender in One Place
                </h3>
                <p className="font-normal text-[6px] leading-[1.3] w-full">
                  you can see all the opporunities in one plcae
                </p>
              </div>
              {/* ImageContainer */}
              <div className="rounded-lg w-full relative overflow-hidden" style={{ paddingBottom: mobileImage3Ratio ? `${mobileImage3Ratio * 100}%` : "0.001%" }}>
                <img
                  ref={mobileImage3Ref}
                  src="/FunctionCard 3.png"
                  alt="Function Card 3"
                  className="absolute inset-0 w-full h-full object-contain object-center"
                />
              </div>
            </div>

            {/* Function Card 4 */}
            <div className="bg-white flex flex-col gap-1.5 items-start p-2 rounded-lg h-[147px] flex-1 min-w-0">
              <div className="flex flex-col gap-0.5 items-start text-gray-900 whitespace-pre w-full">
                <h3 className="font-bold text-[8px] leading-none w-full">
                  Catch up Recent News on your Bid
                </h3>
                <p className="font-normal text-[6px] leading-[1.3] w-full">
                  manage for you not to miss things.
                </p>
              </div>
              {/* ImageContainer */}
              <div className="rounded-lg w-full relative overflow-hidden" style={{ paddingBottom: mobileImage4Ratio ? `${mobileImage4Ratio * 100}%` : "0.001%" }}>
                <img
                  ref={mobileImage4Ref}
                  src="/FunctionCard 4.png"
                  alt="Function Card 4"
                  className="absolute inset-0 w-full h-full object-contain object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
