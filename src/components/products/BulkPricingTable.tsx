import React from "react";
import { BulkTier } from "@/types";
import { formatPrice } from "@/lib/utils";
import { CheckCircle } from "lucide-react";

interface BulkPricingTableProps {
  bulkPricing: BulkTier[];
  currentQuantity?: number;
  onSelectTier?: (qty: number) => void;
}

export default function BulkPricingTable({
  bulkPricing,
  currentQuantity = 1,
  onSelectTier,
}: BulkPricingTableProps) {
  if (!bulkPricing || bulkPricing.length <= 1) return null;

  return (
    <div className="border border-[#EAE6DF] rounded-xl bg-[#FAF8F5]/70 p-4 mt-2">
      <div className="flex items-center justify-between mb-3">
        <h4 className="text-xs font-semibold text-[#18181B]">
          Volume pricing
        </h4>
        <span className="text-[11px] text-[#967448] font-medium">
          Up to {bulkPricing[bulkPricing.length - 1].discountPercent}% off
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs tabular-nums">
          <thead>
            <tr className="border-b border-[#EAE6DF] text-[#78716C] font-medium">
              <th className="pb-2">Qty</th>
              <th className="pb-2">Discount</th>
              <th className="pb-2 text-right">Per unit</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EAE6DF]/60">
            {bulkPricing.map((tier, idx) => {
              const isActive =
                currentQuantity >= tier.minQty &&
                (tier.maxQty === undefined || currentQuantity <= tier.maxQty);

              return (
                <tr
                  key={idx}
                  onClick={() => onSelectTier && onSelectTier(tier.minQty)}
                  className={`transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[#FBF8F3] font-semibold text-[#141416]"
                      : "text-[#57534E] hover:bg-white/70"
                  }`}
                >
                  <td className="py-2 flex items-center gap-1.5">
                    {isActive && <CheckCircle className="w-3.5 h-3.5 text-[#967448]" />}
                    <span>
                      {tier.maxQty ? `${tier.minQty}–${tier.maxQty}` : `${tier.minQty}+`}
                    </span>
                  </td>
                  <td className="py-2">
                    {tier.discountPercent > 0 ? (
                      <span className="text-emerald-700 font-medium">
                        {tier.discountPercent}% off
                      </span>
                    ) : (
                      <span className="text-[#A09D96]">Standard</span>
                    )}
                  </td>
                  <td className="py-2 text-right font-semibold text-[#141416]">
                    {formatPrice(tier.pricePerUnit)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
