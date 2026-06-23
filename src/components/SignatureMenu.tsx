import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Film, Info, Compass, Play, ChevronLeft, ChevronRight, Award, ChevronDown } from "lucide-react";
import { MENU_ITEMS } from "../data";
import { MenuItem } from "../types";
import SteamEffect from "./SteamEffect";

export default function SignatureMenu() {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const activeItem: MenuItem = MENU_ITEMS[activeIdx];

  const handleNext = () => {
    setActiveIdx((prev) => (prev + 1) % MENU_ITEMS.length);
  };

  const handlePrev = () => {
    setActiveIdx((prev) => (prev - 1 + MENU_ITEMS.length) % MENU_ITEMS.length);
  };

  return (
    <section
      id="menu"
      className="relative min-h-screen w-full bg-[#0a0806] flex flex-col justify-between py-16 px-6 sm:px-12 md:px-20 overflow-hidden border-b border-[#d4af37]/15"
    >
      {/* Background Poster Image Frame with high contrast dark luxury shading */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeItem.id}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 0.25, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2 }}
            className="absolute inset-0 w-full h-full"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0806] via-[#0a0806]/90 to-black z-10" />
            <img
              src={activeItem.image}
              alt={activeItem.title}
              className="w-full h-full object-cover grayscale-[10%]"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </AnimatePresence>
        
        {/* Spot light overlay */}
        <div className="absolute left-1/2 -translate-x-1/2 top-0 w-full h-full radial-glow z-10 pointer-events-none" />
      </div>

      {/* Steam rising from the bottom overlay */}
      <div className="absolute bottom-0 left-10 z-10 w-96 h-64 opacity-50">
        <SteamEffect density={15} height={250} width={250} color="rgba(212, 175, 55, 0.04)" scale={1.5} />
      </div>

      {/* Menu Header Area */}
      <div className="w-full max-w-7xl mx-auto z-10">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4 border-b border-[#d4af37]/15 pb-6 mb-8">
          <div className="space-y-2">
            <span className="text-[10px] sm:text-[11px] font-mono tracking-[0.3em] text-[#d4af37] uppercase block">
              — SCENE VI: CULINARY TRAILERS
            </span>
            <h2 className="font-cinzel text-3xl sm:text-5xl font-light text-[#eaddca] tracking-wide">
              The Signature Experience
            </h2>
          </div>
          <p className="max-w-md font-mono text-[10px] text-[#d4af37]/60 uppercase tracking-widest leading-relaxed">
            One item per screen. Visualized on full-bleed poster canvas representing culinary masterpieces prepared daily.
          </p>
        </div>
      </div>

      {/* Main Interactive Movie Poster Content Slider */}
      <div className="w-full max-w-7xl mx-auto flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center z-10">
        
        {/* Navigation Selector Wheel (Left column) - Col: 3 */}
        <div className="lg:col-span-3 relative pb-4 lg:pb-0 border-b lg:border-b-0 lg:border-r border-[#d4af37]/15 pr-0 lg:pr-6 z-30">
          <label className="block font-mono text-[9px] text-[#d4af37]/60 tracking-[0.2em] uppercase mb-3">
            SELECT CULINARY TRAILER
          </label>
          
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="w-full text-left py-3 px-4 font-sans text-xs uppercase tracking-[0.25em] bg-[#0c0a08] border border-[#d4af37]/40 text-[#d4af37] hover:bg-[#d4af37]/5 transition-all rounded-none flex items-center justify-between cursor-pointer group shadow-lg"
            id="poster_menu_selector_trigger"
          >
            <span className="font-medium font-sans">{activeItem.title}</span>
            <ChevronDown className={`w-4 h-4 text-[#d4af37] transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
          </button>

          <AnimatePresence>
            {isOpen && (
              <>
                {/* Overlay backdrop to close dropdown when clicking outside */}
                <div 
                  className="fixed inset-0 z-40 bg-transparent" 
                  onClick={() => setIsOpen(false)} 
                />
                
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="absolute left-0 right-0 lg:right-6 mt-1.5 bg-[#0f0c0a] border border-[#d4af37]/30 shadow-2xl z-50 rounded-none overflow-hidden max-w-full"
                >
                  {MENU_ITEMS.map((item, idx) => (
                    <button
                      key={item.id}
                      onClick={() => {
                        setActiveIdx(idx);
                        setIsOpen(false);
                      }}
                      className={`w-full text-left py-3 px-4 font-sans text-xs uppercase tracking-[0.2em] transition-all rounded-none border-b border-white/5 cursor-pointer flex items-center justify-between last:border-b-0 ${
                        activeIdx === idx
                          ? "bg-[#d4af37]/10 text-[#d4af37] font-semibold"
                          : "text-[#eaddca]/70 hover:text-[#d4af37] hover:bg-[#15110d]"
                      }`}
                      id={`poster_menu_selector_${item.id}`}
                    >
                      <span>{item.title}</span>
                      {activeIdx === idx && (
                        <span className="w-1.5 h-1.5 bg-[#d4af37] rounded-none animate-pulse" />
                      )}
                    </button>
                  ))}
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>

        {/* Cinematic Movie Poster Card (Center Column) - Col: 5 */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="relative border-2 border-[#d4af37]/20 p-2.5 rounded-none bg-[#0a0806] w-full max-w-[340px] aspect-[2/3] shadow-2xl overflow-hidden group">
            {/* Glossy overlay effect */}
            <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/5 to-transparent z-15 pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40 z-10" />

            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8 }}
                className="w-full h-full relative"
              >
                <img
                  src={activeItem.image}
                  alt={activeItem.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            </AnimatePresence>

            {/* Poster Text Elements inside the card */}
            <div className="absolute top-6 left-6 z-20 text-[8.5px] font-mono tracking-[0.25em] text-[#d4af37] bg-[#0a0806]/90 border border-[#d4af37]/30 px-3 py-1 uppercase rounded-none">
              MAJHE AALEA ORIGINALS
            </div>

            <div className="absolute bottom-6 inset-x-6 z-20 text-center space-y-1.5">
              <h3 className="font-cinzel text-2xl text-gold-gradient tracking-wider uppercase font-semibold filter drop-shadow-[0_2px_4px_rgba(7,4,3,0.95)]">
                {activeItem.title}
              </h3>
              <p className="font-mono text-[7px] text-[#eaddca]/60 tracking-[0.2em] uppercase">
                {activeItem.durationString}
              </p>
            </div>

            {/* Corners detailing */}
            <div className="absolute top-4 left-4 w-2 h-2 border-t border-l border-[#d4af37]/40" />
            <div className="absolute top-4 right-4 w-2 h-2 border-t border-r border-[#d4af37]/40" />
            <div className="absolute bottom-4 left-4 w-2 h-2 border-b border-l border-[#d4af37]/40" />
            <div className="absolute bottom-4 right-4 w-2 h-2 border-b border-r border-[#d4af37]/40" />
          </div>
        </div>

        {/* Editorial Poster Specifications Column (Right Column) - Col: 4 */}
        <div className="lg:col-span-4 flex flex-col justify-between min-h-[350px] space-y-6">
          <div className="space-y-4">
            
            {/* Poster Genre tags with Geometric sharp styling */}
            <div className="flex flex-wrap gap-2">
              <span className="font-mono text-[8.5px] text-[#d4af37] border border-[#d4af37]/30 px-2.5 py-0.5 rounded-none uppercase tracking-wider bg-[#1a140f]/30">
                ★ 5.0 RATED GENRE
              </span>
              {activeItem.tags?.map((t) => (
                <span
                  key={t}
                  className="font-mono text-[8.5px] text-gray-400 border border-gray-700 px-2.5 py-0.5 rounded-none uppercase tracking-wider bg-transparent"
                >
                  {t}
                </span>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5 }}
                className="space-y-4"
              >
                <div className="border-l border-[#d4af37]/20 pl-4">
                  <span className="font-mono text-[9px] text-[#d4af37]/60 tracking-widest uppercase">
                    THE PROLOGUE
                  </span>
                  <p className="editorial-quote text-[#eaddca] text-lg leading-relaxed mt-1">
                    "{activeItem.subtitle}"
                  </p>
                </div>

                <div className="space-y-2 border-l border-[#d4af37]/20 pl-4">
                  <span className="font-mono text-[9px] text-[#d4af37]/60 tracking-widest uppercase block">
                    PLOT SYNOPSIS
                  </span>
                  <p className="font-sans text-xs sm:text-sm text-[#eaddca]/70 font-light leading-relaxed">
                    {activeItem.description}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

          </div>

          {/* Interactive slider triggers and detail summary - clean sharp corners */}
          <div className="border-t border-[#d4af37]/15 pt-4 flex items-center justify-between font-mono text-[10px]">
            <div className="flex items-center gap-3">
              <button
                onClick={handlePrev}
                className="w-9 h-9 rounded-none border border-[#d4af37]/30 hover:border-[#d4af37] hover:bg-[#d4af37]/10 flex items-center justify-center text-[#d4af37] cursor-pointer transition-colors"
                id="menu_prev_btn"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={handleNext}
                className="w-9 h-9 rounded-none border border-[#d4af37]/30 hover:border-[#d4af37] hover:bg-[#d4af37]/10 flex items-center justify-center text-[#d4af37] cursor-pointer transition-colors"
                id="menu_next_btn"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <span className="text-gray-500 uppercase tracking-widest text-[9px]">
              FEATURED SCREEN {activeIdx + 1} OF {MENU_ITEMS.length}
            </span>
          </div>

        </div>

      </div>

      {/* Cinematic credits text footer alignment */}
      <div className="w-full max-w-7xl mx-auto pt-8 border-t border-[#d4af37]/10 flex justify-center text-center">
        <p className="font-mono text-[7px] text-[#d4af37]/40 tracking-[0.3em] uppercase leading-relaxed max-w-2xl">
          DIRECTED BY CRAFT & SOIL • WRITTEN BY CARDAMOM & MASALA • CINEMATOGRAPHY BY STEAM & FIRE • CUSTOM STYLING BY MAJHE AALEA CUISINE • BATHINDA, PUNJAB • ESTABLISHED 2026
        </p>
      </div>
    </section>
  );
}
