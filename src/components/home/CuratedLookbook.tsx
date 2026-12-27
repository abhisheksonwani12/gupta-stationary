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
            className="group bg-[#F0FDFA] border border-teal-100 rounded-xl p-7 sm:p-8 flex flex-col justify-between gap-6 hover:border-teal-300 transition-colors"
          >
            <div className="space-y-2.5">
              <span className="text-[11px] uppercase font-semibold tracking-wider text-teal-800">
                Offices &amp; Enterprises
              </span>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#141416]">
                Corporate Office Suite
              </h3>
              <p className="text-sm text-[#57534E] leading-relaxed">
                A4 reams, folders, staplers, and daily desk essentials with GST billing.
              </p>
              <span className="inline-flex items-center gap-1.5 pt-1 text-xs font-semibold text-teal-700 group-hover:underline">
                <span>Explore Office Supplies</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
            <div className="h-52 rounded-lg overflow-hidden border border-teal-100 bg-white">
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
            className="group bg-[#FFFBEB] border border-amber-100 rounded-xl p-7 sm:p-8 flex flex-col justify-between gap-6 hover:border-amber-300 transition-colors"
          >
            <div className="space-y-2.5">
              <span className="text-[11px] uppercase font-semibold tracking-wider text-amber-800">
                Schools &amp; Students
              </span>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#141416]">
                Academic &amp; Exam Essentials
              </h3>
              <p className="text-sm text-[#57534E] leading-relaxed">
                Longbooks, spiral notebooks, smooth gel pens, and registers at bulk rates.
              </p>
              <span className="inline-flex items-center gap-1.5 pt-1 text-xs font-semibold text-amber-800 group-hover:underline">
                <span>Explore Student Supplies</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
            <div className="h-52 rounded-lg overflow-hidden border border-amber-100 bg-white">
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
