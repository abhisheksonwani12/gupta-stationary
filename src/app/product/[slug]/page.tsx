"use client";

import React, { useState, use } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Star,
  Heart,
  ShoppingBag,
  Truck,
  ShieldCheck,
  RotateCcw,
  CheckCircle2,
  XCircle,
  Share2,
  Sparkles,
  ChevronRight,
  Minus,
  Plus,
  HelpCircle,
} from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { formatPrice } from "@/lib/utils";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { useInventory } from "@/context/InventoryContext";
import BulkPricingTable from "@/components/products/BulkPricingTable";
import ProductCard from "@/components/products/ProductCard";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export default function ProductDetailPage({ params }: ProductPageProps) {
  const resolvedParams = use(params);
  const slug = resolvedParams.slug;
  const { getProductBySlug, products } = useInventory();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<"specs" | "why" | "faqs" | "reviews">("specs");

  const product = getProductBySlug(slug) || PRODUCTS.find((p) => p.slug === slug);
  const [selectedColor, setSelectedColor] = useState(
    product?.colors && product.colors.length > 0 ? product.colors[0].name : undefined
  );

  if (!product) {
    const liveList = products.length > 0 ? products : PRODUCTS;
    return (
      <div className="bg-[#FAF8F5] min-h-[75vh] flex flex-col items-center justify-center px-4 py-16 text-center">
        <div className="max-w-md mx-auto space-y-4">
          <span className="text-[11px] uppercase tracking-[0.25em] font-bold text-[#B38E5D]">
            Instant Catalog
          </span>
          <h1 className="font-serif text-3xl font-bold text-[#1C1C1C]">
            Product Not Found
          </h1>
          <p className="text-sm text-[#706E6B] leading-relaxed">
            This item is no longer in our active stock list or was updated with our new verified spreadsheet inventory.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/shop"
              className="w-full sm:w-auto px-6 py-3 bg-[#1C1C1C] text-white text-xs font-bold uppercase tracking-widest hover:bg-[#B38E5D] transition-colors"
            >
              Browse Active Catalog
            </Link>
            <Link
              href="/"
              className="w-full sm:w-auto px-6 py-3 bg-white border border-[#E8E3DA] text-[#1C1C1C] text-xs font-bold uppercase tracking-widest hover:border-black transition-colors"
            >
              Back to Home
            </Link>
          </div>
        </div>

        {/* Featured Products */}
        <div className="max-w-6xl mx-auto mt-16 text-left w-full">
          <h2 className="font-serif text-xl font-bold text-[#1C1C1C] mb-6">
            Explore Available Stationery & Paper
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {liveList.slice(0, 4).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  const isFavorited = isInWishlist(product.id);
  const isOutOfStock = (product.stock ?? 0) <= 0;
  const isLowStock = !isOutOfStock && (product.stock ?? 0) <= (product.lowStockThreshold ?? 10);

  // Calculate current dynamic price based on bulk tiers
  const activeTier = product.bulkPricing
    ? [...product.bulkPricing].reverse().find((t) => quantity >= t.minQty)
    : null;

  const currentUnitPrice = activeTier ? activeTier.pricePerUnit : product.price;
  const currentDiscount = activeTier ? activeTier.discountPercent : 0;
  const totalPrice = currentUnitPrice * quantity;
  const originalTotalPrice = product.price * quantity;
  const totalSavings = originalTotalPrice - totalPrice;

  const relatedProducts = (products.length > 0 ? products : PRODUCTS).filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 4);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: product.name,
        text: product.shortDescription,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert("Product link copied to clipboard!");
    }
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Breadcrumbs */}
      <div className="bg-[#FAF8F5] border-b border-[#E8E3DA] py-3.5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs text-gray-500 uppercase tracking-wider overflow-x-auto">
            <Link href="/" className="hover:text-black">
              Home
            </Link>
            <ChevronRight className="w-3 h-3 text-gray-400 flex-shrink-0" />
            <Link href="/shop" className="hover:text-black">
              Catalog
            </Link>
            <ChevronRight className="w-3 h-3 text-gray-400 flex-shrink-0" />
            <Link href={product.category ? `/shop/${product.category}` : "/shop"} className="hover:text-black truncate">
              {product.category ? product.category.replace(/-/g, " ") : "Catalog"}
            </Link>
            <ChevronRight className="w-3 h-3 text-gray-400 flex-shrink-0" />
            <span className="text-black font-semibold truncate">{product.name}</span>
          </div>
        </div>
      </div>

      {/* Main PDP Grid */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Column: Clean Studio Image */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative aspect-square bg-[#FAF8F5] rounded-2xl p-8 sm:p-12 overflow-hidden flex items-center justify-center">
              <img
                src={product.images[selectedImage] || product.images[0]}
                alt={product.name}
                className="w-full h-full object-contain"
              />

              {(product.isBestseller || product.isEcoFriendly) && (
                <span
                  className={`absolute top-4 left-4 text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-md text-white ${
                    product.isBestseller ? "bg-teal-700" : "bg-emerald-700"
                  }`}
                >
                  {product.isBestseller ? "Bestseller" : "Eco-Friendly"}
                </span>
              )}
            </div>

            {product.images?.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-1">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`relative w-16 h-16 bg-[#FAF8F5] p-1.5 rounded-lg border flex-shrink-0 overflow-hidden transition-colors ${
                      selectedImage === idx
                        ? "border-teal-700"
                        : "border-transparent opacity-60 hover:opacity-100"
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-contain" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Minimal Purchasing Panel */}
          <div className="lg:col-span-6 space-y-6 lg:pt-2">
            {/* Title, Stock & Rating */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#78716C] uppercase tracking-wider font-medium">
                  {product.specifications?.Brand || product.subCategory || "Stationery"}
                </span>
                {isOutOfStock ? (
                  <span className="text-red-700 font-medium flex items-center gap-1">
                    <XCircle className="w-3.5 h-3.5" /> Out of stock
                  </span>
                ) : isLowStock ? (
                  <span className="text-amber-700 font-medium flex items-center gap-1">
                    <HelpCircle className="w-3.5 h-3.5" /> Only {product.stock} left
                  </span>
                ) : (
                  <span className="text-emerald-700 font-medium flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> In stock
                  </span>
                )}
              </div>

              <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#141416] leading-tight">
                {product.name}
              </h1>

              {/* Price & Rating inline */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div className="flex items-baseline gap-2.5 tabular-nums">
                  <span className="text-2xl font-bold text-[#141416]">
                    {formatPrice(currentUnitPrice)}
                  </span>
                  {product.originalPrice && product.originalPrice > currentUnitPrice && (
                    <span className="text-sm text-[#A09D96] line-through">
                      {formatPrice(product.originalPrice)}
                    </span>
                  )}
                  {currentDiscount > 0 && (
                    <span className="text-xs font-semibold text-teal-700">
                      {currentDiscount}% off
                    </span>
                  )}
                </div>

                <a href="#reviews" className="inline-flex items-center gap-1 text-xs text-[#57534E] hover:text-[#141416]">
                  <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
                  <span className="font-semibold text-[#141416]">{product.rating}</span>
                  <span>({product.reviewCount})</span>
                </a>
              </div>
            </div>

            {/* Short Summary */}
            <p className="text-sm text-[#57534E] leading-relaxed border-t border-[#F0ECE4] pt-5">
              {product.shortDescription || product.description}
            </p>

            {/* Color Selector */}
            {product.colors && product.colors.length > 0 && (
              <div className="space-y-2.5">
                <div className="text-xs font-medium text-[#57534E]">
                  Color: <span className="text-[#141416] font-semibold">{selectedColor}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((c) => (
                    <button
                      key={c.name}
                      onClick={() => setSelectedColor(c.name)}
                      className={`px-3 py-1.5 rounded-md border text-xs font-medium flex items-center gap-2 transition-colors ${
                        selectedColor === c.name
                          ? "border-teal-700 bg-teal-50/50 text-[#141416]"
                          : "border-[#EAE6DF] bg-white text-[#57534E] hover:border-gray-400"
                      }`}
                    >
                      <span
                        className="w-3 h-3 rounded-full border border-black/15"
                        style={{ backgroundColor: c.hex }}
                      />
                      <span>{c.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Single-Row Quantity + Add to Bag + Wishlist */}
            <div className="space-y-2.5 pt-2">
              <div className="flex items-stretch gap-3">
                <div className="flex items-center border border-[#EAE6DF] rounded-md bg-white shrink-0">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-3 text-[#57534E] hover:text-[#141416] transition-colors"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <input
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-12 text-center font-semibold text-sm tabular-nums focus:outline-none"
                  />
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-3 text-[#57534E] hover:text-[#141416] transition-colors"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  disabled={isOutOfStock}
                  onClick={() => addToCart(product, quantity, selectedColor)}
                  className={`flex-1 py-3 px-5 rounded-md text-white text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors ${
                    isOutOfStock
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-teal-700 hover:bg-teal-800"
                  }`}
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>{isOutOfStock ? "Out of Stock" : "Add to Bag"}</span>
                </button>

                <button
                  onClick={() => toggleWishlist(product)}
                  aria-label="Save to Wishlist"
                  className={`px-3.5 rounded-md border flex items-center justify-center transition-colors shrink-0 ${
                    isFavorited
                      ? "border-rose-300 bg-rose-50 text-rose-600"
                      : "border-[#EAE6DF] bg-white text-[#57534E] hover:border-[#141416]"
                  }`}
                >
                  <Heart className={`w-4 h-4 ${isFavorited ? "fill-rose-600" : ""}`} />
                </button>
              </div>

              {quantity > 1 && (
                <div className="flex items-center justify-between text-xs text-[#57534E] tabular-nums px-0.5">
                  <span>
                    {quantity} × {formatPrice(currentUnitPrice)}
                  </span>
                  <span className="font-semibold text-[#141416]">
                    Total: {formatPrice(totalPrice)}
                    {totalSavings > 0 && (
                      <span className="text-emerald-700 ml-1.5">(Save {formatPrice(totalSavings)})</span>
                    )}
                  </span>
                </div>
              )}
            </div>

            {/* Quiet Meta / Share Line */}
            <div className="flex items-center justify-between text-xs text-[#78716C] border-t border-[#F0ECE4] pt-4">
              <span>Genuine stock · 7-day returns · SKU {product.sku}</span>
              <button onClick={handleShare} className="inline-flex items-center gap-1 hover:text-[#141416] shrink-0">
                <Share2 className="w-3.5 h-3.5" />
                <span>Share</span>
              </button>
            </div>

            {/* Bulk Volume Matrix */}
            <BulkPricingTable
              bulkPricing={product.bulkPricing}
              currentQuantity={quantity}
              onSelectTier={(q) => setQuantity(q)}
            />
          </div>
        </div>

        {/* Detailed Tabs: Specifications, Why Choose, FAQs, Reviews */}
        <div className="mt-20 border-t border-[#E8E3DA] pt-12">
          <div className="flex items-center gap-4 sm:gap-8 border-b border-[#E8E3DA] overflow-x-auto pb-3">
            <button
              onClick={() => setActiveTab("specs")}
              className={`text-xs font-bold uppercase tracking-luxury pb-2 transition-colors whitespace-nowrap ${
                activeTab === "specs"
                  ? "border-b-2 border-black text-black"
                  : "text-gray-400 hover:text-black"
              }`}
            >
              Specifications & Details
            </button>
            <button
              onClick={() => setActiveTab("why")}
              className={`text-xs font-bold uppercase tracking-luxury pb-2 transition-colors whitespace-nowrap ${
                activeTab === "why"
                  ? "border-b-2 border-black text-black"
                  : "text-gray-400 hover:text-black"
              }`}
            >
              Why Choose Instant&apos;s
            </button>
            <button
              onClick={() => setActiveTab("faqs")}
              className={`text-xs font-bold uppercase tracking-luxury pb-2 transition-colors whitespace-nowrap ${
                activeTab === "faqs"
                  ? "border-b-2 border-black text-black"
                  : "text-gray-400 hover:text-black"
              }`}
            >
              Product FAQs
            </button>
            <button
              onClick={() => setActiveTab("reviews")}
              className={`text-xs font-bold uppercase tracking-luxury pb-2 transition-colors whitespace-nowrap ${
                activeTab === "reviews"
                  ? "border-b-2 border-black text-black"
                  : "text-gray-400 hover:text-black"
              }`}
            >
              Reviews ({product.reviewCount})
            </button>
          </div>

          <div className="py-8">
            {/* Tab 1: Specs */}
            {activeTab === "specs" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900">
                    Product Highlights
                  </h3>
                  <ul className="space-y-2 text-xs text-gray-700">
                    {product.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-4">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900">
                    Technical Specifications
                  </h3>
                  <table className="w-full text-xs text-left border border-[#E8E3DA]">
                    <tbody className="divide-y divide-[#E8E3DA]">
                      {Object.entries(product.specifications).map(([key, val]) => (
                        <tr key={key} className="bg-white even:bg-[#FAF8F5]">
                          <td className="p-3 font-bold text-gray-700 w-1/3 border-r border-[#E8E3DA]">
                            {key}
                          </td>
                          <td className="p-3 text-gray-900">{val}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Tab 2: Why Choose */}
            {activeTab === "why" && (
              <div className="bg-[#FAF8F5] border border-[#E8E3DA] p-6 sm:p-8 space-y-4 max-w-3xl">
                <h3 className="font-serif text-lg font-bold text-gray-900 uppercase">
                  Instant Stationary Advantage
                </h3>
                <div className="space-y-3 text-xs text-gray-700 leading-relaxed">
                  <div className="p-3 bg-red-50 border-l-4 border-red-500 text-red-900">
                    <strong>Skip overpriced imports:</strong> Instant Stationary offers equivalent Swiss-tip and Japanese-ink quality at a fraction of retail brand prices.
                  </div>
                  <div className="p-3 bg-emerald-50 border-l-4 border-emerald-500 text-emerald-900">
                    <strong>Direct Manufacturer Pricing:</strong> By supplying directly from our Raipur warehouse, you get honest pricing with no distributor markups.
                  </div>
                  <div className="p-3 bg-sky-50 border-l-4 border-sky-500 text-sky-900">
                    <strong>Eco-Friendly &amp; Refillable:</strong> Designed for longevity. Buy once, refill easily, and cut plastic waste.
                  </div>
                </div>
              </div>
            )}

            {/* Tab 3: FAQs */}
            {activeTab === "faqs" && (
              <div className="space-y-4 max-w-3xl">
                <div className="p-4 bg-white border border-[#E8E3DA] space-y-1">
                  <h4 className="text-xs font-bold text-gray-900 flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-[#B38E5D]" />
                    Is this product refillable?
                  </h4>
                  <p className="text-xs text-gray-600 pl-6">
                    Yes! Spare refills and cartridges are readily available at ₹5 each.
                  </p>
                </div>
                <div className="p-4 bg-white border border-[#E8E3DA] space-y-1">
                  <h4 className="text-xs font-bold text-gray-900 flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-[#B38E5D]" />
                    Are bulk discounts applicable for mixed school/office orders?
                  </h4>
                  <p className="text-xs text-gray-600 pl-6">
                    Yes! You can mix pens, notebooks, and paper products to reach total order quantities and receive wholesale pricing.
                  </p>
                </div>
                <div className="p-4 bg-white border border-[#E8E3DA] space-y-1">
                  <h4 className="text-xs font-bold text-gray-900 flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-[#B38E5D]" />
                    What if I receive a defective item?
                  </h4>
                  <p className="text-xs text-gray-600 pl-6">
                    We offer a 100% no-questions-asked replacement within 24 hours in Raipur.
                  </p>
                </div>
              </div>
            )}

            {/* Tab 4: Reviews */}
            {activeTab === "reviews" && (
              <div id="reviews" className="space-y-6 max-w-3xl">
                <div className="p-6 bg-[#FAF8F5] border border-[#E8E3DA] flex flex-col sm:flex-row items-center justify-between gap-6">
                  <div className="text-center sm:text-left">
                    <div className="text-4xl font-bold font-serif text-gray-900">{product.rating}</div>
                    <div className="flex items-center justify-center sm:justify-start gap-1 text-amber-500 my-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400" />
                      ))}
                    </div>
                    <div className="text-xs text-gray-500">Based on {product.reviewCount} customer reviews</div>
                  </div>

                  <button
                    onClick={() => alert("Review submission form is active. Verified customers will receive a 10% coupon!")}
                    className="px-6 py-3 bg-[#1C1C1C] text-white text-xs font-bold uppercase tracking-luxury hover:bg-[#B38E5D] transition-colors"
                  >
                    Write a Review
                  </button>
                </div>

                {/* Sample Verified Reviews */}
                <div className="divide-y divide-[#E8E3DA] border-t border-[#E8E3DA] pt-4">
                  <div className="py-4 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-gray-900">Anmol M. — Verified Buyer</span>
                      <span className="text-[11px] text-gray-400">Raipur</span>
                    </div>
                    <div className="flex text-amber-500 text-xs">⭐⭐⭐⭐⭐</div>
                    <p className="text-xs text-gray-700 italic">
                      &ldquo;This is the only pen I buy now. Smooth writing, lasts forever and never leaks!&rdquo;
                    </p>
                  </div>
                  <div className="py-4 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-gray-900">School Principal, Raipur</span>
                      <span className="text-[11px] text-gray-400">Institutional Buyer</span>
                    </div>
                    <div className="flex text-amber-500 text-xs">⭐⭐⭐⭐⭐</div>
                    <p className="text-xs text-gray-700 italic">
                      &ldquo;Bought 500 units for our school. Best quality, amazing bulk price!&rdquo;
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-20 border-t border-[#E8E3DA] pt-12">
            <h3 className="font-serif text-2xl font-bold uppercase tracking-tight text-[#1C1C1C] mb-8">
              Related Products You Might Like
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
