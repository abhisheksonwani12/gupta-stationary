"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CATEGORIES, PRODUCTS } from "@/data/products";
import ScrollReveal from "@/components/ui/ScrollReveal";

const CARD_TINTS = [
  { bg: "from-indigo-50/90 via-white to-indigo-50/40 border-indigo-100", hover: "hover:border-indigo-300", arrow: "text-indigo-600" },
  { bg: "from-amber-50/90 via-white to-amber-50/40 border-amber-100", hover: "hover:border-amber-300", arrow: "text-amber-600" },
  { bg: "from-sky-50/90 via-white to-sky-50/40 border-sky-100", hover: "hover:border-sky-300", arrow: "text-sky-600" },
  { bg: "from-rose-50/90 via-white to-rose-50/40 border-rose-100", hover: "hover:border-rose-300", arrow: "text-rose-600" },
  { bg: "from-violet-50/90 via-white to-violet-50/40 border-violet-100", hover: "hover:border-violet-300", arrow: "text-violet-600" },
  { bg: "from-emerald-50/90 via-white to-emerald-50/40 border-emerald-100", hover: "hover:border-emerald-300", arrow: "text-emerald-600" },
];

export default function CategoryShowcase() {
  const coreCategories = CATEGORIES.slice(0, 6);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const imgs = gridRef.current?.querySelectorAll("img");
    imgs?.forEach((img) => {
      if (img.complete && img.naturalWidth === 0 && !img.dataset.fallbackApplied) {
        img.dataset.fallbackApplied = "1";
        const filename = img.src.split("/").pop();
        if (filename) img.src = `/images/products/${filename}`;
      }
    });
  }, []);

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget;
    if (img.dataset.fallbackApplied) return;
    img.dataset.fallbackApplied = "1";
    const filename = img.src.split("/").pop();
    if (filename) img.src = `/images/products/${filename}`;
  };

  return (
    <section className="py-16 sm:py-20 bg-white">
      <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
            <span>All {PRODUCTS.length} Products</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* 6 Category Grid */}
        <div ref={gridRef} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5">
          {coreCategories.map((category, idx) => {
            const tint = CARD_TINTS[idx % CARD_TINTS.length];
            return (
              <Link
                key={category.id}
                href={`/shop/${category.slug}`}
                className={`group flex flex-col bg-white border border-[#EAE6DF] rounded-xl p-3 transition-all duration-300 hover:-translate-y-1 hover:shadow-luxury ${tint.hover}`}
              >
                <div className={`relative aspect-square bg-gradient-to-b border rounded-lg overflow-hidden p-4 flex items-center justify-center ${tint.bg}`}>
                  <img
                    src={category.image}
                    alt={category.name}
                    loading="lazy"
                    onError={handleImageError}
                    className="w-full h-full object-contain drop-shadow-[0_6px_12px_rgba(0,0,0,0.06)] transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>

                <div className="mt-3 px-0.5 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <h3 className="text-xs sm:text-sm font-semibold text-[#18181B] group-hover:text-indigo-700 transition-colors truncate">
                      {category.name}
                    </h3>
                    <span className="text-[11px] text-[#8A8780]">
                      {category.itemCount} items
                    </span>
                  </div>
                  <ArrowUpRight className={`w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all shrink-0 ${tint.arrow}`} />
                </div>
              </Link>
            );
          })}
        </div>
      </ScrollReveal>
    </section>
  );
}
