import React from "react";
import { motion } from "motion/react";
import { Quote, ShieldAlert, Award } from "lucide-react";
import SteamEffect from "./SteamEffect";
import { IMAGES } from "../assets";

export default function BrandStory() {
  return (
    <section 
      id="story" 
      className="relative min-h-screen w-full bg-gradient-to-b from-[#0a0806] to-[#120e0a] flex items-center justify-center py-24 px-6 sm:px-12 md:px-20 overflow-hidden border-b border-[#d4af37]/15"
    >
      {/* Heavy lowpass golden mist behind info */}
      <div className="absolute right-0 top-1/4 w-[40vw] h-[40vw] radial-glow z-0 pointer-events-none" />
      <div className="absolute left-10 bottom-10 z-10 w-48 h-80 hidden lg:block opacity-40">
        <SteamEffect density={12} height={320} width={180} color="rgba(212, 175, 55, 0.03)" scale={1.2} />
      </div>

      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center z-10">
        
        {/* Visual Magazine Column (Left side) - Col: 5 */}
        <div className="lg:col-span-12 xl:col-span-5 space-y-4 group">
          <div className="relative border border-[#d4af37]/20 p-2 rounded-none bg-[#0a0806] shadow-2xl overflow-hidden">
            {/* Film noise layered on image */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0806] via-transparent to-transparent z-10" />
            
            <motion.div
              initial={{ opacity: 0, scale: 1.05 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2 }}
               className="overflow-hidden aspect-[4/5] rounded-none"
            >
              <img
                src={IMAGES.cafeFriends}
                alt="Friends laughing at Majhe Aalea Da Cafe"
                className="w-full h-full object-cover grayscale-[15%] group-hover:scale-105 transition-transform duration-1000"
                referrerPolicy="no-referrer"
              />
            </motion.div>

            {/* Vintage magazine label tag on left */}
            <div className="absolute left-6 top-6 bg-[#0a0806]/95 border border-[#d4af37]/35 px-4 py-1.5 z-20 text-[9px] font-mono tracking-[0.25em] text-[#d4af37] uppercase rounded-none">
              VOL. 01 • STORIES OF AJIT ROAD
            </div>

            {/* Antique vintage frame corners */}
            <div className="absolute top-4 left-4 w-3 h-3 border-t border-l border-[#d4af37]/60" />
            <div className="absolute top-4 right-4 w-3 h-3 border-t border-r border-[#d4af37]/60" />
            <div className="absolute bottom-4 left-4 w-3 h-3 border-b border-l border-[#d4af37]/60" />
            <div className="absolute bottom-4 right-4 w-3 h-3 border-b border-r border-[#d4af37]/60" />
          </div>

          <div className="flex justify-between items-center px-1 font-mono text-[9px] text-[#d4af37]/60 tracking-widest uppercase">
            <span>BATHINDA PIN 151001</span>
            <span>SHADOWS & GOLD LIGHT</span>
          </div>
        </div>

        {/* Editorial Text Column (Right side) - Col: 7 */}
        <div className="lg:col-span-12 xl:col-span-7 flex flex-col justify-center space-y-8">
          
          <div className="space-y-4">
            {/* Meta tag */}
            <span className="text-[10px] sm:text-[11px] font-mono tracking-[0.3em] text-[#d4af37] uppercase block">
              — OUR PHILOSOPHY
            </span>
            
            {/* Headline */}
            <h2 className="font-cinzel text-4xl sm:text-5xl lg:text-6xl font-light text-gold-gradient tracking-wide leading-tight">
              More Than A Cafe.
            </h2>
            
            <p className="font-serif text-xl sm:text-2xl text-[#eaddca]/90 italic font-light leading-relaxed pl-6 border-l border-[#d4af37]/25">
              A luxury sanctuary where Punjab's deep warmth, slow-cooked chai culture, and timeless friendships meet.
            </p>
          </div>

          <div className="space-y-6 font-sans text-xs sm:text-sm text-[#eaddca]/70 font-light leading-relaxed">
            <p>
              In the heart of Bathinda, on the happening street of Ajit Road, we set out to build an artifact. Not another generic fast-paced restaurant with glaring lights and digital noise. We built a home styled in dark woods, ambient gold, and the soft whisper of rain. 
            </p>
            
            <p>
              Here, we simmer spices for over 45 minutes to flavor our hand-pulled tea, letting it enrich slowly inside the earthenware of baking raw clay. Whether you sit alone to draft poems, watch the slow cars passing under wet lights, or join a wooden bench of old friends laughing till the morning hours — Majhe Aalea Da Cafe is your cinematic escape.
            </p>

            <blockquote className="relative p-7 bg-[#1a140f]/45 border border-[#d4af37]/20 rounded-none">
              <Quote className="absolute top-3 left-3 w-8 h-8 text-[#d4af37]/10 pointer-events-none" />
              <p className="editorial-quote text-[#eaddca]/95 text-sm sm:text-base pl-4 relative z-10">
                "We don't measure our service in tables turned or orders clicked. We measure it in memories constructed under the warm glow of our pendant lamps."
              </p>
              <footer className="mt-3 text-[10px] font-mono text-[#d4af37]/60 tracking-wider uppercase pl-4">
                — FOUNDER, MAJHE AALEA DA CAFE
              </footer>
            </blockquote>
          </div>

          {/* Premium attributes columnized list */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 pt-6 border-t border-[#d4af37]/15">
            <div className="border-l border-[#d4af37]/20 pl-4">
              <span className="block font-mono text-[9px] text-[#d4af37]/70 uppercase tracking-widest">
                OPEN HOURS
              </span>
              <span className="block text-[#d4af37] font-cinzel text-lg lg:text-xl font-medium mt-1 leading-none">
                24 Hours
              </span>
              <span className="block text-[10px] text-[#eaddca]/50 mt-1 font-sans">Dine-in or late-night calls</span>
            </div>
            
            <div className="border-l border-[#d4af37]/20 pl-4">
              <span className="block font-mono text-[9px] text-[#d4af37]/70 uppercase tracking-widest">
                HERITAGE CHAI
              </span>
              <span className="block text-[#d4af37] font-cinzel text-lg lg:text-xl font-medium mt-1 leading-none">
                Handmade Clay
              </span>
              <span className="block text-[10px] text-[#eaddca]/50 mt-1 font-sans">100% natural clay vessels</span>
            </div>

            <div className="col-span-2 md:col-span-1 border-l border-[#d4af37]/20 pl-4">
              <span className="block font-mono text-[9px] text-[#d4af37]/70 uppercase tracking-widest">
                SERVICE VIBE
              </span>
              <span className="block text-[#d4af37] font-cinzel text-lg lg:text-xl font-medium mt-1 leading-none">
                Premium Solitude
              </span>
              <span className="block text-[10px] text-[#eaddca]/50 mt-1 font-sans">Cozy corners with low sound</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
