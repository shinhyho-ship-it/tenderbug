"use client";

import { useState, useEffect, useRef } from "react";

export default function OverviewSection() {
  const [videoAspectRatio, setVideoAspectRatio] = useState<number | null>(null);
  const [mobileVideoAspectRatio, setMobileVideoAspectRatio] = useState<number | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const mobileVideoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      const video = videoRef.current;
      const handleLoadedMetadata = () => {
        if (video.videoWidth > 0 && video.videoHeight > 0) {
          const ratio = video.videoHeight / video.videoWidth;
          setVideoAspectRatio(ratio);
        }
      };
      video.addEventListener("loadedmetadata", handleLoadedMetadata);
      return () => {
        video.removeEventListener("loadedmetadata", handleLoadedMetadata);
      };
    }
  }, []);

  useEffect(() => {
    if (mobileVideoRef.current) {
      const video = mobileVideoRef.current;
      const handleLoadedMetadata = () => {
        if (video.videoWidth > 0 && video.videoHeight > 0) {
          const ratio = video.videoHeight / video.videoWidth;
          setMobileVideoAspectRatio(ratio);
        }
      };
      video.addEventListener("loadedmetadata", handleLoadedMetadata);
      return () => {
        video.removeEventListener("loadedmetadata", handleLoadedMetadata);
      };
    }
  }, []);

  return (
    <div className="w-full">
      {/* Desktop VideoContainer */}
      <div className="hidden md:block w-full max-w-[1072px] overflow-hidden relative" style={{ paddingBottom: videoAspectRatio ? `${videoAspectRatio * 100}%` : "56.25%" }}>
        <video
          ref={videoRef}
          src="/video/overviewVideo.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-contain object-center"
        />
      </div>
      
      {/* Mobile VideoContainer */}
      <div className="block md:hidden w-full aspect-[370/550.24] max-w-[370px] mx-auto overflow-hidden relative">
        <video
          ref={mobileVideoRef}
          src="/video/overviewVideo_mobile.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-contain object-center"
        />
      </div>
    </div>
  );
}
