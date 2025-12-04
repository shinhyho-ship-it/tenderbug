"use client";

export default function OverviewSection() {
  return (
    <div className="w-full">
      {/* Desktop VideoContainer - Gray background as placeholder */}
      <div className="hidden md:block bg-gray-300 rounded-[16px] shadow-[0px_0px_8px_0px_rgba(0,0,0,0.25)] w-full h-[654px] max-w-[1072px]" />
      
      {/* Mobile VideoContainer - Gray background as placeholder */}
      <div className="block md:hidden bg-gray-300 rounded-[16px] shadow-[0px_0px_8px_0px_rgba(0,0,0,0.25)] w-full aspect-[370/550.24] max-w-[370px] mx-auto" />
    </div>
  );
}
