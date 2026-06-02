import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Volume2, VolumeX, ChevronDown, Compass, MapPin } from 'lucide-react';
import { KochiSoundscape } from '../utils/audio';

interface HeroProps {
  onScrollClick: () => void;
}

export default function Hero({ onScrollClick }: HeroProps) {
  const [soundEnabled, setSoundEnabled] = useState(false);
  const soundscapeRef = useRef<KochiSoundscape | null>(null);
  const [timecode, setTimecode] = useState("00:00:00:00");

  useEffect(() => {
    let frame = 0;
    const interval = setInterval(() => {
      frame = (frame + 1) % 60;
      const now = new Date();
      const hrs = String(now.getHours()).padStart(2, '0');
      const mins = String(now.getMinutes()).padStart(2, '0');
      const secs = String(now.getSeconds()).padStart(2, '0');
      const fStr = String(frame).padStart(2, '0');
      setTimecode(`${hrs}:${mins}:${secs}:${fStr}`);
    }, 16.66); // ~60fps
    return () => clearInterval(interval);
  }, []);

  // Initialize Soundscape engine on first click
  const toggleSound = () => {
    if (!soundscapeRef.current) {
      soundscapeRef.current = new KochiSoundscape();
    }
    
    if (soundEnabled) {
      soundscapeRef.current.stop();
      setSoundEnabled(false);
    } else {
      soundscapeRef.current.start();
      setSoundEnabled(true);
    }
  };

  // Clean up audio on unmount
  useEffect(() => {
    return () => {
      if (soundscapeRef.current) {
        soundscapeRef.current.stop();
      }
    };
  }, []);

  return (
    <section 
      id="hero-section" 
      className="relative h-screen w-full overflow-hidden flex flex-col items-center justify-between"
    >
      {/* 1. Cinematic Background Container & Zoom Animation (Ken Burns) */}
      <div className="absolute inset-0 z-0 select-none">
        <motion.div
          animate={{
            scale: [1.02, 1.08],
            x: [-10, 10],
            y: [-5, 5]
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut"
          }}
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url("https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&q=80&w=1920")',
          }}
        />
        {/* Responsive Atmospheric Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-900/60 to-black/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-neutral-950/40 via-transparent to-neutral-950/40" />
      </div>

      {/* 1.5 Interactive Camera Viewfinder Overlay to emphasize filmmaker perspective */}
      <div className="absolute inset-4 sm:inset-6 md:inset-8 z-10 pointer-events-none border border-white/5 rounded-2xl flex flex-col justify-between p-4 mix-blend-screen select-none select-none">
        {/* Corner camera brackets */}
        <div className="absolute top-0 left-0 w-6 h-6 border-t border-l border-white/20 rounded-tl-lg" />
        <div className="absolute top-0 right-0 w-6 h-6 border-t border-r border-white/20 rounded-tr-lg" />
        <div className="absolute bottom-0 left-0 w-6 h-6 border-b border-l border-white/20 rounded-bl-lg" />
        <div className="absolute bottom-0 right-0 w-6 h-6 border-b border-r border-white/20 rounded-br-lg" />

        {/* Framing & filming details top bar */}
        <div className="flex justify-between items-center text-[9px] font-mono tracking-wider text-stone-400">
          <div className="flex items-center gap-2 bg-black/40 backdrop-blur-md px-2.5 py-1 rounded-md border border-white/5">
            <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse inline-block" />
            <span className="font-semibold text-white">REC</span>
            <span className="text-stone-300">4K DCI</span>
            <span className="text-amber-400 font-bold hidden sm:inline">60FPS</span>
          </div>
          <div className="bg-black/40 backdrop-blur-md px-2.5 py-1 rounded-md border border-white/5 text-stone-350 font-bold font-mono">
            T-CODE {timecode}
          </div>
        </div>

        {/* Center alignment markers (micro crosshair icon) */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-25">
          <svg className="w-10 h-10 text-white" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1">
            <line x1="20" y1="5" x2="20" y2="35" />
            <line x1="5" y1="20" x2="35" y2="20" />
            <circle cx="20" cy="20" r="4" />
          </svg>
        </div>

        {/* Bottom camera specs bar */}
        <div className="flex justify-between items-end text-[8.5px] sm:text-[9.5px] font-mono tracking-widest text-stone-400 w-full mt-auto">
          <div className="bg-black/40 backdrop-blur-md px-2 py-0.5 rounded border border-white/5 flex gap-3 text-stone-300">
            <span>F/2.8</span>
            <span>1/50</span>
            <span className="text-amber-400">ISO 400</span>
          </div>
          
          <div className="bg-black/40 backdrop-blur-md px-2 py-0.5 rounded border border-white/5 flex items-center gap-1.5 text-stone-300">
            <span>LUT: KOCHI_VLOG_V3</span>
          </div>
        </div>
      </div>

      {/* 2. Top Navigation Overlay */}
      <header className="relative w-full z-20 px-6 py-6 md:px-12 flex justify-between items-center bg-gradient-to-b from-black/50 to-transparent">
        <div className="flex items-center gap-2">
          <Compass className="h-6 w-6 text-amber-400 animate-spin-slow" />
          <span className="text-stone-100 text-xs tracking-[0.4em] font-serif uppercase font-medium">
            KERALA, INDIA
          </span>
        </div>

        {/* Ambient Sound Controller with Dynamic visual Wave */}
        <button
          id="sound-ambient-toggle"
          onClick={toggleSound}
          className="group flex items-center gap-3 px-4 py-2 rounded-full bg-black/45 backdrop-blur-md border border-stone-800 hover:border-amber-500/50 hover:bg-black/60 transition-all duration-300 text-stone-200 cursor-pointer"
          title={soundEnabled ? "Mute Ocean Ambiance" : "Play Backwater Ambiance"}
        >
          <div className="flex items-center gap-1 h-3">
            {soundEnabled ? (
              <>
                <span className="w-0.5 bg-amber-400 rounded-full animate-[wave_0.8s_infinite_alternate_delay-100] h-3 inline-block" />
                <span className="w-0.5 bg-amber-400 rounded-full animate-[wave_0.6s_infinite_alternate_delay-200] h-2 inline-block" />
                <span className="w-0.5 bg-amber-400 rounded-full animate-[wave_0.9s_infinite_alternate_delay-300] h-4 inline-block" />
                <span className="w-0.5 bg-amber-400 rounded-full animate-[wave_0.7s_infinite_alternate_delay-400] h-2 inline-block" />
              </>
            ) : (
              <>
                <span className="w-0.5 bg-stone-500 h-1 rounded-full inline-block" />
                <span className="w-0.5 bg-stone-500 h-1.5 rounded-full inline-block" />
                <span className="w-0.5 bg-stone-500 h-1 rounded-full inline-block" />
                <span className="w-0.5 bg-stone-500 h-0.5 rounded-full inline-block" />
              </>
            )}
          </div>
          <span className="text-[10px] tracking-[0.2em] uppercase font-mono text-stone-300 group-hover:text-amber-400 transition-colors">
            {soundEnabled ? "AMBIENCE LIVE" : "PLAY SOUNDS"}
          </span>
          {soundEnabled ? (
            <Volume2 className="h-3.5 w-3.5 text-amber-300" />
          ) : (
            <VolumeX className="h-3.5 w-3.5 text-stone-400 group-hover:text-amber-400" />
          )}
        </button>
      </header>

      {/* 3. Central Branding & Core Tagline Area */}
      <div 
        id="central-branding-container"
        className="relative z-10 max-w-4xl px-6 py-12 flex flex-col items-center text-center justify-center flex-grow"
      >
        {/* Fine Minimalist Vector Emblem logo */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="mb-8 relative flex items-center justify-center"
        >
          {/* Circular frame containing abstract rising sun, sailboat lines, sea ripples */}
          <div className="absolute inset-0 w-24 h-24 rounded-full border border-amber-500/20 animate-spin-slow" />
          <div className="w-20 h-20 rounded-full border border-stone-700/40 backdrop-blur-sm bg-neutral-900/40 flex items-center justify-center p-3">
            <svg 
              viewBox="0 0 100 100" 
              className="w-full h-full text-amber-400 fill-none stroke-current"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <polyline points="20 70, 50 25, 80 70" className="opacity-40" />
              <line x1="15" y1="75" x2="85" y2="75" />
              <line x1="25" y1="80" x2="75" y2="80" className="opacity-60" strokeWidth="1.5" />
              <line x1="35" y1="85" x2="65" y2="85" className="opacity-30" strokeWidth="1" />
              <path d="M 50 35 Q 65 52 50 68" strokeWidth="2.5" className="text-amber-500" />
              <circle cx="50" cy="22" r="3" className="fill-amber-400" />
            </svg>
          </div>
        </motion.div>

        {/* Master Brand Typography */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.5 }}
          className="flex flex-col gap-1.5"
        >
          <span className="text-[11px] sm:text-xs tracking-[0.55em] font-mono text-amber-400 font-semibold uppercase block select-none">
            FILMMAKER & TRAVEL CREATOR
          </span>
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-serif text-white tracking-[0.22em] font-light mt-2 selection:bg-amber-400 selection:text-black">
            JITHIN MARTIN
            <br />
            <span className="text-stone-300 font-extralight tracking-[0.3em] pl-4 inline-block">
              WANDER <span className="text-stone-100 font-medium tracking-[0.25em]">IN KOCHI</span>
            </span>
          </h1>
        </motion.div>

        {/* Rich Compelling Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
          className="text-stone-300 text-xs sm:text-sm md:text-base font-light font-sans max-w-xl sm:max-w-2xl mt-8 tracking-[0.06em] leading-relaxed select-text select-none"
        >
          Spicy sea air. Glowing Chinese nets. Saffron-hued spice houses. Discovering Kerala&apos;s timeless ports through the digital lens of travel vlogger and cinematographer Jithin Martin.
        </motion.p>

        {/* Action Button */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="mt-8 flex flex-wrap gap-4 justify-center"
        >
          <button
            onClick={onScrollClick}
            className="px-6 py-3 rounded-full bg-amber-500 hover:bg-amber-400 hover:scale-103 text-black text-xs font-mono font-bold tracking-[0.2em] uppercase transition-all duration-300 shadow-lg shadow-black/40 cursor-pointer"
          >
            WATCH VIDEOS & STORIES
          </button>
          <a
            href="#contact-form-section"
            className="px-6 py-3 rounded-full border border-stone-600 hover:border-amber-500/80 bg-neutral-900/30 hover:bg-neutral-900/70 text-stone-200 text-xs font-mono font-semibold tracking-[0.2em] uppercase transition-all duration-300"
          >
            SPONSORSHIPS & CO-LABS
          </a>
        </motion.div>
      </div>

      {/* 4. Bottom Footer Overlay & Scroll chevron */}
      <div className="relative w-full z-10 px-8 pb-8 flex flex-col items-center justify-center bg-gradient-to-t from-neutral-950 to-transparent">
        <button 
          onClick={onScrollClick}
          className="flex flex-col items-center gap-2 group text-stone-400 hover:text-amber-400 transition-colors cursor-pointer"
        >
          <span className="text-[9px] tracking-[0.3em] uppercase font-mono font-medium">
            SCROLL TO COMMENCE
          </span>
          <motion.div
            animate={{
              y: [0, 6, 0]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <ChevronDown className="h-5 w-5 text-amber-500 group-hover:text-amber-400 transition-colors" />
          </motion.div>
        </button>
      </div>

      {/* Global Embedded Wave Keyframes */}
      <style>{`
        @keyframes wave {
          0% { height: 4px; }
          100% { height: 16px; }
        }
        .animate-spin-slow {
          animation: spin 60s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
}
