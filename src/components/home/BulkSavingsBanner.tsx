"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, MessageSquare, Calculator, FileText, Truck, CheckCircle2 } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";

const BULK_ITEMS = [
  { id: "pens", label: "Executive Pens", basePrice: 25 },
  { id: "notebooks", label: "Longbooks", basePrice: 80 },
  { id: "paper", label: "A4 Reams", basePrice: 290 },
] as const;

const TIERS = [
  { label: "10–49", off: "18%", qty: 25, match: (q: number) => q < 100 },
  { label: "100–499", off: "44%", qty: 150, match: (q: number) => q >= 100 && q < 500 },
  { label: "500+", off: "58%", qty: 500, match: (q: number) => q >= 500 },
] as const;

export default function BulkSavingsBanner() {
  const [quantity, setQuantity] = useState(150);
  const [selectedItem, setSelectedItem] = useState<(typeof BULK_ITEMS)[number]["id"]>("notebooks");

  const item = BULK_ITEMS.find((i) => i.id === selectedItem) || BULK_ITEMS[1];
  const discountRate = quantity >= 500 ? 0.58 : quantity >= 100 ? 0.44 : 0.18;
  const discountedUnit = Math.round(item.basePrice * (1 - discountRate));
  const totalSavings = (item.basePrice - discountedUnit) * quantity;
  const whatsappText = encodeURIComponent(
    `Hello Instant Stationery, I want a bulk quote for ${quantity} units of ${item.label} (~${Math.round(discountRate * 100)}% off).`
  );

  return (
    <section className="py-16 sm:py-24 bg-gradient-to-br from-[#FBF8F3] via-[#FFFBEB] to-[#FFF7ED] text-[#18181B] border-y border-[#EAE6DF] relative overflow-hidden">
      <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Concise Value Proposition & Compact Process */}
          <div className="lg:col-span-5 space-y-6">
            <span className="text-[11px] uppercase tracking-[0.16em] font-semibold text-[#7A5D38] bg-white/75 backdrop-blur-md px-3 py-1 rounded-md inline-block border border-[#EDD9BE] shadow-xs">
              Institutional Wholesale
            </span>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[#141416] leading-[1.1]">
              Wholesale &amp; Bulk Orders —{" "}
              <span className="text-[#967448]">Up to 60% Off</span>
            </h2>

            <p className="text-sm text-[#57534E] leading-relaxed">
              Volume pricing with GST invoices and credit terms for schools, offices, and retailers.
            </p>

            {/* Compact 3-Step Flow */}
            <div className="grid grid-cols-3 gap-3 pt-2">
              <div className="bg-white/65 backdrop-blur-md border border-white/80 rounded-lg p-3 shadow-xs">
                <FileText className="w-4 h-4 text-[#967448] mb-1.5" />
                <div className="text-xs font-semibold text-[#18181B]">1. Select</div>
                <div className="text-[11px] text-[#78716C]">Pick items &amp; qty</div>
              </div>
              <div className="bg-white/65 backdrop-blur-md border border-white/80 rounded-lg p-3 shadow-xs">
                <CheckCircle2 className="w-4 h-4 text-amber-600 mb-1.5" />
                <div className="text-xs font-semibold text-[#18181B]">2. Quote</div>
                <div className="text-[11px] text-[#78716C]">Exact rate in 2h</div>
              </div>
              <div className="bg-white/65 backdrop-blur-md border border-white/80 rounded-lg p-3 shadow-xs">
                <Truck className="w-4 h-4 text-emerald-700 mb-1.5" />
                <div className="text-xs font-semibold text-[#18181B]">3. Dispatch</div>
                <div className="text-[11px] text-[#78716C]">Same-day local</div>
              </div>
            </div>
          </div>

          {/* Right: Frosted Glass Interactive Bulk Calculator */}
          <div className="lg:col-span-7 bg-white/70 backdrop-blur-xl border border-white/90 rounded-2xl p-6 sm:p-8 shadow-luxury space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#18181B] uppercase tracking-wider">
                <Calculator className="w-4 h-4 text-[#967448]" />
                <span>Bulk Savings Estimator</span>
              </div>
              <div className="flex items-center gap-1.5 bg-[#FAF8F5]/80 p-1 rounded-lg border border-[#EAE6DF]">
                {BULK_ITEMS.map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setSelectedItem(b.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                      selectedItem === b.id
                        ? "bg-[#B38E5D] text-white shadow-xs"
                        : "text-[#57534E] hover:text-[#18181B]"
                    }`}
                  >
                    {b.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Tier Presets */}
            <div className="grid grid-cols-3 gap-2.5">
              {TIERS.map((t) => {
                const active = t.match(quantity);
                return (
                  <button
                    key={t.label}
                    type="button"
                    onClick={() => setQuantity(t.qty)}
                    className={`text-left border rounded-lg px-3.5 py-2.5 transition-all ${
                      active
                        ? "bg-[#B38E5D] text-white border-[#967448] shadow-sm"
                        : "bg-white/75 border-[#EAE6DF] hover:border-[#DFC095] text-[#18181B]"
                    }`}
                  >
                    <div className="text-sm font-bold tabular-nums">{t.label} units</div>
                    <div className={`text-[11px] ${active ? "text-[#F6EFE4]" : "text-[#967448] font-semibold"}`}>
                      {t.off} off
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Quantity Slider */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="bulk-qty-slider" className="text-[#57534E] font-medium">
                  Order Quantity
                </label>
                <span className="font-mono font-bold text-[#18181B] tabular-nums">{quantity} units</span>
              </div>
              <input
                id="bulk-qty-slider"
                type="range"
                min={10}
                max={1000}
                step={10}
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                className="w-full accent-[#B38E5D] cursor-pointer"
              />
            </div>

            {/* Live Stat Tiles */}
            <div className="grid grid-cols-3 gap-3 tabular-nums">
              <div className="bg-white/80 border border-[#EAE6DF] rounded-xl p-3.5">
                <span className="text-[#78716C] block text-[11px]">Discount</span>
                <span className="text-lg font-bold text-[#967448]">{Math.round(discountRate * 100)}%</span>
              </div>
              <div className="bg-white/80 border border-[#EAE6DF] rounded-xl p-3.5">
                <span className="text-[#78716C] block text-[11px]">Unit Price</span>
                <span className="text-lg font-bold text-[#18181B]">₹{discountedUnit}</span>
              </div>
              <div className="bg-emerald-50/85 border border-emerald-200/80 rounded-xl p-3.5">
                <span className="text-emerald-800 block text-[11px]">You Save</span>
                <span className="text-lg font-bold text-emerald-700">₹{totalSavings.toLocaleString("en-IN")}</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/bulk-orders"
                className="flex-1 min-w-[200px] justify-center px-6 py-3 bg-[#B38E5D] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#967448] transition-colors flex items-center gap-2 rounded-lg shadow-sm"
              >
                <span>Request Bulk Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={`https://wa.me/918839715995?text=${whatsappText}`}
                target="_blank"
                rel="noreferrer"
                className="px-5 py-3 bg-white border border-[#EAE6DF] text-[#141416] text-xs font-semibold uppercase tracking-wider hover:border-[#B38E5D] hover:text-[#B38E5D] transition-colors flex items-center justify-center gap-2 rounded-lg"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp Quote</span>
              </a>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
