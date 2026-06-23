import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Maximize2, X, Aperture } from "lucide-react";
import { GALLERY } from "../data";

export default function Gallery() {
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);

  return (
    <section
      id="gallery"
      className="relative min-h-screen w-full bg-[#0a0806] py-24 px-6 sm:px-12 md:px-20 overflow-hidden border-b border-[#d4af37]/15"
    >
      {/* Absolute faint backing glow */}
      <div className="absolute right-10 bottom-10 w-[35vw] h-[35vw] radial-glow z-0 pointer-events-none" />

      <div className="max-w-7xl w-full mx-auto space-y-12">
        
        {/* Gallery title header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#d4af37]/15 pb-6">
          <div className="space-y-2">
            <span className="text-[10px] sm:text-[11px] font-mono tracking-[0.3em] text-[#d4af37] uppercase block">
              — SCENE VIII: CHRONICLES IN LIGHT
            </span>
            <h2 className="font-cinzel text-3xl sm:text-5xl font-light text-[#eaddca] tracking-wide">
              The Gallery
            </h2>
          </div>
          <p className="max-w-md font-mono text-[10px] text-[#d4af37]/60 uppercase tracking-widest leading-relaxed">
            Large cinematic photography. Glistening steam, warm glows, and authentic Punjabi atmospheres. No cards, no clutter.
          </p>
        </div>

        {/* Vintage Asymmetrical Editorial Visual Wall */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 auto-rows-[250px] md:auto-rows-[300px]">
          
          {/* Item 1: Large Featured Landscape (Span: 8col, 2row) */}
          <div className="md:col-span-8 md:row-span-2 relative group overflow-hidden border border-[#d4af37]/20 p-1 rounded-none cursor-pointer" onClick={() => setLightboxImg(GALLERY[0].image)}>
            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors duration-500 z-10" />
            <div className="absolute bottom-6 left-6 z-20 pointer-events-none transition-transform duration-500 group-hover:translate-x-2">
              <span className="font-mono text-[9px] text-[#d4af37] tracking-widest uppercase block bg-[#0a0806]/90 px-3 py-0.5 border border-[#d4af37]/25 w-fit mb-1">{GALLERY[0].category}</span>
              <h3 className="font-serif text-2xl text-[#eaddca] font-light drop-shadow-md">{GALLERY[0].title}</h3>
            </div>
            <img
              src={GALLERY[0].image}
              alt={GALLERY[0].title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-102"
              referrerPolicy="no-referrer"
            />
            <div className="absolute top-4 right-4 z-20 w-8 h-8 rounded-none bg-[#0a0806]/80 border border-[#d4af37]/25 flex items-center justify-center text-[#d4af37] opacity-0 group-hover:opacity-100 transition-opacity">
              <Maximize2 className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Item 2: Vertical Portrait (Span: 4col, 2row) */}
          <div className="md:col-span-4 md:row-span-2 relative group overflow-hidden border border-[#d4af37]/20 p-1 rounded-none cursor-pointer" onClick={() => setLightboxImg(GALLERY[1].image)}>
            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors duration-500 z-10" />
            <div className="absolute bottom-6 left-6 z-20 pointer-events-none transition-transform duration-500 group-hover:translate-x-2">
              <span className="font-mono text-[9px] text-[#d4af37] tracking-widest uppercase block bg-[#0a0806]/90 px-3 py-0.5 border border-[#d4af37]/25 w-fit mb-1">{GALLERY[1].category}</span>
              <h3 className="font-serif text-xl text-[#eaddca] font-light drop-shadow-md">{GALLERY[1].title}</h3>
            </div>
            <img
              src={GALLERY[1].image}
              alt={GALLERY[1].title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-102"
              referrerPolicy="no-referrer"
            />
            <div className="absolute top-4 right-4 z-20 w-8 h-8 rounded-none bg-[#0a0806]/80 border border-[#d4af37]/25 flex items-center justify-center text-[#d4af37] opacity-0 group-hover:opacity-100 transition-opacity">
              <Maximize2 className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Item 3: Square Detail (Span: 4col, 1row) */}
          <div className="md:col-span-4 md:row-span-1 relative group overflow-hidden border border-[#d4af37]/20 p-1 rounded-none cursor-pointer" onClick={() => setLightboxImg(GALLERY[2].image)}>
            <div className="absolute inset-0 bg-black/35 group-hover:bg-black/15 transition-colors duration-500 z-10" />
            <div className="absolute bottom-4 left-4 z-20 pointer-events-none">
              <span className="font-mono text-[8px] text-[#d4af37] tracking-widest uppercase block mb-1">{GALLERY[2].category}</span>
              <h3 className="font-serif text-lg text-[#eaddca] font-light">{GALLERY[2].title}</h3>
            </div>
            <img
              src={GALLERY[2].image}
              alt={GALLERY[2].title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-102"
              referrerPolicy="no-referrer"
            />
            <div className="absolute top-4 right-4 z-20 w-8 h-8 rounded-none bg-[#0a0806]/80 border border-[#d4af37]/25 flex items-center justify-center text-[#d4af37] opacity-0 group-hover:opacity-100 transition-opacity">
              <Maximize2 className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Item 4: Long Wide Detail (Span: 8col, 1row) */}
          <div className="md:col-span-8 md:row-span-1 relative group overflow-hidden border border-[#d4af37]/20 p-1 rounded-none cursor-pointer" onClick={() => setLightboxImg(GALLERY[3].image)}>
            <div className="absolute inset-0 bg-black/35 group-hover:bg-black/15 transition-colors duration-500 z-10" />
            <div className="absolute bottom-4 left-6 z-20 pointer-events-none">
              <span className="font-mono text-[8px] text-[#d4af37] tracking-widest uppercase block mb-1">{GALLERY[3].category}</span>
              <h3 className="font-serif text-xl text-[#eaddca] font-light">{GALLERY[3].title}</h3>
            </div>
            <img
              src={GALLERY[3].image}
              alt={GALLERY[3].title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-102"
              referrerPolicy="no-referrer"
            />
            <div className="absolute top-4 right-4 z-20 w-8 h-8 rounded-none bg-[#0a0806]/80 border border-[#d4af37]/25 flex items-center justify-center text-[#d4af37] opacity-0 group-hover:opacity-100 transition-opacity">
              <Maximize2 className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Item 5: Center Portrait Square (Span: 6col, 1row) */}
          <div className="md:col-span-6 md:row-span-1 relative group overflow-hidden border border-[#d4af37]/20 p-1 rounded-none cursor-pointer" onClick={() => setLightboxImg(GALLERY[4].image)}>
            <div className="absolute inset-0 bg-black/35 group-hover:bg-black/15 transition-colors duration-500 z-10" />
            <div className="absolute bottom-4 left-4 z-20 pointer-events-none">
              <span className="font-mono text-[8px] text-[#d4af37] tracking-widest uppercase block mb-1">{GALLERY[4].category}</span>
              <h3 className="font-serif text-lg text-[#eaddca] font-light">{GALLERY[4].title}</h3>
            </div>
            <img
              src={GALLERY[4].image}
              alt={GALLERY[4].title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-102"
              referrerPolicy="no-referrer"
            />
            <div className="absolute top-4 right-4 z-20 w-8 h-8 rounded-none bg-[#0a0806]/80 border border-[#d4af37]/25 flex items-center justify-center text-[#d4af37] opacity-0 group-hover:opacity-100 transition-opacity">
              <Maximize2 className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Item 6: Right Square (Span: 6col, 1row) */}
          <div className="md:col-span-6 md:row-span-1 relative group overflow-hidden border border-[#d4af37]/20 p-1 rounded-none cursor-pointer" onClick={() => setLightboxImg(GALLERY[5].image)}>
            <div className="absolute inset-0 bg-black/35 group-hover:bg-black/15 transition-colors duration-500 z-10" />
            <div className="absolute bottom-4 left-4 z-20 pointer-events-none">
              <span className="font-mono text-[8px] text-[#d4af37] tracking-widest uppercase block mb-1">{GALLERY[5].category}</span>
              <h3 className="font-serif text-lg text-[#eaddca] font-light">{GALLERY[5].title}</h3>
            </div>
            <img
              src={GALLERY[5].image}
              alt={GALLERY[5].title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-102"
              referrerPolicy="no-referrer"
            />
            <div className="absolute top-4 right-4 z-20 w-8 h-8 rounded-none bg-[#0a0806]/80 border border-[#d4af37]/25 flex items-center justify-center text-[#d4af37] opacity-0 group-hover:opacity-100 transition-opacity">
              <Maximize2 className="w-3.5 h-3.5" />
            </div>
          </div>

        </div>

      </div>

      {/* Lightbox full screen visual popup modal with escape control */}
      <AnimatePresence>
        {lightboxImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-6"
            onClick={() => setLightboxImg(null)}
          >
            <button
              onClick={() => setLightboxImg(null)}
              className="absolute top-6 right-6 text-[#d4af37] hover:text-white cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="max-w-5xl max-h-[85vh] overflow-hidden rounded-none border border-[#d4af37]/25 p-1 bg-[#0a0806]"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={lightboxImg}
                alt="Enlarged cinematic visual"
                className="max-w-full max-h-[80vh] object-contain"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
