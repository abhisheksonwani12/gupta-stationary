"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  CreditCard,
  Truck,
  ShieldCheck,
  Award,
} from "lucide-react";

import { usePathname } from "next/navigation";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const pathname = usePathname();

  // Hide customer footer in admin portal
  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer className="bg-gradient-to-br from-[#EEF2FF] via-[#FAF8F5] to-[#FFF7ED] text-[#18181B] pt-16 pb-12 border-t border-indigo-100">
      {/* Brand Value Strip */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 mb-12 border-b border-[#E8E3DA]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-sky-50 border border-sky-200 flex items-center justify-center text-sky-600 shadow-xs">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold tracking-wide uppercase text-[#18181B]">Same-Day Delivery</h4>
              <p className="text-xs text-[#57534E] mt-0.5">Free on orders &gt; ₹500 across Raipur</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600 shadow-xs">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold tracking-wide uppercase text-[#18181B]">33+ Years of Trust</h4>
              <p className="text-xs text-[#57534E] mt-0.5">Serving Raipur schools & offices since 1990</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 shadow-xs">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold tracking-wide uppercase text-[#18181B]">100% Original & ISI</h4>
              <p className="text-xs text-[#57534E] mt-0.5">Direct manufacturer warranty guarantee</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-rose-50 border border-rose-200 flex items-center justify-center text-rose-600 shadow-xs">
              <CreditCard className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold tracking-wide uppercase text-[#18181B]">Up to 60% Bulk Savings</h4>
              <p className="text-xs text-[#57534E] mt-0.5">Wholesale pricing & GST input credit</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Column 1: Brand & Contact Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="space-y-2">
              <Link href="/" className="inline-block group">
                <span className="font-['Playfair_Display',Georgia,serif] text-2xl sm:text-3xl font-semibold tracking-[-0.01em] text-[#141416] leading-none group-hover:text-indigo-700 transition-colors">
                  Instant Stationary
                </span>
              </Link>
              <p className="text-[10px] uppercase tracking-[0.25em] text-indigo-700 font-semibold">
                Fast Dispatch • Raipur & Pan-India
              </p>
            </div>
            <p className="text-xs text-[#57534E] leading-relaxed max-w-sm">
              Raipur&apos;s premier supplier of premium writing instruments, eco-friendly journals, office supplies, and school stationery. Lowest prices guaranteed for retail and bulk orders.
            </p>

            <div className="space-y-2.5 pt-2 text-xs text-[#44403C]">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-rose-600 flex-shrink-0 mt-0.5" />
                <span>Mowa, Dubey Colony, Near Durga Temple, Raipur, CG - 492001</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-indigo-600 flex-shrink-0" />
                <a href="tel:8839715995" className="hover:text-indigo-700 transition-colors">
                  +91 8839715995 (Phone & WhatsApp)
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-amber-600 flex-shrink-0" />
                <a href="mailto:support@instantstationary.com" className="hover:text-indigo-700 transition-colors">
                  support@instantstationary.com
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>Mon - Sat: 10:00 AM - 11:00 PM | Sun: 11:00 AM - 9:00 PM</span>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-luxury text-indigo-700">
              Explore Catalog
            </h4>
            <ul className="space-y-2 text-xs text-[#57534E]">
              <li>
                <Link href="/shop" className="hover:text-indigo-700 transition-colors">
                  All Products
                </Link>
              </li>
              <li>
                <Link href="/shop/pens-pencils" className="hover:text-indigo-700 transition-colors">
                  Pens & Pencils
                </Link>
              </li>
              <li>
                <Link href="/shop/notebooks-notepads" className="hover:text-indigo-700 transition-colors">
                  Notebooks & Planners
                </Link>
              </li>
              <li>
                <Link href="/shop/copier-paper" className="hover:text-indigo-700 transition-colors">
                  A4 Copy & Cardstock
                </Link>
              </li>
              <li>
                <Link href="/shop/office-stationery" className="hover:text-indigo-700 transition-colors">
                  Office Supplies
                </Link>
              </li>
              <li>
                <Link href="/shop/notebooks-notepads" className="hover:text-indigo-700 transition-colors">
                  School & Geometry
                </Link>
              </li>
              <li>
                <Link href="/shop?eco=true" className="hover:text-emerald-800 transition-colors text-emerald-700 font-semibold">
                  Eco-Friendly Range 🌱
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Customer Service & Bulk */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-luxury text-amber-700">
              Wholesale & Support
            </h4>
            <ul className="space-y-2 text-xs text-[#57534E]">
              <li>
                <Link href="/bulk-orders" className="hover:text-indigo-700 transition-colors font-semibold text-[#18181B]">
                  Wholesale & Bulk Orders
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-indigo-700 transition-colors">
                  Our 33-Year Story
                </Link>
              </li>
              <li>
                <Link href="/testimonials" className="hover:text-indigo-700 transition-colors">
                  Reviews & Ratings (4.8★)
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-indigo-700 transition-colors">
                  Articles & Guides
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-indigo-700 transition-colors">
                  Frequently Asked Questions
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-indigo-700 transition-colors">
                  Contact & Store Location
                </Link>
              </li>
              <li>
                <Link href="/account" className="hover:text-indigo-700 transition-colors">
                  User Account & Orders
                </Link>
              </li>
              <li>
                <Link href="/track-order" className="hover:text-amber-800 transition-colors text-amber-700 font-semibold">
                  Track Your Order 🚚
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter & Exclusive Offers */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-luxury text-rose-700">
              Stay Updated
            </h4>
            <p className="text-xs text-[#57534E]">
              Subscribe for exclusive bulk discounts, new product launches, and stationery tips.
            </p>

            {subscribed ? (
              <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-md text-emerald-800 text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>Thank you! 10% discount code sent to your inbox.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="flex rounded-md overflow-hidden border border-[#E8E3DA] bg-white shadow-xs">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full bg-white text-xs px-3 py-2.5 text-[#18181B] placeholder:text-gray-400 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="bg-indigo-600 text-white px-3.5 py-2.5 hover:bg-indigo-700 transition-colors flex items-center justify-center"
                    aria-label="Subscribe"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
                <span className="text-[10px] text-[#78716C] block">
                  We respect your privacy. Unsubscribe anytime.
                </span>
              </form>
            )}

            {/* Loyalty badge */}
            <div className="pt-2 border-t border-[#E8E3DA]">
              <div className="flex items-center gap-2 text-xs text-[#18181B]">
                <span className="text-amber-500">★</span>
                <span className="font-semibold">Loyalty Rewards Program</span>
              </div>
              <p className="text-[11px] text-[#78716C] mt-0.5">
                Earn points on every rupee spent. Extra 5% off for repeat customers.
              </p>
            </div>
          </div>
        </div>

        {/* Legal Links & Policies */}
        <div className="mt-12 pt-8 border-t border-[#E8E3DA] flex flex-wrap items-center justify-between gap-4 text-[11px] text-[#78716C]">
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/privacy-policy" className="hover:text-indigo-700 transition-colors">
              Privacy Policy
            </Link>
            <span>•</span>
            <Link href="/terms-and-conditions" className="hover:text-indigo-700 transition-colors">
              Terms & Conditions
            </Link>
            <span>•</span>
            <Link href="/shipping-policy" className="hover:text-indigo-700 transition-colors">
              Shipping & Delivery Policy
            </Link>
            <span>•</span>
            <Link href="/return-policy" className="hover:text-indigo-700 transition-colors">
              Return & Refund Policy
            </Link>
            <span>•</span>
            <Link href="/cancellation-policy" className="hover:text-indigo-700 transition-colors">
              Cancellation Policy
            </Link>
          </div>

          <div>
            <span>Accepted Payments: UPI • Visa/Mastercard • NetBanking • Wallets • Cash</span>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-6 text-center text-[11px] text-[#78716C]">
          © {new Date().getFullYear()} Instant Stationary. All Rights Reserved. Founded by Harsh Gupta. Proudly Serving Raipur Since 1990.
        </div>
      </div>
    </footer>
  );
}
