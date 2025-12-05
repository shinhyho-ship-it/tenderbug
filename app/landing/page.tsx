import HeroSection from "@/components/landing/HeroSection";
import OverviewSection from "@/components/landing/OverviewSection";
import FunctionSection from "@/components/landing/FunctionSection";
import JoinWaitlistSection from "@/components/landing/JoinWaitlistSection";

export default function LandingPage() {
  return (
    <main className="bg-white flex flex-col items-start w-full min-h-screen">
      {/* Hero Section */}
      <HeroSection />

      {/* Overview Section */}
      <section className="flex flex-col md:gap-12 gap-3 items-center justify-center px-4 sm:px-16 py-16 w-full">
        {/* Desktop Title Container */}
        <div className="hidden md:flex flex-col gap-1.5 items-start text-center w-full max-w-[1072px]">
          <h2 className="font-bold text-[32px] leading-[40px] text-gray-900 w-full">
            Scan all the Opportunities Seemlessly!
          </h2>
          <p className="font-medium text-[24px] leading-[40px] text-gray-600 w-full">
            Real-time visibility into global tenders - all in one simple view
          </p>
        </div>

        {/* Mobile Title Container */}
        <div className="flex md:hidden flex-col gap-1 items-start text-center w-full">
          <h2 className="font-medium text-base leading-none text-gray-900 w-full">
            Scan all the Opportunities Seemlessly!
          </h2>
          <p className="font-medium text-[10px] leading-[1.3] text-gray-600 tracking-[0.15px] w-full">
            Real-time visibility into global tenders - all in one simple view
          </p>
        </div>

        <div className="flex flex-col gap-2.5 items-start px-0 w-full max-w-[1072px] md:pt-0 pb-8">
          <OverviewSection />
        </div>
      </section>

      {/* Function Section */}
      <FunctionSection />

      {/* Join Waitlist Section */}
      <JoinWaitlistSection />
    </main>
  );
}


