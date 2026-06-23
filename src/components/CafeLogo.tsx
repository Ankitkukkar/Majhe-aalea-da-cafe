import React from "react";
// @ts-ignore
import logoImg from "../assets/images/cafe_logo_1782209889242.jpg";

interface CafeLogoProps {
  className?: string;
}

export default function CafeLogo({ className = "w-16 h-16" }: CafeLogoProps) {
  return (
    <img
      src={logoImg}
      alt="Majhe Aalea Da Cafe Logo"
      className={`${className} select-none rounded-full object-cover border border-[#d4af37]/35 shadow-[0_0_12px_rgba(212,175,55,0.15)] bg-[#0a0806]`}
      referrerPolicy="no-referrer"
      id="cafe_logo_img"
    />
  );
}
