"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Heart, ShoppingBag, Check } from "lucide-react";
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
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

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

  // Determine single clean badge if applicable
  const badge = isOutOfStock
    ? { label: "Out of Stock", style: "bg-gray-100 text-gray-600 border-gray-200" }
    : product.isBestseller
    ? { label: "Bestseller", style: "bg-[#18181B] text-white border-transparent" }
    : product.isEcoFriendly
    ? { label: "Eco-Friendly", style: "bg-emerald-50 text-emerald-800 border-emerald-200" }
    : null;

  return (
    <div
      className={`group relative bg-white border border-[#EAE6DF] rounded-lg flex flex-col justify-between overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-[#B38E5D]/60 hover:shadow-luxury ${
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
            <span className="text-[10px] font-bold tracking-wide uppercase px-2 py-0.5 rounded-sm bg-[#B38E5D]/12 text-[#895037] border border-[#B38E5D]/25">
              {discountPercent}% OFF
            </span>
          )}
        </div>

        {/* Wishlist Button - Subtle & Elegant */}
        <button
          onClick={(e) => {
            e.preventDefault();
            toggleWishlist(product);
          }}
          aria-label={isFavorited ? "Remove from Wishlist" : "Add to Wishlist"}
          className={`absolute top-3 right-3 z-10 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 border ${
            isFavorited
              ? "bg-white border-red-200 text-red-600 shadow-sm opacity-100"
              : "bg-white/95 border-[#EAE6DF] text-gray-500 hover:text-black opacity-0 group-hover:opacity-100 shadow-xs"
          }`}
        >
          <Heart className={`w-3.5 h-3.5 ${isFavorited ? "fill-red-600" : ""}`} />
        </button>

        {/* Product Image Link with Smooth Studio Framing & Crossfade */}
        <Link href={`/product/${product.slug}`} className="relative block w-full h-full p-5 sm:p-6 flex items-center justify-center">
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            className={`w-full h-full object-contain drop-shadow-[0_6px_12px_rgba(0,0,0,0.06)] transition-all duration-500 ease-out ${
              hasSecondImage && isHovered ? "opacity-0 scale-95" : "opacity-100 group-hover:scale-105"
            } ${isOutOfStock ? "grayscale contrast-75" : ""}`}
          />
          {hasSecondImage && (
            <img
              src={secondImage}
              alt={`${product.name} alternate view`}
              loading="lazy"
              className={`absolute inset-0 w-full h-full p-5 sm:p-6 object-contain drop-shadow-[0_6px_12px_rgba(0,0,0,0.06)] transition-all duration-500 ease-out ${
                isHovered ? "opacity-100 scale-105" : "opacity-0 scale-100 pointer-events-none"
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
              className={`w-full py-2.5 px-4 text-xs font-semibold tracking-wider uppercase transition-all duration-200 flex items-center justify-center gap-2 rounded-sm shadow-md ${
                justAdded
                  ? "bg-emerald-700 text-white"
                  : "bg-[#18181B] text-white hover:bg-[#967448]"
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
        </div>

        {/* Pricing Area */}
        <div className="pt-2.5 mt-2.5 border-t border-[#F0ECE4] flex items-center justify-between">
          <div>
            <div className="flex items-baseline gap-2">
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
    </div>
  );
}
