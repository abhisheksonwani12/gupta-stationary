"use client";

import React, { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { Heart, ShoppingBag, Check, Eye, X, Minus, Plus, ArrowRight } from "lucide-react";
import { Product } from "@/types";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { formatPrice } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [justAdded, setJustAdded] = useState(false);
  const [quickViewOpen, setQuickViewOpen] = useState(false);
  const [quickQty, setQuickQty] = useState(1);
  const primaryImgRef = useRef<HTMLImageElement>(null);
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  // Catch images that already failed before React hydrated
  useEffect(() => {
    const img = primaryImgRef.current;
    if (img && img.complete && img.naturalWidth === 0 && !img.dataset.fallbackApplied) {
      img.dataset.fallbackApplied = "1";
      const filename = img.src.split("/").pop();
      if (filename) img.src = `/images/products/${filename}`;
    }
  }, [product.images]);

  useEffect(() => {
    if (!quickViewOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setQuickViewOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [quickViewOpen]);

  const isFavorited = isInWishlist(product.id);
  const secondImage = product.images[1] || product.images[0];
  const hasSecondImage = Boolean(product.images[1] && product.images[1] !== product.images[0]);
  const isOutOfStock = (product.stock ?? 0) <= 0;
  const discountPercent =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : 0;

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    if (isOutOfStock) return;
    addToCart(product, 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  // Fallback to local /images/products/ asset if remote storage is unreachable
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget;
    if (img.dataset.fallbackApplied) return;
    img.dataset.fallbackApplied = "1";
    const filename = img.src.split("/").pop();
    if (filename) img.src = `/images/products/${filename}`;
  };

  // Determine single clean badge if applicable
  const badge = isOutOfStock
    ? { label: "Out of Stock", style: "bg-gray-100 text-gray-600 border-gray-200" }
    : product.isBestseller
    ? { label: "Bestseller", style: "bg-[#B38E5D] text-white border-transparent" }
    : product.isEcoFriendly
    ? { label: "Eco-Friendly", style: "bg-emerald-600 text-white border-transparent" }
    : null;

  return (
    <div
      className={`group relative bg-white border border-[#EAE6DF] rounded-xl flex flex-col justify-between overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-[#B38E5D]/60 hover:shadow-luxury ${
        isOutOfStock ? "opacity-75" : ""
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Top Studio Image Container */}
      <div className="relative aspect-square bg-gradient-to-b from-white via-[#FDFCFB] to-[#F7F4EE] border-b border-[#F2EFE9] overflow-hidden">
        {/* Badges (Top Left) */}
        <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5 items-start">
          {badge && (
            <span
              className={`text-[10px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded-sm border shadow-xs ${badge.style}`}
            >
              {badge.label}
            </span>
          )}
          {!isOutOfStock && discountPercent > 0 && (
            <span className="text-[10px] font-bold tracking-wide uppercase px-2 py-0.5 rounded-lg bg-rose-500 text-white shadow-xs">
              {discountPercent}% OFF
            </span>
          )}
        </div>

        {/* Top-Right Action Buttons (Wishlist + Quick View) */}
        <div className="absolute top-3 right-3 z-10 flex flex-col gap-1.5">
          <button
            onClick={(e) => {
              e.preventDefault();
              toggleWishlist(product);
            }}
            aria-label={isFavorited ? "Remove from Wishlist" : "Add to Wishlist"}
            className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 border ${
              isFavorited
                ? "bg-white border-red-200 text-red-600 shadow-sm opacity-100"
                : "bg-white/95 border-[#EAE6DF] text-gray-500 hover:text-black opacity-0 group-hover:opacity-100 shadow-xs"
            }`}
          >
            <Heart className={`w-3.5 h-3.5 ${isFavorited ? "fill-red-600" : ""}`} />
          </button>
          <button
            onClick={(e) => {
              e.preventDefault();
              setQuickQty(1);
              setQuickViewOpen(true);
            }}
            aria-label={`Quick view ${product.name}`}
            className="w-8 h-8 rounded-full hidden sm:flex items-center justify-center transition-all duration-200 border bg-white/95 border-[#EAE6DF] text-gray-500 hover:text-[#B38E5D] hover:border-[#B38E5D] opacity-0 group-hover:opacity-100 shadow-xs"
          >
            <Eye className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Product Image Link with Smooth Studio Framing & Crossfade */}
        <Link href={`/product/${product.slug}`} className="relative block w-full h-full p-5 sm:p-6 flex items-center justify-center">
          <img
            ref={primaryImgRef}
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            onError={handleImageError}
            className={`w-full h-full object-contain transition-opacity duration-300 ${
              hasSecondImage && isHovered ? "opacity-0" : "opacity-100"
            } ${isOutOfStock ? "grayscale contrast-75" : ""}`}
          />
          {hasSecondImage && (
            <img
              src={secondImage}
              alt={`${product.name} alternate view`}
              loading="lazy"
              onError={handleImageError}
              className={`absolute inset-0 w-full h-full p-5 sm:p-6 object-contain transition-opacity duration-300 ${
                isHovered ? "opacity-100" : "opacity-0 pointer-events-none"
              } ${isOutOfStock ? "grayscale contrast-75" : ""}`}
            />
          )}
        </Link>

        {/* Quick Add Overlay on Desktop */}
        {!isOutOfStock ? (
          <div className="absolute inset-x-3 bottom-3 z-10 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-200 hidden sm:block">
            <button
              onClick={handleQuickAdd}
              disabled={justAdded}
              className={`w-full py-2.5 px-4 text-xs font-semibold tracking-wider uppercase transition-all duration-200 flex items-center justify-center gap-2 rounded-lg shadow-md ${
                justAdded
                  ? "bg-emerald-600 text-white"
                  : "bg-[#B38E5D] text-white hover:bg-[#967448]"
              }`}
            >
              {justAdded ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Added</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Quick Add</span>
                </>
              )}
            </button>
          </div>
        ) : null}
      </div>

      {/* Product Content Details */}
      <div className="p-4 flex flex-col flex-1 justify-between">
        <div>
          {/* Brand or Category Label */}
          <div className="text-[10px] font-medium text-[#8A8780] uppercase tracking-[0.12em] mb-1">
            {product.specifications?.Brand || product.subCategory || (typeof product.category === "string" ? product.category.replace(/-/g, " ") : "") || "Stationery"}
          </div>

          {/* Product Title */}
          <Link
            href={`/product/${product.slug}`}
            className="block text-[13px] sm:text-sm font-medium text-[#18181B] group-hover:text-[#967448] transition-colors line-clamp-2 min-h-[2.5rem] leading-snug"
          >
            {product.name}
          </Link>

          {/* Subtle Color Swatches */}
          {product.colors && product.colors.length > 1 && (
            <div className="flex items-center gap-1.5 mt-2" aria-label={`Available in ${product.colors.length} colors`}>
              {product.colors.map((c) => (
                <span
                  key={c.name}
                  title={c.name}
                  className="w-3.5 h-3.5 rounded-full border border-black/15 shadow-xs shrink-0"
                  style={{ backgroundColor: c.hex }}
                />
              ))}
              <span className="text-[10px] text-[#78716C] ml-0.5">{product.colors.length} colors</span>
            </div>
          )}
        </div>

        {/* Pricing Area */}
        <div className="pt-2.5 mt-2.5 border-t border-[#F0ECE4] flex items-center justify-between">
          <div>
            <div className="flex items-baseline gap-2 tabular-nums">
              <span className="text-sm sm:text-base font-semibold text-[#18181B]">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="text-xs text-gray-400 line-through font-normal">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>
            {product.bulkPricing && product.bulkPricing.length > 1 && (
              <span className="text-[10px] text-[#7A6B53] font-medium block mt-0.5">
                Bulk from {formatPrice(product.bulkPricing[product.bulkPricing.length - 1].pricePerUnit)}
              </span>
            )}
          </div>

          {/* Mobile Quick Add Button */}
          {!isOutOfStock ? (
            <button
              onClick={handleQuickAdd}
              aria-label="Add to cart"
              className={`sm:hidden p-2 rounded border transition-colors ${
                justAdded
                  ? "bg-emerald-700 text-white border-emerald-700"
                  : "bg-[#F7F5F0] border-[#EAE6DF] text-[#18181B] active:bg-[#18181B] active:text-white"
              }`}
            >
              {justAdded ? <Check className="w-4 h-4" /> : <ShoppingBag className="w-4 h-4" />}
            </button>
          ) : (
            <span className="sm:hidden text-[10px] font-medium text-gray-400 uppercase">
              Sold out
            </span>
          )}
        </div>
      </div>

      {/* Interactive Quick View Modal (portaled to document.body to escape card transform/overflow) */}
      {quickViewOpen &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Quick view: ${product.name}`}
            onClick={() => setQuickViewOpen(false)}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-up"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="bg-white border border-[#EAE6DF] rounded-xl max-w-2xl w-full overflow-hidden shadow-luxury grid grid-cols-1 sm:grid-cols-2 relative"
            >
              <button
                type="button"
                onClick={() => setQuickViewOpen(false)}
                aria-label="Close quick view"
                className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-white border border-[#EAE6DF] flex items-center justify-center text-gray-500 hover:text-black transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="bg-gradient-to-b from-white to-[#FAF8F5] p-6 flex items-center justify-center border-b sm:border-b-0 sm:border-r border-[#EAE6DF]">
                <img
                  src={product.images[0]}
                  alt={product.name}
                  onError={handleImageError}
                  className="w-full max-h-64 object-contain drop-shadow-[0_8px_16px_rgba(0,0,0,0.08)]"
                />
              </div>

              <div className="p-6 flex flex-col justify-between gap-4">
                <div className="space-y-2.5">
                  <span className="text-[10px] uppercase tracking-[0.16em] font-semibold text-[#B38E5D]">
                    {product.specifications?.Brand || product.subCategory || "Stationery"}
                  </span>
                  <h3 className="font-serif text-xl font-bold text-[#141416] leading-snug">
                    {product.name}
                  </h3>
                  <div className="flex items-baseline gap-2.5 tabular-nums pt-1">
                    <span className="text-xl font-bold text-[#18181B]">
                      {formatPrice(product.price)}
                    </span>
                    {product.originalPrice && product.originalPrice > product.price && (
                      <span className="text-sm text-gray-400 line-through">
                        {formatPrice(product.originalPrice)}
                      </span>
                    )}
                    {discountPercent > 0 && (
                      <span className="text-[11px] font-semibold text-[#967448] bg-[#B38E5D]/15 px-2 py-0.5 rounded-sm">
                        Save {discountPercent}%
                      </span>
                    )}
                  </div>
                  {product.description && (
                    <p className="text-xs text-[#57534E] leading-relaxed line-clamp-3">
                      {product.description}
                    </p>
                  )}
                  {product.bulkPricing && product.bulkPricing.length > 0 && (
                    <div className="bg-[#FAF8F5] border border-[#EAE6DF] rounded-lg p-2.5 text-[11px] text-[#57534E]">
                      <span className="font-semibold text-[#18181B]">Bulk Tiers: </span>
                      {product.bulkPricing.slice(0, 2).map((tier, idx) => (
                        <span key={idx}>
                          {idx > 0 ? " • " : ""}
                          {tier.minQty}+ units at {formatPrice(tier.pricePerUnit)}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="space-y-3 pt-2 border-t border-[#F0ECE4]">
                  {!isOutOfStock && (
                    <div className="flex items-center gap-3">
                      <div className="flex items-center border border-[#EAE6DF] rounded-md">
                        <button
                          type="button"
                          onClick={() => setQuickQty((q) => Math.max(1, q - 1))}
                          aria-label="Decrease quantity"
                          className="p-2 text-gray-600 hover:text-black"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-3 text-xs font-semibold tabular-nums">{quickQty}</span>
                        <button
                          type="button"
                          onClick={() => setQuickQty((q) => q + 1)}
                          aria-label="Increase quantity"
                          className="p-2 text-gray-600 hover:text-black"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          addToCart(product, quickQty);
                          setJustAdded(true);
                          setQuickViewOpen(false);
                          setTimeout(() => setJustAdded(false), 1200);
                        }}
                        className="flex-1 py-2.5 px-4 bg-[#B38E5D] hover:bg-[#967448] text-white text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors flex items-center justify-center gap-2"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Add to Cart</span>
                      </button>
                    </div>
                  )}
                  <Link
                    href={`/product/${product.slug}`}
                    onClick={() => setQuickViewOpen(false)}
                    className="w-full py-2 text-xs font-semibold text-[#B38E5D] hover:text-[#18181B] transition-colors flex items-center justify-center gap-1.5"
                  >
                    <span>View Full Specifications</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
