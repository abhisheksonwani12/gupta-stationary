"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play, Sparkles, CheckCircle2, ShieldCheck, Leaf, PenTool } from "lucide-react";

const HERO_SLIDES = [
  {
    id: 1,
    tagline: "Est. 1990 • 33+ Years of Excellence in Raipur",
    title: "The Art of Fine Writing",
    subtitle:
      "Handcrafted executive pens, gold-nib fountain pens, and smooth writing instruments. Engineered for effortless flow and lasting prestige.",
    ctaPrimary: { text: "Shop Pens & Pencils", link: "/shop/pens-pencils" },
    ctaSecondary: { text: "Wholesale (Up to 60% Off)", link: "/bulk-orders" },
    image: "/images/hero/hero-single-pen.jpg",
    itemLabel: "Featured: Mastercraft Fountain Pen",
    icon: PenTool,
    bgClass: "from-[#EEF2FF] via-[#FAF8F5] to-[#FEF3C7]/45",
    pillClass: "bg-indigo-50/95 border-indigo-200 text-indigo-700",
    dotClass: "bg-indigo-600",
    ctaClass: "bg-indigo-600 hover:bg-indigo-700",
    progressClass: "bg-indigo-600",
    glowClass: "bg-indigo-400/20",
  },
  {
    id: 2,
    tagline: "100 GSM Acid-Free • Handcrafted Binding",
    title: "Premium Cloth & Leather Journals",
    subtitle:
      "Hardcover linen journals, spiral notebooks, and ruled diaries crafted with bleed-resistant luxury cream pages for students and professionals.",
    ctaPrimary: { text: "Explore Notebooks", link: "/shop/notebooks-notepads" },
    ctaSecondary: { text: "Institutional Orders", link: "/bulk-orders" },
    image: "/images/hero/hero-single-notebook.jpg",
    itemLabel: "Featured: Aurora Sage Linen Journal",
    icon: Sparkles,
    bgClass: "from-[#FFF7ED] via-[#FAF8F5] to-[#FCE7F3]/45",
    pillClass: "bg-amber-50/95 border-amber-200 text-amber-800",
    dotClass: "bg-amber-600",
    ctaClass: "bg-amber-600 hover:bg-amber-700",
    progressClass: "bg-amber-600",
    glowClass: "bg-amber-400/20",
  },
  {
    id: 3,
    tagline: "Zero Waste • Plantable Organic Seeds",
    title: "Eco-Friendly Plantable Stationery",
    subtitle:
      "100% biodegradable wooden seed pencils embedded with organic seeds. Write, plant, and watch them bloom into basil and wildflowers.",
    ctaPrimary: { text: "Explore Green Range", link: "/shop/eco-friendly-range" },
    ctaSecondary: { text: "Our Sustainability Story", link: "/about" },
    image: "/images/hero/hero-single-seedpencil.jpg",
    itemLabel: "Featured: Plantable Seed Pencil",
    icon: Leaf,
    bgClass: "from-[#ECFDF5] via-[#FAF8F5] to-[#FEF9C3]/45",
    pillClass: "bg-emerald-50/95 border-emerald-200 text-emerald-700",
    dotClass: "bg-emerald-600",
    ctaClass: "bg-emerald-600 hover:bg-emerald-700",
    progressClass: "bg-emerald-600",
    glowClass: "bg-emerald-400/20",
  },
];

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  // Auto-play interval that resets on manual interaction, hover, or pause
  useEffect(() => {
    if (isPaused || isHovered) return;
    const timer = setInterval(() => {
      nextSlide();
    }, 6000);
    return () => clearInterval(timer);
  }, [currentSlide, isPaused, isHovered, nextSlide]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prevSlide();
      if (e.key === "ArrowRight") nextSlide();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nextSlide, prevSlide]);

  const slide = HERO_SLIDES[currentSlide];
  const IconComponent = slide.icon;

  return (
    <section
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative w-full min-h-[calc(100vh-80px)] lg:min-h-[calc(100vh-90px)] flex items-center overflow-hidden border-b border-[#EAE6DF] select-none bg-gradient-to-br transition-colors duration-700 ${slide.bgClass}`}
    >
      {/* Ambient Color Glow */}
      <div className={`absolute -top-24 -left-24 w-96 h-96 rounded-full blur-3xl pointer-events-none transition-colors duration-700 ${slide.glowClass}`} />
      {/* Photo Showcase - Shifted towards the right side */}
      <div className="absolute inset-y-0 right-0 w-full md:w-[60%] lg:w-[55%] z-0 overflow-hidden">
        {HERO_SLIDES.map((s, idx) => (
          <div
            key={s.id}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              idx === currentSlide ? "opacity-100 scale-100" : "opacity-0 pointer-events-none scale-105"
            }`}
          >
            <Image
              src={s.image}
              alt={s.title}
              fill
              priority={idx === 0}
              unoptimized
              sizes="(max-width: 768px) 100vw, 55vw"
              className="object-cover object-right md:object-[90%_center]"
            />
          </div>
        ))}

        {/* Soft edge blend from solid left background into right photo */}
        <div className="hidden md:block absolute inset-y-0 left-0 w-48 lg:w-72 bg-gradient-to-r from-[#FAF8F5] via-[#FAF8F5]/85 to-transparent z-[1]" />
        {/* Mobile ambient veil for text readability */}
        <div className="absolute inset-0 bg-[#FAF8F5]/85 backdrop-blur-[1px] md:hidden z-[1]" />
      </div>

      {/* Content Container (Overlaying on top of the left canvas) */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-32 w-full">
        <div key={slide.id} className="max-w-xl lg:max-w-2xl space-y-6 animate-fade-up">
          {/* Tagline / Minimal Pill Badge */}
          <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 backdrop-blur-md border text-[11px] uppercase tracking-[0.16em] font-semibold rounded-full shadow-xs ${slide.pillClass}`}>
            <span className={`w-1.5 h-1.5 rounded-full ${slide.dotClass}`} />
            <span>{slide.tagline}</span>
          </div>

          {/* Headline */}
          <h1 className="font-serif text-3xl sm:text-5xl lg:text-[54px] font-bold tracking-tight text-[#141416] leading-[1.08]">
            {slide.title}
          </h1>

          {/* Subheadline */}
          <p className="text-sm sm:text-base text-[#57534E] leading-relaxed max-w-lg font-normal">
            {slide.subtitle}
          </p>

          {/* Action CTAs */}
          <div className="pt-2 flex flex-wrap gap-3.5 items-center">
            <Link
              href={slide.ctaPrimary.link}
              className={`group px-7 py-3.5 text-white text-xs font-semibold tracking-wider uppercase transition-all duration-200 shadow-md hover:shadow-luxury flex items-center gap-2 rounded-md ${slide.ctaClass}`}
            >
              <span>{slide.ctaPrimary.text}</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </Link>
            <Link
              href={slide.ctaSecondary.link}
              className="px-6 py-3.5 bg-white/80 backdrop-blur-sm border border-[#EAE6DF] text-[#18181B] hover:border-[#967448]/60 hover:text-[#967448] text-xs font-semibold tracking-wider uppercase transition-all duration-200 rounded-md shadow-xs"
            >
              {slide.ctaSecondary.text} →
            </Link>
          </div>

          {/* Trust Highlights Strip */}
          <div className="pt-6 flex flex-wrap items-center gap-6 text-xs text-[#78716C] border-t border-[#EAE6DF]/80">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#967448]" />
              <span>Complimentary Raipur Delivery &gt; ₹500</span>
            </span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#967448]" />
              <span>100% Verified Genuine Products</span>
            </span>
          </div>
        </div>
      </div>

      {/* Floating Featured Item Pill (Desktop) */}
      <div
        key={`badge-${slide.id}`}
        className="hidden lg:flex items-center gap-2.5 absolute bottom-8 left-16 z-20 bg-white/95 backdrop-blur-md px-3.5 py-2 rounded-full border border-[#EAE6DF] shadow-soft animate-fade-up"
      >
        <IconComponent className="w-3.5 h-3.5 text-[#967448]" />
        <span className="text-[11px] font-medium text-[#18181B]">{slide.itemLabel}</span>
      </div>

      {/* Floating Bottom Slider Controls */}
      <div className="absolute bottom-8 right-6 lg:right-24 z-20 flex items-center gap-2.5 bg-white/95 backdrop-blur-md px-3.5 py-2 rounded-full border border-[#EAE6DF] shadow-soft">
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous slide"
          className="p-1 text-[#57534E] hover:text-[#18181B] transition-colors rounded-full"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
        </button>
        <span className="text-[11px] font-mono text-[#8A8780] font-medium tabular-nums">
          0{currentSlide + 1} / 0{HERO_SLIDES.length}
        </span>
        <div className="flex items-center gap-1.5 px-1">
          {HERO_SLIDES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setCurrentSlide(idx)}
              aria-label={`Slide ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                idx === currentSlide ? "w-5 bg-[#18181B]" : "w-1.5 bg-[#D4D2CD] hover:bg-[#9A9890]"
              }`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next slide"
          className="p-1 text-[#57534E] hover:text-[#18181B] transition-colors rounded-full"
        >
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
        <span className="w-px h-3.5 bg-[#EAE6DF]" aria-hidden="true" />
        <button
          type="button"
          onClick={() => setIsPaused((p) => !p)}
          aria-label={isPaused ? "Play slideshow" : "Pause slideshow"}
          className="p-1 text-[#57534E] hover:text-[#18181B] transition-colors rounded-full"
        >
          {isPaused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
        </button>
      </div>

      {/* Subtle 6s Slide Progress Indicator */}
      {!isPaused && !isHovered && (
        <div
          key={`progress-${currentSlide}`}
          className={`absolute bottom-0 inset-x-0 h-[3px] z-20 animate-hero-progress pointer-events-none ${slide.progressClass}`}
        />
      )}
    </section>
  );
}
