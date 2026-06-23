import React from "react";
import { Star, Quote, Award } from "lucide-react";
import { REVIEWS } from "../data";

export default function Reviews() {
  return (
    <section
      id="reviews"
      className="relative min-h-[90vh] w-full bg-[#120e0a] flex flex-col justify-center py-20 px-6 sm:px-12 md:px-20 overflow-hidden border-b border-[#d4af37]/15"
    >
      {/* Background soft glow */}
      <div className="absolute left-1/4 bottom-1/4 w-[45vw] h-[45vw] radial-glow z-0 pointer-events-none" />

      <div className="max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center z-10">
        
        {/* Rating score sidebar statistics (Left Side) - Col: 4 */}
        <div className="lg:col-span-4 space-y-6 text-left border-l border-[#d4af37]/25 pl-6 lg:pl-8">
          <div className="space-y-1">
            <span className="text-[10px] sm:text-[11px] font-mono tracking-[0.3em] text-[#d4af37] uppercase block">
              — SCENE VII: ACCLAIM
            </span>
            <h2 className="font-cinzel text-3xl sm:text-5xl font-light text-[#eaddca] tracking-wide">
              The Acclaim
            </h2>
          </div>

          <div className="space-y-3">
            {/* Massive gold number */}
            <div className="flex items-baseline gap-2">
              <span className="font-serif text-6xl sm:text-7xl font-bold text-gold-gradient">
                4.7
              </span>
              <span className="text-sm font-mono text-[#d4af37]/70 uppercase tracking-widest text-[9px]">
                ★ OVERALL OUT OF 5.0
              </span>
            </div>

            {/* Stars row */}
            <div className="flex gap-1 text-[#d4af37]">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${
                    i < 4 ? "fill-[#d4af37] text-[#d4af37]" : "fill-[#d4af37]/30 text-[#d4af37]/40"
                  }`}
                />
              ))}
            </div>

            {/* Total reviews count labeled like box office tickets */}
            <div className="pt-2 font-mono text-[9px] text-[#d4af37]/80 tracking-widest uppercase flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-none bg-[#d4af37]" />
              <span>Verified 34 Editorial Reviews</span>
            </div>
          </div>

          <p className="font-sans text-xs sm:text-sm text-[#eaddca]/70 font-light leading-relaxed">
            Independent testimonials and local chronicles validating our persistent dedication to culinary luxury and authentic hospitality in Bathinda.
          </p>
        </div>

        {/* Editorial Guest Quotes Carousel/Grid (Right Side) - Col: 8 */}
        <div className="lg:col-span-8 space-y-8">
          <span className="font-mono text-[9px] text-[#d4af37]/60 tracking-widest uppercase block">
            SELECTED CHRONICLES
          </span>

          <div className="space-y-8">
            {REVIEWS.map((review) => (
              <div
                key={review.id}
                className="relative pb-6 border-b border-[#d4af37]/15 last:border-0 group"
              >
                <Quote className="absolute -left-3 top-[-10px] w-12 h-12 text-[#d4af37]/5 pointer-events-none group-hover:text-[#d4af37]/10 transition-colors" />
                
                <div className="space-y-4 pl-6 relative z-10">
                  {/* Review Text as heavy luxury serif block */}
                  <blockquote className="editorial-quote text-lg sm:text-2xl font-light text-[#eaddca]/90 italic leading-relaxed group-hover:text-[#eaddca] transition-colors duration-300">
                    "{review.text}"
                  </blockquote>

                  {/* Reviewer signature meta */}
                  <div className="flex items-center justify-between font-mono text-[10px] tracking-wider uppercase">
                    <div className="flex items-center gap-2">
                      <span className="text-[#d4af37] font-serif text-xs capitalize italic tracking-wide">
                        {review.author}
                      </span>
                      <span className="text-gray-600">|</span>
                      <span className="text-gray-500">{review.role}</span>
                    </div>
                    {review.date && (
                      <span className="text-gray-600 hidden sm:inline">
                        {review.date}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
