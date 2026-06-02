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
            CURATED ADVENTURE DIARIES
          </span>
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-serif text-white tracking-[0.22em] font-light mt-2 selection:bg-amber-400 selection:text-black">
            WANDER
            <br />
            <span className="text-stone-300 font-extralight tracking-[0.3em] pl-4 inline-block">
              IN <span className="text-stone-100 font-medium tracking-[0.25em]">KOCHI</span>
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
          Spicy sea air. Glowing Chinese nets. Saffron-hued spice houses. Discovering Kerala&apos;s timeless ports through the digital lenses of a local wanderer, photographer, and brand curator.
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
            EXPLORE THE PORTFOLIO
          </button>
          <a
            href="#contact-form-section"
            className="px-6 py-3 rounded-full border border-stone-600 hover:border-amber-500/80 bg-neutral-900/30 hover:bg-neutral-900/70 text-stone-200 text-xs font-mono font-semibold tracking-[0.2em] uppercase transition-all duration-300"
          >
            PARTNERSHIPS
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
