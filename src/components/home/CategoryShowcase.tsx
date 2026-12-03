import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CATEGORIES } from "@/data/products";

export default function CategoryShowcase() {
  const coreCategories = CATEGORIES.slice(0, 6);

  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <span className="text-[11px] uppercase tracking-[0.18em] font-medium text-[#967448]">
              Curated Catalog
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-[#141416] mt-1.5">
              Shop by Category
            </h2>
          </div>
          <Link
            href="/shop"
            className="text-xs font-semibold uppercase tracking-wider text-[#18181B] hover:text-[#967448] transition-colors inline-flex items-center gap-1 self-start sm:self-auto"
          >
            <span>All 142 Products</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* 6 Category Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5">
          {coreCategories.map((category) => (
            <Link
              key={category.id}
              href={`/shop/${category.slug}`}
              className="group flex flex-col bg-white border border-[#EAE6DF] rounded-lg p-3 transition-all duration-300 hover:-translate-y-1 hover:border-[#B38E5D]/60 hover:shadow-luxury"
            >
              <div className="relative aspect-square bg-gradient-to-b from-white via-[#FDFCFB] to-[#F7F4EE] border border-[#F2EFE9] rounded-md overflow-hidden p-4 flex items-center justify-center">
                <img
                  src={category.image}
                  alt={category.name}
                  loading="lazy"
                  className="w-full h-full object-contain drop-shadow-[0_6px_12px_rgba(0,0,0,0.06)] transition-transform duration-500 ease-out group-hover:scale-108"
                />
              </div>

              <div className="mt-3 px-0.5 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <h3 className="text-xs sm:text-sm font-semibold text-[#18181B] group-hover:text-[#967448] transition-colors truncate">
                    {category.name}
                  </h3>
                  <span className="text-[11px] text-[#8A8780]">
                    {category.itemCount} items
                  </span>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#B38E5D] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all shrink-0" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
