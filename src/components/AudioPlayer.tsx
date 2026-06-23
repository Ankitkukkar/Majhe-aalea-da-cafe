import React, { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX, Music, Info } from "lucide-react";

interface AudioPlayerProps {
  isPlaying: boolean;
  onTogglePlay: () => void;
}

export default function AudioPlayer({ isPlaying, onTogglePlay }: AudioPlayerProps) {
  const [volume, setVolume] = useState<number>(0.3);
  const [synthLabel, setSynthLabel] = useState<string>("Initializing Synthesizer");
  const audioCtxRef = useRef<AudioContext | null>(null);
  const mainGainRef = useRef<GainNode | null>(null);
  const oscillatorsRef = useRef<OscillatorNode[]>([]);
  const filtersRef = useRef<BiquadFilterNode[]>([]);
  const lfoRef = useRef<OscillatorNode | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const [bars, setBars] = useState<number[]>(new Array(16).fill(5));

  // Initialize Web Audio graph
  const initAudio = () => {
    if (audioCtxRef.current) return;

    try {
      // Create audio context
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioContextClass();
      audioCtxRef.current = ctx;

      // Create main gain (volume control)
      const mainGain = ctx.createGain();
      mainGain.gain.setValueAtTime(0, ctx.currentTime);
      mainGain.connect(ctx.destination);
      mainGainRef.current = mainGain;

      // Create a warm delay feedback loop for cinematic depth
      const delay = ctx.createDelay(2.0);
      delay.delayTime.setValueAtTime(0.8, ctx.currentTime);
      const delayGain = ctx.createGain();
      delayGain.gain.setValueAtTime(0.4, ctx.currentTime);

      // Connect delay loop
      delay.connect(delayGain);
      delayGain.connect(delay); // Feedback loop
      delayGain.connect(mainGain);

      // Synthesize cinematic drone: Root (C2, C3, G3, C4, E4) to mimic sitar sympathetic strings
      // We will create 5 oscillators with slightly different detunes for analog warmth
      const frequencies = [65.41, 130.81, 196.00, 261.63, 329.63]; // C2, C3, G3, C4, E4
      const oscTypes = ["sawtooth", "triangle", "triangle", "sine", "sine"] as OscillatorType[];
      const weight = [0.4, 0.5, 0.3, 0.3, 0.2];

      const oscs: OscillatorNode[] = [];
      const filters: BiquadFilterNode[] = [];

      frequencies.forEach((freq, idx) => {
        // Create oscillator
        const osc = ctx.createOscillator();
        osc.type = oscTypes[idx];
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        // Add random slight detune for lush ensemble chorus effect
        osc.detune.setValueAtTime((Math.random() - 0.5) * 15, ctx.currentTime);

        // Create individual low-pass filter to keep it extremely warm/dark
        const filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        // Dark frequencies (between 250Hz and 600Hz)
        filter.frequency.setValueAtTime(320 + idx * 40, ctx.currentTime);
        filter.Q.setValueAtTime(2.0, ctx.currentTime);

        // Individual gain
        const oscGain = ctx.createGain();
        oscGain.gain.setValueAtTime(weight[idx], ctx.currentTime);

        // Connections: osc -> filter -> gain -> mainGain & delay
        osc.connect(filter);
        filter.connect(oscGain);
        oscGain.connect(mainGain);
        oscGain.connect(delay);

        osc.start(0);
        oscs.push(osc);
        filters.push(filter);
      });

      // LFO (Low Frequency Oscillator) to modulate filter frequencies dynamically for an organic "breathing" feel
      const lfo = ctx.createOscillator();
      lfo.type = "sine";
      lfo.frequency.setValueAtTime(0.08, ctx.currentTime); // very slow sweep: 12 seconds per cycle

      const lfoGain = ctx.createGain();
      lfoGain.gain.setValueAtTime(80, ctx.currentTime); // sweep range: +/- 80Hz

      lfo.connect(lfoGain);

      // Modulate the primary oscillator filter
      lfoGain.connect(filters[0].frequency);
      lfoGain.connect(filters[1].frequency);
      lfo.start(0);

      oscillatorsRef.current = oscs;
      filtersRef.current = filters;
      lfoRef.current = lfo;

      setSynthLabel("Cinematic Ambient Drone Active");
    } catch (err) {
      console.error("Web Audio API failed to initialize:", err);
      setSynthLabel("Audio Synthesis Blocked/Unsupported");
    }
  };

  // Manage volume and play state changes
  useEffect(() => {
    if (isPlaying) {
      if (!audioCtxRef.current) {
        initAudio();
      }

      const ctx = audioCtxRef.current;
      const mainGain = mainGainRef.current;

      if (ctx && mainGain) {
        if (ctx.state === "suspended") {
          ctx.resume();
        }
        // Smoothly fade-in over 2 seconds to avoid clicks
        mainGain.gain.linearRampToValueAtTime(volume, ctx.currentTime + 2.0);
      }
    } else {
      const mainGain = mainGainRef.current;
      const ctx = audioCtxRef.current;
      if (mainGain && ctx) {
        // Smoothly fade-out over 1.5 seconds
        mainGain.gain.linearRampToValueAtTime(0, ctx.currentTime + 1.5);
      }
    }
  }, [isPlaying, volume]);

  // Handle visualizer animation when playing
  useEffect(() => {
    let active = true;

    const updateBars = () => {
      if (!active) return;
      if (isPlaying) {
        setBars((prev) =>
          prev.map((val) => {
            // Random organic flutter centered around the volume
            const diff = (Math.random() - 0.5) * 15;
            const target = Math.max(4, Math.min(60, val + diff));
            return target;
          })
        );
      } else {
        setBars((prev) => prev.map((val) => Math.max(3, val * 0.85)));
      }
      animationFrameRef.current = requestAnimationFrame(updateBars);
    };

    updateBars();

    return () => {
      active = false;
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isPlaying]);

  // Clean up Web Audio nodes
  useEffect(() => {
    return () => {
      oscillatorsRef.current.forEach((o) => {
        try {
          o.stop();
        } catch (_) {}
      });
      if (lfoRef.current) {
        try {
          lfoRef.current.stop();
        } catch (_) {}
      }
      if (audioCtxRef.current) {
        audioCtxRef.current.close();
      }
    };
  }, []);

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    if (mainGainRef.current && audioCtxRef.current) {
      mainGainRef.current.gain.setValueAtTime(val, audioCtxRef.current.currentTime);
    }
  };

  return (
    <div className="fixed top-6 right-6 z-50 flex items-center gap-3 bg-[#0a0806]/95 border border-[#d4af37]/25 px-4 py-2.5 rounded-none backdrop-blur-md shadow-2xl">
      <button
        onClick={onTogglePlay}
        className="text-[#d4af37] hover:text-[#eaddca] transition-colors duration-300 relative group"
        aria-label={isPlaying ? "Mute soundtrack" : "Play soundtrack"}
        id="bg_music_toggle"
      >
        <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-[#0a0806] border border-[#d4af37]/20 text-[10px] text-[#d4af37] px-2 py-0.5 rounded-none opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
          {isPlaying ? "Mute Ambient" : "Play Ambient"}
        </span>
        {isPlaying ? (
          <Volume2 className="w-5 h-5 animate-pulse" />
        ) : (
          <VolumeX className="w-5 h-5 text-gray-500" />
        )}
      </button>

      {/* Visualizer bars */}
      <div className="flex items-end gap-[2px] h-4 w-12 cursor-pointer" onClick={onTogglePlay}>
        {bars.map((height, idx) => (
          <span
            key={idx}
            className="w-[2.5px] bg-[#d4af37] rounded-none transition-all duration-150"
            style={{
              height: `${isPlaying ? height : 3}px`,
              opacity: isPlaying ? 0.35 + (idx % 3) * 0.2 : 0.15,
            }}
          />
        ))}
      </div>

      <div className="flex items-center gap-1.5 border-l border-[#d4af37]/15 pl-3">
        <input
          type="range"
          min="0"
          max="0.8"
          step="0.05"
          value={volume}
          onChange={handleVolumeChange}
          className="w-16 h-[3px] bg-[#120e0a] appearance-none cursor-pointer accent-[#d4af37] hover:accent-[#eaddca]"
          aria-label="Volume slider"
        />
        <div className="group relative">
          <Info className="w-3.5 h-3.5 text-[#d4af37]/50 hover:text-[#d4af37] cursor-pointer" />
          <div className="absolute right-0 top-6 w-56 scale-0 group-hover:scale-100 transition-all origin-top-right bg-[#0a0806]/95 border border-[#d4af37]/20 text-[10px] p-2.5 rounded-none shadow-xl text-[#eaddca]/80 leading-relaxed z-50">
            <p className="font-mono text-[9px] text-[#d4af37]/80 mb-1">CINEMATIC SYNTHESIZER</p>
            Generates real-time custom ambient drone frequencies in C major to create a warm, soulful Punjabi evening atmosphere.
          </div>
        </div>
      </div>
    </div>
  );
}
