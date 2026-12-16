"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, MessageSquare, Calculator } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";

const BULK_ITEMS = [
  { id: "pens", label: "Executive Pens", basePrice: 25 },
  { id: "notebooks", label: "Longbooks", basePrice: 80 },
  { id: "paper", label: "A4 Reams", basePrice: 290 },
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
    <section className="py-16 sm:py-20 bg-gradient-to-br from-[#FFF7ED] via-[#FEF3C7]/65 to-[#FFE4E6]/60 text-[#18181B] border-y border-amber-200/80 relative overflow-hidden">
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/3 w-[500px] h-[500px] bg-amber-300/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/3 w-[400px] h-[400px] bg-rose-300/15 rounded-full blur-3xl pointer-events-none" />

      <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Callout */}
          <div className="lg:col-span-7 space-y-6">
            <span className="text-[11px] uppercase tracking-[0.2em] font-semibold text-amber-800 bg-white/90 px-3 py-1 rounded-full inline-block border border-amber-200 shadow-xs">
              Institutional & Corporate Wholesale
            </span>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#141416] leading-[1.12]">
              Wholesale & Bulk Orders — <br className="hidden sm:block" />
              <span className="text-amber-700">Up to 60% Off</span>
            </h2>

            <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed max-w-xl">
              Serving schools, coaching centers, corporate offices, and local retailers across Raipur since 1990. Whether you need 50 pens or 50,000 notebooks, Instant Stationary offers guaranteed stock, custom quotes in 2 hours, and same-day delivery.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5 pt-2">
              <button
                type="button"
                onClick={() => setQuantity(25)}
                className={`text-left border rounded-xl p-3.5 transition-all ${
                  quantity < 100
                    ? "bg-amber-600 text-white border-amber-700 shadow-md"
                    : "bg-white/90 border-amber-200/80 hover:border-amber-400 text-[#18181B]"
                }`}
              >
                <div className={`text-base sm:text-lg font-bold tabular-nums ${quantity < 100 ? "text-white" : "text-amber-700"}`}>10 - 49 Units</div>
                <div className={`text-xs mt-0.5 ${quantity < 100 ? "text-amber-100" : "text-[#57534E]"}`}>15% - 20% OFF</div>
              </button>
              <button
                type="button"
                onClick={() => setQuantity(150)}
                className={`text-left border rounded-xl p-3.5 transition-all ${
                  quantity >= 100 && quantity < 500
                    ? "bg-amber-600 text-white border-amber-700 shadow-md"
                    : "bg-white/90 border-amber-200/80 hover:border-amber-400 text-[#18181B]"
                }`}
              >
                <div className={`text-base sm:text-lg font-bold tabular-nums ${quantity >= 100 && quantity < 500 ? "text-white" : "text-amber-700"}`}>100 - 499 Units</div>
                <div className={`text-xs mt-0.5 ${quantity >= 100 && quantity < 500 ? "text-amber-100" : "text-[#57534E]"}`}>40% - 47% OFF</div>
              </button>
              <button
                type="button"
                onClick={() => setQuantity(500)}
                className={`text-left border rounded-xl p-3.5 transition-all col-span-2 sm:col-span-1 ${
                  quantity >= 500
                    ? "bg-amber-600 text-white border-amber-700 shadow-md"
                    : "bg-white/90 border-amber-200/80 hover:border-amber-400 text-[#18181B]"
                }`}
              >
                <div className={`text-base sm:text-lg font-bold tabular-nums ${quantity >= 500 ? "text-white" : "text-amber-700"}`}>500+ Units</div>
                <div className={`text-xs mt-0.5 ${quantity >= 500 ? "text-amber-100" : "text-[#57534E]"}`}>55% - 60% OFF</div>
              </button>
            </div>

            {/* Interactive Live Savings Estimator */}
            <div className="bg-white/95 border border-amber-200 rounded-xl p-4 sm:p-5 space-y-4 shadow-soft">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-amber-800 uppercase tracking-wider">
                  <Calculator className="w-4 h-4 text-amber-600" />
                  <span>Live Savings Estimator</span>
                </div>
                <div className="flex items-center gap-1.5">
                  {BULK_ITEMS.map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => setSelectedItem(b.id)}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-colors ${
                        selectedItem === b.id
                          ? "bg-amber-600 text-white shadow-xs"
                          : "bg-amber-50 text-amber-900 hover:bg-amber-100 border border-amber-200"
                      }`}
                    >
                      {b.label}
                    </button>
                  ))}
                </div>
              </div>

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
                  className="w-full accent-amber-600 cursor-pointer"
                />
              </div>

              <div className="grid grid-cols-3 gap-3 pt-2 border-t border-amber-100 text-xs tabular-nums">
                <div>
                  <span className="text-[#78716C] block text-[11px]">Discount</span>
                  <span className="text-sm font-bold text-amber-700">{Math.round(discountRate * 100)}% OFF</span>
                </div>
                <div>
                  <span className="text-[#78716C] block text-[11px]">Est. Unit Price</span>
                  <span className="text-sm font-bold text-[#18181B]">₹{discountedUnit}</span>
                </div>
                <div>
                  <span className="text-[#78716C] block text-[11px]">You Save</span>
                  <span className="text-sm font-bold text-emerald-700">₹{totalSavings.toLocaleString("en-IN")}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3.5 pt-1">
              <Link
                href="/bulk-orders"
                className="px-7 py-3.5 bg-amber-600 text-white text-xs font-semibold uppercase tracking-wider hover:bg-amber-700 transition-colors flex items-center gap-2 rounded-md shadow-md"
              >
                <span>Request Custom Bulk Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={`https://wa.me/918839715995?text=${whatsappText}`}
                target="_blank"
                rel="noreferrer"
                className="px-6 py-3.5 bg-emerald-600 text-white text-xs font-semibold uppercase tracking-wider hover:bg-emerald-700 transition-colors flex items-center gap-2 rounded-md shadow-sm"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp Quote</span>
              </a>
            </div>
          </div>

          {/* Right Summary Box */}
          <div className="lg:col-span-5 bg-white/95 border border-amber-200 rounded-xl p-6 sm:p-8 space-y-5 shadow-luxury">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#141416] border-b border-amber-100 pb-3">
              Simple 5-Step Bulk Order Process
            </h3>

            <div className="space-y-4 text-xs text-[#57534E]">
              <div className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-amber-100 text-amber-800 border border-amber-200 font-bold flex items-center justify-center flex-shrink-0 text-xs">
                  1
                </span>
                <div>
                  <strong className="text-[#18181B]">Browse Our Catalog:</strong> Select items and quantities you need.
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-sky-100 text-sky-800 border border-sky-200 font-bold flex items-center justify-center flex-shrink-0 text-xs">
                  2
                </span>
                <div>
                  <strong className="text-[#18181B]">Request Quote:</strong> Fill online form or message us on WhatsApp.
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-rose-100 text-rose-800 border border-rose-200 font-bold flex items-center justify-center flex-shrink-0 text-xs">
                  3
                </span>
                <div>
                  <strong className="text-[#18181B]">Get Custom Pricing:</strong> Receive exact quote within 2 hours.
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200 font-bold flex items-center justify-center flex-shrink-0 text-xs">
                  4
                </span>
                <div>
                  <strong className="text-[#18181B]">Confirm Order & Invoice:</strong> Receive GST tax invoice.
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-amber-100 text-amber-800 border border-amber-200 font-bold flex items-center justify-center flex-shrink-0 text-xs">
                  5
                </span>
                <div>
                  <strong className="text-[#18181B]">Same-Day Delivery:</strong> Delivered across Raipur within 24h.
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-amber-100 text-xs text-[#78716C] flex items-center justify-between font-medium">
              <span>GST Compliant Invoicing</span>
              <span>•</span>
              <span>15-30 Days Credit Terms</span>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
