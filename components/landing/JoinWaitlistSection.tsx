import NewsletterForm from "./NewsletterForm";

// Image URL from Figma MCP server
const imgWaitlistSectionWaitlistContainer =
  "http://localhost:3845/assets/2eaf5f8c916191bb89add81b83b1b2a167000388.png";

export default function JoinWaitlistSection() {
  return (
    <section className="flex flex-col gap-3 items-center justify-center px-4 sm:px-16 py-16 w-full">
      {/* Desktop Layout */}
      <div className="hidden md:flex flex-col gap-[10px] items-center justify-center p-[45px] rounded-[29px] w-full max-w-[712px] h-[712px] relative">
        {/* Background Image */}
        <img
          alt=""
          className="absolute inset-0 w-full h-full object-cover object-center opacity-40 pointer-events-none rounded-[29px]"
          src={imgWaitlistSectionWaitlistContainer}
        />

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
      <div className="flex md:hidden flex-col gap-[10px] items-center justify-center p-[45px] rounded-[29px] w-full max-w-[280px] h-[280px] relative">
        {/* Background Image */}
        <img
          alt=""
          className="absolute inset-0 w-full h-full object-cover object-center opacity-40 pointer-events-none rounded-[29px]"
          src={imgWaitlistSectionWaitlistContainer}
        />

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

