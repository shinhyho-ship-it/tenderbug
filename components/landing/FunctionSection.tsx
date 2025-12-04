"use client";

export default function FunctionSection() {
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
        <div className="bg-gradient-to-t from-[rgba(244,135,22,0.5)] to-[rgba(244,135,22,0)] flex flex-wrap gap-4 items-start p-[45px] rounded-[29px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] w-full h-[1121.6px]">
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
            {/* ImageContainer - Gray background */}
            <div className="bg-gray-300 rounded-[12px] w-full h-[166px]" />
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
            {/* ImageContainer - Gray background */}
            <div className="bg-gray-300 rounded-[12px] w-full h-[266px]" />
          </div>

          {/* Function Card 3 */}
          <div className="bg-white flex flex-col gap-4 items-start p-4 rounded-xl grow h-[335.6px]">
            <div className="flex flex-col gap-2 items-start text-black whitespace-pre">
              <h3 className="font-bold text-[20px] leading-none text-black">
                All Tender in One Place
              </h3>
              <p className="font-normal text-base leading-[1.3] text-black">
                You can see all the opporunities in here.
              </p>
            </div>
            {/* ImageContainer - Gray background */}
            <div className="bg-gray-300 rounded-[12px] w-full flex-1" />
          </div>

          {/* Function Card 4 */}
          <div className="bg-white flex flex-col gap-[10px] items-start p-4 rounded-xl w-[400px]">
            <div className="flex flex-col gap-2 items-start text-black whitespace-pre">
              <h3 className="font-bold text-[20px] leading-none text-black">
                Catch up Recent News on your Bid
              </h3>
              <p className="font-normal text-base leading-[1.5] text-black">
                manage for you not to miss things.
              </p>
            </div>
            {/* ImageContainer - Gray background */}
            <div className="bg-gray-300 rounded-[12px] w-full h-[241.6px]" />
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
        <div className="bg-gradient-to-b from-[rgba(244,135,22,0.3)] to-[#f48716] flex flex-wrap gap-2 items-start justify-center p-2 rounded-xl shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] w-[370px]">
          {/* Function Card 1 */}
          <div className="bg-white flex flex-col gap-1.5 items-start p-2 rounded-lg grow min-w-0">
            <div className="flex flex-col gap-0.5 items-start text-gray-900 w-full">
              <h3 className="font-bold text-[8px] leading-none w-full">
                Search exactly the Opportunities You want
              </h3>
              <div className="font-normal text-[6px] leading-[1.3] w-full">
                <p className="mb-0">Type any opportunities you are looking for now. AI read and compare it with all the tenders' information up to details.</p>
                <p>Empower your searching process with more delicated but easy way.</p>
              </div>
            </div>
            {/* ImageContainer - Gray background */}
            <div className="bg-gray-300 rounded-lg w-full h-[63.76px]" />
          </div>

          {/* Function Card 2 */}
          <div className="bg-white flex flex-col gap-1.5 items-start p-2 rounded-lg w-[354px]">
            <div className="flex flex-col gap-0.5 items-start text-gray-900 w-full">
              <h3 className="font-bold text-[8px] leading-none w-full">
                AI Summary & Analyze
              </h3>
              <p className="font-normal text-[6px] leading-[1.3] w-full">
                Do not waste your time on reading & oraganizing massive tenders' information. Tenderbug automatically proceed and provide the key informations you need.
              </p>
            </div>
            {/* ImageContainer - Gray background */}
            <div className="bg-gray-300 rounded-lg w-full h-[105px]" />
          </div>

          {/* Function Card 3 */}
          <div className="bg-white flex flex-col gap-1.5 items-start p-2 rounded-lg grow h-[147px]">
            <div className="flex flex-col gap-0.5 items-start text-gray-900 w-full">
              <h3 className="font-bold text-[8px] leading-none w-full">
                All Tender in One Place
              </h3>
              <p className="font-normal text-[6px] leading-[1.3] w-full">
                you can see all the opporunities in one plcae
              </p>
            </div>
            {/* ImageContainer - Gray background */}
            <div className="bg-gray-300 rounded-lg w-full flex-1" />
          </div>

          {/* Function Card 4 */}
          <div className="bg-white flex flex-col gap-1.5 items-start p-2 rounded-lg h-[147px]">
            <div className="flex flex-col gap-0.5 items-start text-gray-900 whitespace-pre w-full">
              <h3 className="font-bold text-[8px] leading-none w-full">
                Catch up Recent News on your Bid
              </h3>
              <p className="font-normal text-[6px] leading-[1.3] w-full">
                manage for you not to miss things.
              </p>
            </div>
            {/* ImageContainer - Gray background */}
            <div className="bg-gray-300 rounded-lg w-full h-[105px]" />
          </div>
        </div>
      </div>
    </section>
  );
}
