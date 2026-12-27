import React from "react";
import { Award, Truck, Tag, ShieldCheck } from "lucide-react";

const PILLARS = [
  { icon: Award, label: "33+ Years in Raipur", color: "text-amber-700" },
  { icon: Truck, label: "Same-Day Dispatch", color: "text-sky-700" },
  { icon: Tag, label: "Up to 60% Bulk Savings", color: "text-rose-700" },
  { icon: ShieldCheck, label: "100% Genuine Brands", color: "text-emerald-700" },
];

export default function WhyChooseUs() {
  return (
    <section className="py-5 bg-white border-b border-[#EAE6DF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4">
        {PILLARS.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div key={idx} className="flex items-center gap-2 text-xs sm:text-[13px] font-medium text-[#18181B]">
              <Icon className={`w-4 h-4 shrink-0 ${item.color}`} />
              <span>{item.label}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
