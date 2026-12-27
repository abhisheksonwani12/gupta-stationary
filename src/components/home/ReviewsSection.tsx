"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { Star, CheckCircle, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { TESTIMONIALS, REVIEW_METRICS } from "@/data/testimonials";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function ReviewsSection() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const nextTestimonial = useCallback(() => {
    setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS.length);
  }, []);

  const prevTestimonial = useCallback(() => {
    setActiveTestimonial((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  }, []);

  useEffect(() => {
    if (isPaused || isHovered) return;
    const timer = setInterval(nextTestimonial, 7000);
    return () => clearInterval(timer);
  }, [activeTestimonial, isPaused, isHovered, nextTestimonial]);

  const current = TESTIMONIALS[activeTestimonial];

  return (
    <section className="py-16 sm:py-24 bg-white border-t border-[#EAE6DF]">
      <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="flex items-center justify-center gap-1.5 text-amber-500 mb-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-amber-400" />
            ))}
            <span className="text-xs font-bold text-gray-900 ml-1">{REVIEW_METRICS.overallRating} / 5</span>
            <span className="text-xs text-gray-500">({TESTIMONIALS.length} Customer Reviews)</span>
          </div>

          <h2 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-[#141416]">
            Customer Stories
          </h2>
        </div>

        {/* Featured Testimonial Card */}
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="bg-white/70 backdrop-blur-xl border border-[#EAE6DF]/80 rounded-2xl p-7 sm:p-10 relative max-w-3xl mx-auto shadow-soft"
        >

          <div key={activeTestimonial} className="space-y-4 animate-fade-up">
            <div className="flex items-center gap-1 text-amber-500">
              {[...Array(current.rating)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400" />
              ))}
            </div>

            <h3 className="font-serif text-lg sm:text-2xl font-bold text-[#141416]">
              &ldquo;{current.title}&rdquo;
            </h3>

            <p className="text-sm sm:text-base text-gray-700 leading-relaxed italic">
              &ldquo;{current.comment}&rdquo;
            </p>

            <div className="pt-4 border-t border-[#EAE6DF] flex items-center justify-between">
              <div>
                <div className="text-sm font-bold text-gray-900 flex items-center gap-1.5">
                  <span>{current.author}</span>
                  {current.verified && (
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                  )}
                </div>
                <div className="text-xs text-gray-500">
                  {current.role} {current.company ? `• ${current.company}` : ""}
                </div>
              </div>

              {/* Slider Controls */}
              <div className="flex items-center gap-2">
                <div className="hidden sm:flex items-center gap-1.5 mr-2">
                  {TESTIMONIALS.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveTestimonial(idx)}
                      aria-label={`View testimonial ${idx + 1}`}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        idx === activeTestimonial ? "w-5 bg-[#B38E5D]" : "w-1.5 bg-[#D4D2CD] hover:bg-[#9A9890]"
                      }`}
                    />
                  ))}
                </div>
                <button
                  onClick={prevTestimonial}
                  className="p-2 rounded-lg border border-[#EAE6DF] bg-white hover:bg-[#B38E5D] hover:text-white hover:border-[#18181B] transition-colors"
                  aria-label="Previous Testimonial"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-xs font-mono text-gray-500 tabular-nums px-1">
                  {activeTestimonial + 1} / {TESTIMONIALS.length}
                </span>
                <button
                  onClick={nextTestimonial}
                  className="p-2 rounded-lg border border-[#EAE6DF] bg-white hover:bg-[#B38E5D] hover:text-white hover:border-[#18181B] transition-colors"
                  aria-label="Next Testimonial"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsPaused((p) => !p)}
                  aria-label={isPaused ? "Resume testimonials" : "Pause testimonials"}
                  className="p-2 rounded-lg border border-[#EAE6DF] bg-white hover:bg-[#B38E5D] hover:text-white hover:border-[#18181B] transition-colors"
                >
                  {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Link to all reviews */}
        <div className="text-center mt-8">
          <Link
            href="/testimonials"
            className="text-xs font-bold uppercase tracking-luxury text-[#B38E5D] hover:text-[#967448] transition-colors border-b border-[#B38E5D]/40 pb-1"
          >
            Read All {TESTIMONIALS.length} Reviews →
          </Link>
        </div>
      </ScrollReveal>
    </section>
  );
}
