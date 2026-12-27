import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function HeroSlider() {
  return (
    <section className="relative w-full min-h-[calc(100vh-80px)] lg:min-h-[calc(100vh-90px)] flex items-center overflow-hidden border-b border-[#EAE6DF] bg-[#FAF8F5]">
      {/* Photo Showcase */}
      <div className="absolute inset-y-0 right-0 w-full md:w-[60%] lg:w-[55%] z-0 overflow-hidden">
        <Image
          src="/images/hero/hero-single-seedpencil.jpg"
          alt="Eco-Friendly Plantable Stationery"
          fill
          priority
          unoptimized
          sizes="(max-width: 768px) 100vw, 55vw"
          className="object-cover object-right md:object-[90%_center]"
        />
        <div className="hidden md:block absolute inset-y-0 left-0 w-48 lg:w-72 bg-gradient-to-r from-[#FAF8F5] via-[#FAF8F5]/85 to-transparent z-[1]" />
        <div className="absolute inset-0 bg-[#FAF8F5]/85 backdrop-blur-[1px] md:hidden z-[1]" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-32 w-full">
        <div className="max-w-xl lg:max-w-2xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-[#EDD9BE] text-[#7A5D38] text-[11px] uppercase tracking-[0.14em] font-semibold rounded-md shadow-xs">
            <span className="w-1.5 h-1.5 rounded-sm bg-[#B38E5D]" />
            <span>Zero Waste • Plantable Organic Seeds</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl lg:text-[54px] font-bold tracking-tight text-[#141416] leading-[1.08]">
            Eco-Friendly Plantable Stationery
          </h1>

          <p className="text-sm sm:text-base text-[#57534E] leading-relaxed max-w-lg">
            Biodegradable wooden seed pencils you can plant when you&apos;re done writing.
          </p>

          <div className="pt-2 flex flex-wrap gap-3.5 items-center">
            <Link
              href="/shop/eco-friendly-range"
              className="group px-7 py-3.5 bg-[#B38E5D] hover:bg-[#967448] text-white text-xs font-semibold tracking-wider uppercase transition-colors shadow-sm flex items-center gap-2 rounded-lg"
            >
              <span>Explore Green Range</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </Link>
            <Link
              href="/about"
              className="px-6 py-3.5 bg-white/80 backdrop-blur-sm border border-[#EAE6DF] text-[#141416] hover:border-[#B38E5D] hover:text-[#967448] text-xs font-semibold tracking-wider uppercase transition-colors rounded-lg"
            >
              Our Story
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
