import React, { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Play, SkipForward, Flame, Sparkles } from "lucide-react";
import SteamEffect from "./SteamEffect";

interface CinematicIntroProps {
  onIntroComplete: () => void;
  isAudioPlaying: boolean;
  setIsAudioPlaying: (play: boolean) => void;
  key?: string;
}

export default function CinematicIntro({
  onIntroComplete,
  isAudioPlaying,
  setIsAudioPlaying,
}: CinematicIntroProps) {
  const [hasStarted, setHasStarted] = useState<boolean>(false);
  const [currentScene, setCurrentScene] = useState<number>(0);
  const [progress, setProgress] = useState<number>(0);
  const [rainDrops, setRainDrops] = useState<{ id: number; left: string; delay: string; duration: string }[]>([]);
  const progressInterval = useRef<number | null>(null);

  // High-fidelity cinematic description subtitles/metadata
  const scenes = [
    {
      id: 0,
      title: "EXT. AJIT ROAD, BATHINDA - NIGHT",
      heading: "A rainy sanctuary in Punjab.",
      description: "Glowing windows reflected in wet asphalt, standard cinematic time, coffee-brown smoke swirling slowly.",
      quote: "The night is young, the air is cold...",
      image: "/src/assets/images/cafe_storefront_1782206924346.jpg",
      duration: 6000,
    },
    {
      id: 1,
      title: "INT. THE SOUL POT - SLOW MOTION",
      heading: "Earthy Masala Pour.",
      description: "Steaming spiced tea descending into hand-sculpted earthenware. Splashes glistening in amber backing light.",
      quote: "Punjab-infused cardamom waves swirling gracefully.",
      image: "/src/assets/images/kulhad_chai_1782205349116.jpg",
      duration: 6000,
    },
    {
      id: 2,
      title: "INT. COZY CORNER GATHERING - STEADY CAM",
      heading: "Where memories are sculpted.",
      description: "Smiles and deep laughter rising over plates of fresh fusion flavors. Steam, warmth, and lifelong stories.",
      quote: "A sip of chai, an hour of laughter.",
      image: "/src/assets/images/cafe_friends_1782205369285.jpg",
      duration: 6000,
    },
    {
      id: 3,
      title: "SCENE III - THE ANCIENT AWAKENING",
      heading: "ਮਾਝੇ ਆਲਿਆਂ ਦਾ ਕੈਫੇ",
      description: "Punjab Di Mitti. Punjab Da Swad.",
      quote: "Out of the steam, authentic Punjab rises.",
      image: "", // Steam overlay transitions into golden text
      duration: 8000,
    }
  ];

  // Generate rain drops for the background
  useEffect(() => {
    const drops = Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 3}s`,
      duration: `${0.8 + Math.random() * 1}s`,
    }));
    setRainDrops(drops);
  }, []);

  const handleStart = () => {
    setHasStarted(true);
    setIsAudioPlaying(true);
    setCurrentScene(0);
    setProgress(0);
  };

  // Skip the intro sequence entirely
  const handleSkip = () => {
    if (progressInterval.current) clearInterval(progressInterval.current);
    onIntroComplete();
  };

  // Manage scenes timeline
  useEffect(() => {
    if (!hasStarted) return;

    setProgress(0);
    const duration = scenes[currentScene].duration;
    const intervalTime = 100;
    let elapsed = 0;

    progressInterval.current = window.setInterval(() => {
      elapsed += intervalTime;
      const percentage = (elapsed / duration) * 100;
      setProgress(Math.min(100, percentage));

      if (elapsed >= duration) {
        if (progressInterval.current) clearInterval(progressInterval.current);
        
        if (currentScene < scenes.length - 1) {
          setCurrentScene((prev) => prev + 1);
        } else {
          // Finish introduction
          onIntroComplete();
        }
      }
    }, intervalTime);

    return () => {
      if (progressInterval.current) clearInterval(progressInterval.current);
    };
  }, [hasStarted, currentScene]);

  return (
    <div className="fixed inset-0 z-50 bg-[#0a0806] flex items-center justify-center overflow-hidden font-sans">
      
      {/* Cinematic Letterbox: Top bar */}
      <div className="absolute top-0 left-0 w-full h-[6vh] sm:h-[8vh] bg-black z-40 border-b border-[#d4af37]/10 flex items-center justify-between px-6">
        <div className="flex items-center gap-1.5 text-[10px] font-mono tracking-widest text-[#d4af37]/60">
          <span className="w-1.5 h-1.5 bg-red-600 rounded-full animate-ping" />
          <span>CINEMATIC TRAILER MODE</span>
        </div>
        <div className="text-[10px] font-mono text-[#d4af37]/60">
          MAJHE AALEA DA CAFE • BATHINDA
        </div>
      </div>

      {/* Cinematic Letterbox: Bottom bar */}
      <div className="absolute bottom-0 left-0 w-full h-[6vh] sm:h-[8vh] bg-black z-40 border-t border-[#d4af37]/10 flex items-center justify-between px-6 font-mono text-[10px] text-[#d4af37]/60">
        <div>2.39:1 CINEMASCOPE</div>
        {hasStarted && (
          <div className="hidden sm:flex items-center gap-4">
            <span className="text-[#d4af37]/50">SCENE {currentScene + 1}/4</span>
            <button
              onClick={handleSkip}
              className="flex items-center gap-1 text-[#d4af37] hover:text-white transition-colors py-1.5 px-4 border border-[#d4af37]/30 rounded-none bg-[#0a0806] hover:bg-[#120e0a]"
              id="skip_trailer_button"
            >
              Skip Prologue <SkipForward className="w-3 h-3" />
            </button>
          </div>
        )}
        <div>AUDIO: ANALOG SURROUND</div>
      </div>

      {/* Floating Skip Button in Mobile view (Lighter & positioned slightly upper so it is fully unblocked) */}
      {hasStarted && (
        <div className="sm:hidden absolute bottom-[9vh] right-6 z-50 flex items-center gap-2">
          <span className="font-mono text-[8px] text-[#d4af37]/50 bg-[#0a0806]/80 px-2 py-1 border border-[#d4af37]/10 backdrop-blur-sm">
            {currentScene + 1}/4
          </span>
          <button
            onClick={handleSkip}
            className="flex items-center gap-1.5 text-[#d4af37] hover:text-white transition-all py-2 px-3.5 border border-[#d4af37]/40 rounded-none bg-[#0a0806]/95 backdrop-blur-sm text-[10px] tracking-wider uppercase font-mono active:scale-95 shadow-md"
            id="skip_trailer_button_mobile"
          >
            Skip <SkipForward className="w-2.5 h-2.5" />
          </button>
        </div>
      )}

      <AnimatePresence mode="wait">
        {!hasStarted ? (
          /* PRE-START CURTAIN SCREEN */
          <motion.div
            key="curtain"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full h-full flex items-center justify-center overflow-hidden z-10 relative"
          >
            {/* Elegant Storefront Background Image with dimmer */}
            <div className="absolute inset-0 w-full h-full z-0 opacity-50">
              <div className="absolute inset-0 bg-gradient-to-t from-black via-[#0a0806]/85 to-black z-10" />
              <img
                src="/src/assets/images/cafe_storefront_1782206924346.jpg"
                alt="Majhe Aalea Da Cafe"
                className="w-full h-full object-cover select-none scale-105"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Background wet rain ambience on startup screen */}
            <div className="absolute inset-0 z-10 opacity-45 pointer-events-none">
              <div className="rain-container">
                {rainDrops.map((drop) => (
                  <span
                    key={drop.id}
                    className="rain-drop"
                    style={{ left: drop.left, animationDelay: drop.delay, animationDuration: drop.duration }}
                  />
                ))}
              </div>
            </div>

            <div className="w-full max-w-4xl px-6 flex flex-col items-center justify-center text-center relative z-20">
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3, duration: 1 }}
                className="space-y-6 z-10"
              >
              <div className="flex justify-center">
                <span className="px-3 py-1 border border-[#d4af37]/30 rounded-none text-[9px] font-mono tracking-[0.25em] text-[#d4af37]/90 uppercase bg-[#0a0806]/80">
                  Bathinda, Punjab
                </span>
              </div>
              
              <h1 className="font-cinzel text-5xl sm:text-7xl font-extralight tracking-wider text-[#eaddca] relative leading-tight">
                ਮਾਝੇ ਆਲਿਆਂ ਦਾ ਕੈਫੇ
                <span className="block font-cinzel text-lg sm:text-2xl tracking-[0.3em] uppercase text-[#d4af37] mt-4">
                  Majhe Aalea Da Cafe
                </span>
              </h1>

              <p className="max-w-md mx-auto text-xs sm:text-sm text-[#eaddca]/75 font-serif italic tracking-wide leading-relaxed">
                "Not just a cafe. A cinematic slow-down where the soil, warmth, and laughter of Punjab breathe inside clay cups."
              </p>

              <div className="pt-6 flex flex-col items-center gap-3">
                <button
                  onClick={handleStart}
                  className="group flex items-center justify-center gap-3 bg-[#d4af37] text-black font-semibold text-xs tracking-[0.2em] uppercase px-10 py-4.5 rounded-none shadow-2xl hover:bg-[#eaddca] active:scale-95 transition-all duration-300 border border-[#d4af37]/50 cursor-pointer"
                  id="start_experience_btn"
                >
                  <Play className="w-4 h-4 fill-black" /> Play Experience
                </button>
                <button
                  onClick={onIntroComplete}
                  className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#d4af37]/60 hover:text-white transition-colors duration-300"
                >
                  Jump Directly To Hub
                </button>
              </div>

              <div className="text-[10px] font-mono text-gray-500 pt-12 flex items-center justify-center gap-1">
                <span>🔊 Warm, emotional background score will initiate automatically</span>
              </div>
              </motion.div>
            </div>
          </motion.div>
        ) : (
          /* SCENE TIMELINE PLAYER */
          <motion.div
            key={`scene-${currentScene}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0 w-full h-full"
          >
            {/* Background image zoom animation */}
            {scenes[currentScene].image ? (
              <motion.div
                initial={{ scale: 1.08 }}
                animate={{ scale: 1 }}
                transition={{ duration: scenes[currentScene].duration / 1000, ease: "linear" }}
                className="absolute inset-0 w-full h-full"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black via-[#0a0806]/75 to-black z-10" />
                <img
                  src={scenes[currentScene].image}
                  alt={scenes[currentScene].heading}
                  className="w-full h-full object-cover select-none"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            ) : (
              /* Scene 3 specific: Immersive Steam Backdrop only */
              <div className="absolute inset-0 bg-[#0a0806] flex items-center justify-center">
                <div className="absolute inset-0 flex items-center justify-center opacity-70 scale-150-blur z-0 bg-radial-glow">
                  <SteamEffect density={35} height={600} width={600} color="rgba(246, 224, 181, 0.05)" scale={2.5} />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black via-[#0a0806]/80 to-black z-10" />
              </div>
            )}

            {/* Ambient Special Effects layers */}
            {currentScene === 0 && (
              /* Soft rain falling during scene 0 */
              <div className="rain-container z-20">
                {rainDrops.map((drop) => (
                  <span
                    key={drop.id}
                    className="rain-drop"
                    style={{ left: drop.left, animationDelay: drop.delay, animationDuration: drop.duration }}
                  />
                ))}
              </div>
            )}

            {currentScene === 1 && (
              /* Heavy hot steam swirling from the bottom of the Screen */
              <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-20 flex justify-center h-96 w-[500px]">
                <SteamEffect density={20} height={400} width={300} color="rgba(246, 224, 181, 0.06)" scale={1.8} />
              </div>
            )}

            {currentScene === 2 && (
              /* Golden particles sparkling slowly to represent good memory vibes */
              <div className="absolute inset-0 z-20 pointer-events-none mix-blend-screen overflow-hidden">
                {Array.from({ length: 15 }).map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-1 h-1 bg-gradient-to-br from-[#d4af37] to-white rounded-full"
                    initial={{
                      x: Math.random() * window.innerWidth,
                      y: window.innerHeight + 10,
                      opacity: 0.1 + Math.random() * 0.5,
                      scale: 0.8 + Math.random() * 1.5,
                    }}
                    animate={{
                      y: -20,
                      x: `calc(${Math.random() * window.innerWidth}px + ${Math.sin(i) * 50}px)`,
                    }}
                    transition={{
                      duration: 8 + Math.random() * 8,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  />
                ))}
              </div>
            )}

            {/* Cinematic Overlay Text Content */}
            <div className="absolute inset-0 flex flex-col justify-end p-8 sm:p-16 pb-24 sm:pb-32 z-30 pointer-events-none max-w-4xl font-sans">
              
              {/* Scene Metadata tag */}
              <motion.div
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="font-mono text-[9px] sm:text-[10px] tracking-[0.3em] text-[#d4af37]/60 uppercase mb-2 flex items-center gap-2"
              >
                <span>{scenes[currentScene].title}</span>
                <span className="w-10 h-[1px] bg-[#d4af37]/30" />
              </motion.div>

              {/* Main Script Headline */}
              <div className="overflow-hidden">
                {currentScene === 3 ? (
                  /* Special golden title render for Punjabi text on Steam Scene 3 */
                  <div className="space-y-4">
                    <motion.h2
                      initial={{ opacity: 0, y: 35 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1, duration: 2, ease: "easeOut" }}
                      className="font-cinzel text-5xl sm:text-7xl lg:text-8xl text-[#eaddca] font-bold tracking-wide mt-1 filter drop-shadow-[0_4px_12px_rgba(7,4,3,0.9)]"
                    >
                      ਮਾਝੇ ਆਲਿਆਂ ਦਾ ਕੈਫੇ
                    </motion.h2>
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 2.8, duration: 1.5 }}
                      className="space-y-2 mt-4"
                    >
                      <p className="font-cinzel text-lg sm:text-2xl text-[#d4af37] tracking-widest uppercase">
                        Punjab Di Mitti. Punjab Da Swad.
                      </p>
                      <p className="font-mono text-xs sm:text-sm text-[#eaddca]/40 tracking-wider">
                        Bathinda, Ajit Road, Punjab.
                      </p>
                    </motion.div>
                  </div>
                ) : (
                  <motion.h2
                    initial={{ y: 35, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.7, duration: 1, ease: "easeOut" }}
                    className="font-cinzel text-3xl sm:text-5xl font-light text-[#eaddca] tracking-wide mt-1 leading-tight"
                  >
                    {scenes[currentScene].heading}
                  </motion.h2>
                )}
              </div>

              {/* Narrator script/quote */}
              {currentScene !== 3 && (
                <motion.p
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.4, duration: 0.8 }}
                  className="text-xs sm:text-sm text-[#eaddca]/70 max-w-xl font-serif italic mt-3 leading-relaxed"
                >
                  "{scenes[currentScene].quote}"
                </motion.p>
              )}

              {/* Technical description block */}
              {currentScene !== 3 && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.4 }}
                  transition={{ delay: 2, duration: 1 }}
                  className="text-[9px] font-mono text-gray-500 max-w-md uppercase mt-4 tracking-widest hidden sm:block"
                >
                  [CAMERA: {scenes[currentScene].description}]
                </motion.p>
              )}
            </div>

            {/* Scene Playbars at the bottom */}
            <div className="absolute bottom-[8vh] left-0 w-full z-40 px-6 sm:px-12">
              <div className="w-full flex items-center justify-between gap-4 mb-2">
                <span className="font-mono text-[9.5px] text-[#d4af37]/30">TIMELINE</span>
                <span className="font-mono text-[9.5px] text-[#d4af37]/50">
                  {Math.floor(progress / 10)}% RENDER
                </span>
              </div>
              <div className="w-full h-[2.5px] bg-[#120e0a] rounded-none overflow-hidden flex">
                {scenes.map((scene, idx) => (
                  <div
                    key={idx}
                    className="h-full flex-1 border-r border-[#0a0806] last:border-0 relative bg-[#0a0806]"
                  >
                    {currentScene === idx && (
                      <motion.div
                        className="absolute left-0 top-0 h-full bg-gradient-to-r from-[#d4af37] via-[#eaddca] to-[#d4af37]"
                        style={{ width: `${progress}%` }}
                      />
                    )}
                    {currentScene > idx && (
                      <div className="absolute inset-0 bg-[#d4af37]/50" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
