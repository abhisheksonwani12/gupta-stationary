"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ProductCard from "@/components/products/ProductCard";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { PRODUCTS } from "@/data/products";
import { useInventory } from "@/context/InventoryContext";

export default function BestsellersCarousel() {
  const { products } = useInventory();
  const [activeTab, setActiveTab] = useState<"bestsellers" | "eco" | "all">("bestsellers");

  const liveList = products.length > 0 ? products : PRODUCTS;
  const bestsellers = liveList.filter((p) => p.isBestseller);
  const ecoProducts = liveList.filter((p) => p.isEcoFriendly);

  const displayedProducts =
    activeTab === "bestsellers"
      ? (bestsellers.length > 0 ? bestsellers.slice(0, 8) : liveList.slice(0, 8))
      : activeTab === "eco"
      ? (ecoProducts.length > 0 ? ecoProducts.slice(0, 8) : liveList.slice(0, 8))
      : liveList.slice(0, 8);

  return (
    <section className="py-16 sm:py-20 bg-[#FBFBFA] border-y border-[#EAE6DF]">
      <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header with Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4 border-b border-[#EAE6DF] pb-4">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-[#141416]">
            Bestselling Stationery
          </h2>

          {/* Minimalist Filter Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            <button
              onClick={() => setActiveTab("bestsellers")}
              className={`px-4 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                activeTab === "bestsellers"
                  ? "bg-[#B38E5D] text-white shadow-sm"
                  : "bg-white text-[#57534E] hover:text-[#7A5D38] border border-[#EAE6DF] hover:border-[#EDD9BE]"
              }`}
            >
              Top Bestsellers
            </button>
            <button
              onClick={() => setActiveTab("eco")}
              className={`px-4 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                activeTab === "eco"
                  ? "bg-[#B38E5D] text-white shadow-sm"
                  : "bg-white text-[#57534E] hover:text-[#B38E5D] border border-[#EAE6DF] hover:border-[#B38E5D]/40"
              }`}
            >
              Eco-Friendly
            </button>
            <button
              onClick={() => setActiveTab("all")}
              className={`px-4 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                activeTab === "all"
                  ? "bg-[#B38E5D] text-white shadow-sm"
                  : "bg-white text-[#57534E] hover:text-[#B38E5D] border border-[#EAE6DF] hover:border-[#B38E5D]/40"
              }`}
            >
              All Essentials
            </button>
          </div>
        </div>

        {/* Product Grid */}
        <div key={activeTab} className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 animate-fade-up">
          {displayedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* View All Footer CTA */}
        <div className="mt-12 text-center">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#B38E5D] hover:bg-[#967448] text-white text-xs font-semibold uppercase tracking-wider transition-colors rounded-lg shadow-sm"
          >
            <span>Browse Full {liveList.length} Products Catalog</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </ScrollReveal>
    </section>
  );
}
