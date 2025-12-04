import type { Tender } from "@/types/tender";

interface TenderCardProps {
  tender: Tender;
}

export default function TenderCard({ tender }: TenderCardProps) {
  return (
    <div className="bg-white border border-gray-800 rounded-xl p-3 w-full">
      <div className="flex flex-col gap-2.5">
        {/* Title */}
        <div className="flex gap-2.5 items-center w-full">
          <h3 className="font-semibold text-2xl leading-[1.2] text-gray-600 tracking-[-0.48px]">
            {tender.title || "Title"}
          </h3>
        </div>

        {/* Notice ID */}
        <div className="flex gap-2 items-center text-sm leading-[1.4] text-gray-600">
          <span className="font-normal">Notice ID:</span>
          <span className="font-semibold">{tender.noticeId || "N/A"}</span>
        </div>

        {/* Info Grid */}
        <div className="flex gap-3 items-center flex-wrap">
          {/* Department */}
          {tender.department && (
            <div className="flex flex-col items-start text-sm leading-[1.4] text-gray-600">
              <span className="font-normal">Department</span>
              <span className="font-semibold">{tender.department}</span>
            </div>
          )}

          {/* Subtier */}
          {tender.subTier && (
            <div className="flex flex-col items-start text-sm leading-[1.4] text-gray-600">
              <span className="font-normal">Subtier</span>
              <span className="font-semibold">{tender.subTier}</span>
            </div>
          )}

          {/* Office */}
          {tender.office && (
            <div className="flex flex-col items-start text-sm leading-[1.4] text-gray-600">
              <span className="font-normal">Office</span>
              <span className="font-semibold">{tender.office}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}


