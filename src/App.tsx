/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Film, Play, Compass, ArrowUp, Calendar, Heart, MessageSquare, Info, Sparkles } from "lucide-react";
import CinematicIntro from "./components/CinematicIntro";
import Header from "./components/Header";
import CafeLogo from "./components/CafeLogo";
import BrandStory from "./components/BrandStory";
import SignatureMenu from "./components/SignatureMenu";
import Reviews from "./components/Reviews";
import Gallery from "./components/Gallery";
import Contact from "./components/Contact";
import SteamEffect from "./components/SteamEffect";
import { IMAGES } from "./assets";

export default function App() {
  const [introComplete, setIntroComplete] = useState<boolean>(false);
  const [isAudioPlaying, setIsAudioPlaying] = useState<boolean>(false);
  const [activeSection, setActiveSection] = useState<string>("home");
  const [rainDrops, setRainDrops] = useState<{ id: number; left: string; delay: string; duration: string }[]>([]);
  const [showScrollTop, setShowScrollTop] = useState<boolean>(false);

  // Load rain drops for post-intro hero backdrops
  useEffect(() => {
    const drops = Array.from({ length: 30 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 4}s`,
      duration: `${1 + Math.random() * 1.2}s`,
    }));
    setRainDrops(drops);
  }, []);

  // Monitor scrolling to highlight navigation links and toggle scroll-to-top asset
  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY;

      // Toggle scroll-to-top visibility
      setShowScrollTop(scrollPos > 650);

      // Section positions mapping
      const sections = ["home", "story", "menu", "reviews", "gallery", "contact"];
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          // Highlight when the section takes up the primary focus of the viewport
          if (rect.top <= 160 && rect.bottom >= 160) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      setActiveSection(sectionId);
    }
  };

  const handleResetIntro = () => {
    window.scrollTo({ top: 0, behavior: "instant" });
    setIntroComplete(false);
  };

  return (
    <div className="relative min-h-screen bg-[#070403] text-gray-200">
      
      {/* 1. Global Film Grain Overlay */}
      <div className="film-grain" />

      <AnimatePresence mode="wait">
        {!introComplete ? (
          /* 3. Pre-flight cinematic trailer */
          <CinematicIntro
            key="prologue"
            onIntroComplete={() => setIntroComplete(true)}
            isAudioPlaying={isAudioPlaying}
            setIsAudioPlaying={setIsAudioPlaying}
          />
        ) : (
          /* 4. Elegant Interactive Main Website Hub */
          <motion.div
            key="main-hub"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5 }}
            className="flex flex-col min-h-screen"
          >
            {/* Header Navigation fixed above */}
            <Header
              activeSection={activeSection}
              onNavigate={scrollToSection}
              onResetIntro={handleResetIntro}
            />

            {/* A. HOME HERO VIEW (Scene 4 Transition outcome) */}
            <section
              id="home"
              className="relative min-h-screen w-full flex flex-col justify-center px-6 sm:px-12 md:px-20 overflow-hidden pt-24 pb-28 sm:pb-32 border-b border-gold/10"
            >
              {/* Rain falling in background representing rainy cozy evening */}
              <div className="rain-container z-0 opacity-20">
                {rainDrops.map((drop) => (
                  <span
                    key={drop.id}
                    className="rain-drop"
                    style={{ left: drop.left, animationDelay: drop.delay, animationDuration: drop.duration }}
                  />
                ))}
              </div>

              {/* Background ambient lighting */}
              <div className="absolute inset-0 bg-gradient-to-t from-coffee-deep via-transparent to-black/80 z-0 select-none pointer-events-none" />
              <div className="absolute top-[35%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] radial-glow-strong z-0 pointer-events-none" />

              {/* Image background with deep fade */}
              <div className="absolute inset-0 z-[-1] opacity-45">
                <img
                  src={IMAGES.cafeStorefront}
                  alt="Majhe Aalea Da Cafe"
                  className="w-full h-full object-cover grayscale-[20%]"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="max-w-4xl mx-auto text-center z-10 space-y-6">
                
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2, duration: 1 }}
                  className="space-y-4"
                >
                  <div className="flex justify-center">
                    <span className="px-3 py-1 border border-gold/45 rounded-sm text-[9.5px] font-mono tracking-[0.3em] text-gold uppercase bg-[#0f0a07]/80">
                      BATHINDA'S HIGHEST PORTRAIT
                    </span>
                  </div>

                  <h1 className="font-serif text-5xl sm:text-7xl lg:text-8xl font-bold tracking-wider text-gold-gradient py-2 select-none filter drop-shadow-[0_2px_8px_rgba(7,4,3,0.9)]">
                    ਮਾਝੇ ਆਲਿਆਂ ਦਾ ਕੈਫੇ
                  </h1>

                  <p className="font-serif text-lg sm:text-2xl text-gold-light tracking-[0.25em] uppercase font-light">
                    Punjab Di Mitti • Punjab Da Swad
                  </p>
                </motion.div>

                <motion.p
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.8 }}
                  className="max-w-lg mx-auto text-xs sm:text-sm text-gray-300 font-serif italic tracking-wide leading-relaxed"
                >
                  "Savor the silence, the clay-scented steam, and warm golden conversations inside Punjab’s most intimate sanctuary. Open 24 hours."
                </motion.p>

                {/* Micro menu controls */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1, duration: 1 }}
                  className="pt-6 flex flex-wrap justify-center gap-4 text-[10px] font-mono tracking-widest uppercase text-gold"
                >
                  <button
                    onClick={() => scrollToSection("story")}
                    className="border border-gold/25 hover:border-gold hover:bg-gold-dark/15 px-6 py-3 rounded-full transition-all focus:outline-none cursor-pointer"
                    id="hero_story_btn"
                  >
                    THE STORY
                  </button>
                  <button
                    onClick={() => scrollToSection("menu")}
                    className="bg-gold text-black font-semibold hover:bg-gold-light px-6 py-3 rounded-full shadow-lg transition-all focus:outline-none cursor-pointer uppercase"
                    id="hero_menu_btn"
                  >
                    EXPLORE SIGNATURES
                  </button>
                </motion.div>

              </div>

              {/* Bottom scrolling indicator */}
              <button
                onClick={() => scrollToSection("story")}
                className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-50 hover:opacity-100 active:scale-95 transition-all z-20 cursor-pointer group focus:outline-none"
                aria-label="Scroll to prologue"
              >
                <span className="font-mono text-[8px] tracking-[0.3em] text-gold-dark group-hover:text-gold transition-colors">SCROLL PROLOGUE</span>
                <div className="w-[1.5px] h-8 bg-gradient-to-b from-gold/70 to-transparent relative overflow-hidden rounded-full mt-1">
                  <motion.div
                    animate={{ y: [0, 32, 0] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-0 left-0 w-full h-3 bg-white"
                  />
                </div>
              </button>
            </section>

            {/* B. BRAND STORY (Scene 5) */}
            <BrandStory />

            {/* C. SIGNATURE EXPERIENCE (Scene 6) */}
            <SignatureMenu />

            {/* D. REVIEW EXPERIENCE (Scene 7) */}
            <Reviews />

            {/* E. GALLERY (Scene 8) */}
            <Gallery />

            {/* F. CONTACT & BOOKING (Scene 9) */}
            <Contact />

            {/* G. LUXURY FOOTER BRAND SHIELD */}
            <footer className="bg-coffee-deep border-t border-gold/15 py-12 px-6 sm:px-12 text-center relative overflow-hidden">
              <div className="max-w-2xl mx-auto space-y-4 relative z-10 flex flex-col items-center justify-center">
                <CafeLogo className="w-20 h-20 text-[#d4af37] filter drop-shadow-[0_2px_8px_rgba(212,175,55,0.2)] animate-pulse-slow" />
                <h3 className="font-serif text-2xl text-gold-gradient tracking-widest font-semibold mt-2">
                  ਮਾਝੇ ਆਲਿਆਂ ਦਾ ਕੈਫੇ
                </h3>
                <p className="font-mono text-[9px] text-gray-500 uppercase tracking-[0.3em] leading-relaxed">
                  No. 9A, Gali, Ajit Road, Bathinda, Punjab 151001
                  <br />
                  Dine-In • Delivery • Open 24 Hours
                </p>

                {/* Handcrafted sign off */}
                <div className="text-[10px] text-gold-dark italic font-serif flex items-center justify-center gap-1">
                  <span>Made with love for the soil, clay and friendships of Bathinda</span>
                </div>

                <div className="border-t border-gold/10 pt-6 flex flex-col sm:flex-row items-center justify-between font-mono text-[8px] text-gray-600 uppercase tracking-widest gap-4">
                  <p>© 2026 Majhe Aalea Da Cafe. All rights reserved.</p>
                  <button
                    onClick={handleResetIntro}
                    className="hover:text-gold transition-colors flex items-center gap-1 underline underline-offset-2 cursor-pointer"
                    id="footer_replay_btn"
                  >
                    <Film className="w-2.5 h-2.5" /> Replay Trailer Experience
                  </button>
                </div>
              </div>
            </footer>

            {/* Floating scroll to top gold asset button */}
            <AnimatePresence>
              {showScrollTop && (
                <motion.button
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                  className="fixed bottom-6 left-6 z-40 w-10 h-10 rounded-full bg-coffee-dark/95 border border-gold/45 text-gold hover:text-white flex items-center justify-center shadow-2xl cursor-pointer hover:bg-gold-dark/20 transition-all active:scale-95"
                  id="float_scroll_top"
                  aria-label="Scroll to top"
                >
                  <ArrowUp className="w-4 h-4" />
                </motion.button>
              )}
            </AnimatePresence>

          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
