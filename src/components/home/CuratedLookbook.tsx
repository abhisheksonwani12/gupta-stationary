import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function CuratedLookbook() {
  return (
    <section className="py-14 sm:py-16 bg-white">
      <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Corporate & Office */}
          <Link
            href="/shop/office-stationery"
            className="group bg-[#FAF8F5] border border-[#EAE6DF] rounded-xl p-7 sm:p-8 flex flex-col justify-between gap-6 hover:border-[#B38E5D]/50 transition-colors"
          >
            <div className="space-y-2.5">
              <span className="text-[11px] uppercase font-semibold tracking-wider text-[#7A5D38]">
                Offices &amp; Enterprises
              </span>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#141416]">
                Corporate Office Suite
              </h3>
              <p className="text-sm text-[#57534E] leading-relaxed">
                A4 reams, folders, staplers, and daily desk essentials with GST billing.
              </p>
              <span className="inline-flex items-center gap-1.5 pt-1 text-xs font-semibold text-[#967448] group-hover:underline">
                <span>Explore Office Supplies</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
            <div className="h-52 rounded-lg overflow-hidden border border-[#EAE6DF] bg-white">
              <img
                src="/images/products/office-supplies.jpg"
                alt="Corporate Office Supplies"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </Link>

          {/* Academic & Student */}
          <Link
            href="/shop/notebooks-notepads"
            className="group bg-[#FAF8F5] border border-[#EAE6DF] rounded-xl p-7 sm:p-8 flex flex-col justify-between gap-6 hover:border-[#B38E5D]/50 transition-colors"
          >
            <div className="space-y-2.5">
              <span className="text-[11px] uppercase font-semibold tracking-wider text-[#B38E5D]">
                Schools &amp; Students
              </span>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#141416]">
                Academic &amp; Exam Essentials
              </h3>
              <p className="text-sm text-[#57534E] leading-relaxed">
                Longbooks, spiral notebooks, smooth gel pens, and registers at bulk rates.
              </p>
              <span className="inline-flex items-center gap-1.5 pt-1 text-xs font-semibold text-[#B38E5D] group-hover:underline">
                <span>Explore Student Supplies</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
            <div className="h-52 rounded-lg overflow-hidden border border-[#EAE6DF] bg-white">
              <img
                src="/images/products/classmate-longbook.jpg"
                alt="Student Notebooks"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </Link>
        </div>
      </ScrollReveal>
    </section>
  );
}
