import React from "react";

interface CafeLogoProps {
  className?: string;
}

export default function CafeLogo({ className = "w-16 h-16" }: CafeLogoProps) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={`${className} select-none`}
      xmlns="http://www.w3.org/2000/svg"
      id="cafe_logo_svg"
    >
      <defs>
        {/* Gradients for a high-end polished look */}
        <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f59e0b" />
          <stop offset="50%" stopColor="#d4af37" />
          <stop offset="100%" stopColor="#b7791f" />
        </linearGradient>
        <linearGradient id="blueBannerGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#1e3a8a" />
          <stop offset="50%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#1e3a8a" />
        </linearGradient>
        
        {/* High quality curved text paths */}
        {/* Top curved path for MAJHE AALEA */}
        <path
          id="logoTopPath"
          d="M 22,65 A 38,38 0 0,1 98,65"
          fill="none"
        />
        {/* Bottom curved path for DA CAFE */}
        <path
          id="logoBottomPath"
          d="M 23,65 A 37,37 0 0,0 97,65"
          fill="none"
        />
      </defs>

      {/* 1. Outer Fine Gold Ring */}
      <circle
        cx="60"
        cy="60"
        r="54"
        fill="none"
        stroke="url(#goldGradient)"
        strokeWidth="1.2"
        className="animate-spin-slow origin-center"
        style={{ animationDuration: "25s" }}
      />
      <circle
        cx="60"
        cy="60"
        r="51"
        fill="none"
        stroke="#d4af37"
        strokeWidth="0.5"
        strokeDasharray="3, 3"
        opacity="0.6"
      />

      {/* 2. Main Inside Circle (Deep background) */}
      <circle
        cx="60"
        cy="60"
        r="47"
        fill="#0a0806"
        stroke="url(#goldGradient)"
        strokeWidth="1.5"
      />

      {/* 3. Concentric Royal Blue Banner Frame */}
      {/* Semi-circular stylized banner behind the text */}
      <path
        d="M 15,60 A 45,45 0 0,1 105,60 L 100,68 A 40,40 0 0,0 20,68 Z"
        fill="url(#blueBannerGrad)"
        stroke="url(#goldGradient)"
        strokeWidth="0.8"
        opacity="0.85"
      />
      
      {/* 4. Beautiful Handcrafted Punjabi Gentleman (Central Figure) */}
      <g id="gentleman-illustration">
        {/* Behind/Back Hair */}
        <path
          d="M 43,58 C 40,65 42,72 45,76 C 45,76 43,62 47,58 Z"
          fill="#1b2a4a"
        />
        <path
          d="M 77,58 C 80,65 78,72 75,76 C 75,76 77,62 73,58 Z"
          fill="#1b2a4a"
        />

        {/* Face Structure */}
        <path
          d="M 46,55 C 44,65 48,76 60,82 C 72,76 76,65 74,55 C 74,51 46,51 46,55 Z"
          fill="#fbf1e3"
        />
        
        {/* Rosy Cheeks */}
        <circle cx="51" cy="65" r="4" fill="#f87171" opacity="0.15" />
        <circle cx="69" cy="65" r="4" fill="#f87171" opacity="0.15" />

        {/* Dynamic Beard (Fully Detailed) */}
        <path
          d="M 44,57 C 42,75 50,91 60,93 C 70,91 78,75 76,57 C 75,69 71,78 60,82 C 49,78 45,69 44,57 Z"
          fill="#1e293b"
          stroke="#475569"
          strokeWidth="0.5"
        />
        {/* Extra layered inner rich beard shadows */}
        <path
          d="M 48,64 C 47,74 54,84 60,86 C 66,84 73,74 72,64 C 71,71 67,78 60,80 C 53,78 49,71 48,64 Z"
          fill="#0f172a"
        />

        {/* Eyes (Elegant minimalist curves) */}
        <path d="M 50,59 Q 53,57 55,60" fill="none" stroke="#0f172a" strokeWidth="1" strokeLinecap="round" />
        <path d="M 70,59 Q 67,57 65,60" fill="none" stroke="#0f172a" strokeWidth="1" strokeLinecap="round" />
        
        {/* Eyebrows */}
        <path d="M 49,56 Q 53,54 56,56" fill="none" stroke="#1e293b" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M 71,56 Q 67,54 64,56" fill="none" stroke="#1e293b" strokeWidth="1.2" strokeLinecap="round" />

        {/* Nose */}
        <path d="M 60,57 L 60,65 Q 60,67 58,67" fill="none" stroke="#e2e8f0" strokeWidth="1.2" strokeLinecap="round" />

        {/* Master Mustache (Curled Tips / Majestic handlebar mustache) */}
        <path
          d="M 43,65 Q 51,62 60,67 Q 69,62 77,65 Q 81,62 76,68 Q 68,66 60,71 Q 52,66 44,68 Q 39,62 43,65 Z"
          fill="#0f172a"
          stroke="url(#goldGradient)"
          strokeWidth="0.5"
        />
        <path
          d="M 46,65 Q 53,64 60,68 Q 67,64 74,65 C 72,67 68,68 60,70 C 52,68 48,67 46,65 Z"
          fill="#1e293b"
        />

        {/* Work Shirt Collar */}
        <path d="M 52,80 L 60,88 L 68,80 L 60,82 Z" fill="#ffffff" />
        <path d="M 47,81 L 52,86 L 53,81 Z" fill="#cbd5e1" />
        <path d="M 73,81 L 68,86 L 67,81 Z" fill="#cbd5e1" />

        {/* Suspenders Over Shirt */}
        <path d="M 43,84 L 46,96 L 50,96 L 47,84 Z" fill="#b45309" stroke="#78350f" strokeWidth="0.4" />
        <path d="M 77,84 L 74,96 L 70,96 L 73,84 Z" fill="#b45309" stroke="#78350f" strokeWidth="0.4" />
        
        {/* Broad Shoulders / Denim Vest */}
        <path d="M 32,96 C 35,84 43,83 48,84 L 47,96 Z" fill="#2563eb" />
        <path d="M 88,96 C 85,84 77,83 72,84 L 73,96 Z" fill="#2563eb" />

        {/* Elegant Fedora / Farmer's Brimmed Hat */}
        {/* Crown (Top part of Hat) */}
        <path
          d="M 43,45 C 41,29 50,22 60,22 C 70,22 79,29 77,45 Z"
          fill="#b45309"
          stroke="url(#goldGradient)"
          strokeWidth="0.8"
        />
        {/* Crown Crease Shadow */}
        <path
          d="M 50,23 C 54,26 66,26 70,23 C 68,30 52,30 50,23 Z"
          fill="#78350f"
          opacity="0.8"
        />

        {/* Hatband (Navy Ribbon) */}
        <path
          d="M 41,41 C 41,41 50,38 60,38 C 70,38 79,41 79,41 L 78.5,45 C 78.5,45 70,42 60,42 C 50,42 41.5,45 41.5,45 Z"
          fill="#1e3a8a"
          stroke="#3b82f6"
          strokeWidth="0.3"
        />
        {/* Small gold buckle on hatband */}
        <rect x="58" y="38.5" width="4" height="4.5" fill="#f59e0b" stroke="#fff" strokeWidth="0.3" rx="0.5" />

        {/* Large Curved Hat Brim */}
        <path
          d="M 28,45 C 31,44 45,43 60,43 C 75,43 89,44 92,45 C 95,46 91,48 83,48 Q 60,50 37,48 C 29,48 25,46 28,45 Z"
          fill="#92400e"
          stroke="url(#goldGradient)"
          strokeWidth="0.8"
        />
      </g>

      {/* 5. Curved Text Layers (Top: MAJHE AALEA | Bottom: DA CAFE) */}
      <g id="logo-typography">
        <text className="font-sans font-bold uppercase tracking-wider" fontSize="6.8" fill="#ffffff">
          <textPath href="#logoTopPath" startOffset="50%" textAnchor="middle">
            MAJHE AALEA
          </textPath>
        </text>

        {/* Tiny stars to separate typography */}
        <circle cx="21" cy="60" r="1" fill="#f59e0b" />
        <circle cx="99" cy="60" r="1" fill="#f59e0b" />

        <text className="font-cinzel tracking-[0.2em] font-bold uppercase" fontSize="7.5" fill="url(#goldGradient)">
          <textPath href="#logoBottomPath" startOffset="50%" textAnchor="middle">
            DA CAFE
          </textPath>
        </text>
      </g>
    </svg>
  );
}
