import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import CafeLogo from "./CafeLogo";

interface HeaderProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onResetIntro: () => void;
}

export default function Header({ activeSection, onNavigate, onResetIntro }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  const menuItems = [
    { label: "HOME", id: "home", action: () => { onResetIntro(); setIsMobileMenuOpen(false); } },
    { label: "OUR STORY", id: "story", action: () => { onNavigate("story"); setIsMobileMenuOpen(false); } },
    { label: "MENU", id: "menu", action: () => { onNavigate("menu"); setIsMobileMenuOpen(false); } },
    { label: "REVIEWS", id: "reviews", action: () => { onNavigate("reviews"); setIsMobileMenuOpen(false); } },
    { label: "GALLERY", id: "gallery", action: () => { onNavigate("gallery"); setIsMobileMenuOpen(false); } },
    { label: "CONTACT", id: "contact", action: () => { onNavigate("contact"); setIsMobileMenuOpen(false); } },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-[100] bg-[#0a0806]/95 backdrop-blur-md border-b border-[#d4af37]/20 px-6 sm:px-12 py-3.5 flex items-center justify-between pointer-events-auto">
      {/* Brand Interactive Logo */}
      <button 
        onClick={() => { onResetIntro(); setIsMobileMenuOpen(false); }}
        className="flex items-center gap-3 focus:outline-none cursor-pointer group relative z-[110]"
        id="header_logo_btn"
        aria-label="Majhe Aalea Da Cafe Home"
      >
        <CafeLogo className="w-12 h-12 transition-transform duration-500 group-hover:scale-105 group-hover:rotate-3" />
        <div className="flex flex-col text-left leading-tight">
          <span className="text-sm font-semibold tracking-wide text-[#eaddca] group-hover:text-white transition-colors">
            ਮਾਝੇ ਆਲਿਆਂ ਦਾ ਕੈਫੇ
          </span>
          <span className="text-[8px] font-mono tracking-widest text-[#d4af37]/60 uppercase">
            Majhe Aalea Da Cafe
          </span>
        </div>
      </button>

      {/* Navigation options - Geometric style (sans, upper, tracked, warm text) */}
      <nav className="hidden md:flex items-center gap-8 font-sans text-[11px] tracking-[0.3em] uppercase">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={item.action}
            className={`hover:text-white pb-1 transition-all border-b cursor-pointer ${
              activeSection === item.id
                ? "text-white border-white/40 pb-1"
                : "border-transparent text-[#eaddca]/60"
            }`}
            id={`nav_${item.id}`}
          >
            {item.label}
          </button>
        ))}
      </nav>

      {/* Book a Table button & Mobile Burger Menu Button */}
      <div className="flex items-center gap-4 relative z-[110]">
        <button
          onClick={() => onNavigate("contact")}
          className="hidden md:block px-6 py-2 border border-[#d4af37]/40 text-[#d4af37] text-[10px] tracking-[0.4em] uppercase hover:bg-[#d4af37]/10 transition-all rounded-none font-sans font-medium hover:text-[#fcebc2] active:scale-98 cursor-pointer"
          id="nav_book_table_btn"
        >
          BOOK A TABLE
        </button>

        {/* Hamburger/Menu icon toggler button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-3.5 text-[#d4af37] hover:text-white focus:outline-none transition-colors duration-300 cursor-pointer relative z-[120] touch-manipulation active:scale-95"
          id="nav_mobile_toggle_btn"
          aria-label="Toggle navigation menu"
        >
          {isMobileMenuOpen ? (
            <X className="w-6 h-6 stroke-[1.5]" />
          ) : (
            <Menu className="w-6 h-6 stroke-[1.5]" />
          )}
        </button>
      </div>

      {/* Mobile Dropdown Panel with AnimatePresence */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="absolute top-full left-0 w-full bg-[#0a0806]/98 border-b border-[#d4af37]/20 shadow-2xl md:hidden z-[105] pointer-events-auto"
            id="mobile_navigation_dropdown"
          >
            <div className="px-6 py-6 flex flex-col gap-5">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={item.action}
                  className={`text-left font-sans text-xs tracking-[0.25em] uppercase py-3 border-b border-white/5 cursor-pointer touch-manipulation active:pl-2 transition-all duration-200 ${
                    activeSection === item.id
                      ? "text-white font-semibold pl-1 border-[#d4af37]/40"
                      : "text-[#eaddca]/70"
                  }`}
                  id={`nav_mobile_${item.id}`}
                >
                  {item.label}
                </button>
              ))}

              {/* BOOK A TABLE button attached at the very end/last inside the mobile menu */}
              <button
                onClick={() => {
                  onNavigate("contact");
                  setIsMobileMenuOpen(false);
                }}
                className="w-full mt-2 py-4 border border-[#d4af37]/40 text-[#d4af37] text-[10px] tracking-[0.4em] uppercase hover:bg-[#d4af37]/10 transition-all rounded-none font-sans font-semibold text-center cursor-pointer touch-manipulation active:scale-98"
                id="nav_mobile_book_btn"
              >
                BOOK A TABLE
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
