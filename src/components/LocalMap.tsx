import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Compass, Sparkles, ExternalLink, Moon } from 'lucide-react';
import { MapSpot } from '../types';
import { MAP_SPOTS } from '../data';

export default function LocalMap() {
  const [selectedSpot, setSelectedSpot] = useState<MapSpot>(MAP_SPOTS[0]);

  return (
    <section id="locals-map-section" className="w-full bg-neutral-950 px-6 py-16 md:px-12 border-b border-stone-900">
      <div className="max-w-7xl mx-auto">
        
        {/* Title Block */}
        <div className="flex flex-col mb-10 text-left">
          <span className="text-amber-500 font-mono text-[10px] tracking-[0.4em] uppercase font-bold">
            JITHIN Martin&apos;s COORDINATES
          </span>
          <h2 className="text-3xl font-serif text-white tracking-[0.06em] font-light mt-1">
            Jithin&apos;s Vlog Map Guide
          </h2>
          <p className="text-stone-400 text-xs md:text-sm font-light mt-2 max-w-xl">
            My personal diary. Click on each hotspot below to unlock real, locally tested cultural pathways and generational secret tips.
          </p>
        </div>

        {/* 2-Column Map Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          
          {/* Column A: Interactive Vector Line Map (3/5 columns on desktop) */}
          <div className="lg:col-span-3 rounded-2xl overflow-hidden bg-neutral-900/30 border border-stone-850 p-6 flex flex-col justify-between relative min-h-[380px] sm:min-h-[460px]">
            {/* Top map info */}
            <div className="flex justify-between items-center z-10">
              <span className="text-[10px] sm:text-xs font-mono text-stone-400 flex items-center gap-1.5 uppercase font-medium">
                <Compass className="h-4 w-4 text-amber-500 animate-pulse" /> Fort Kochi Shoreline (1:1 Ratio)
              </span>
              <span className="text-[9px] font-mono text-stone-500 tracking-wider">
                COORDINATES: 9.9673° N, 76.2427° E
              </span>
            </div>

            {/* Immersive Vector SVG Coastline background drawing */}
            <div className="absolute inset-0 opacity-20 pointer-events-none p-10 flex items-center justify-center">
              <svg 
                viewBox="0 0 400 400" 
                className="w-full h-full text-stone-100 fill-none stroke-current"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeDasharray="4 4"
              >
                {/* Shoreline curves represent backwaters */}
                <path d="M 50,0 Q 150,150 70,250 T 260,400" strokeWidth="2.5" />
                <path d="M 280,0 Q 220,180 320,290 T 400,400" strokeWidth="1" />
                {/* Estuary water curves */}
                <path d="M 0,110 C 80,140 110,60 160,95 S 250,220 300,180" className="opacity-40" />
                {/* Nautical compass ornament in center */}
                <circle cx="200" cy="200" r="30" strokeWidth="1" className="opacity-30" />
                <line x1="200" y1="160" x2="200" y2="240" strokeWidth="0.8" className="opacity-30" />
                <line x1="160" y1="200" x2="240" y2="200" strokeWidth="0.8" className="opacity-30" />
                <text x="195" y="150" fill="currentColor" stroke="none" className="text-[10px] font-mono font-bold opacity-30">N</text>
                <text x="245" y="204" fill="currentColor" stroke="none" className="text-[10px] font-mono font-bold opacity-30">E</text>
              </svg>
            </div>

            {/* Glowing Interactive Hotspot Buttons placed precisely based on lat/lng */}
            <div className="relative flex-grow flex items-center justify-center h-full my-6 min-h-[220px]">
              {MAP_SPOTS.map((spot) => {
                const isActive = selectedSpot.id === spot.id;
                return (
                  <button
                    key={spot.id}
                    onClick={() => setSelectedSpot(spot)}
                    className="absolute group z-10 cursor-pointer"
                    style={{
                      left: `${spot.lat}%`,
                      top: `${spot.lng}%`,
                      transform: 'translate(-50%, -50%)',
                    }}
                    title={spot.name}
                  >
                    {/* Pulsing glow boundary */}
                    <span className={`absolute -inset-2.5 rounded-full duration-550 transition-all ${
                      isActive 
                        ? 'bg-amber-400/25 animate-ping' 
                        : 'bg-black/10 group-hover:bg-amber-400/10'
                    }`} />
                    
                    {/* Core circle pin */}
                    <div className={`relative px-3.5 py-1.5 rounded-full border flex items-center gap-1.5 shadow-xl transition-all duration-300 ${
                      isActive
                        ? 'bg-amber-500 border-amber-400 text-black scale-110 font-semibold'
                        : 'bg-neutral-950/90 border-stone-800 text-stone-300 hover:border-amber-500/40 hover:scale-105'
                    }`}>
                      <MapPin className={`h-3 w-3 ${isActive ? 'text-black fill-black' : 'text-amber-400'}`} />
                      <span className="text-[10px] tracking-wide font-mono uppercase">
                        {spot.name.split(' & ')[0].split(' (')[0]}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Floating instructional feedback legend */}
            <div className="z-10 flex flex-wrap gap-4 items-center justify-between mt-4 text-[10px] font-mono text-stone-500">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-amber-500 inline-block" /> Active Spot Selector
              </span>
              <span>ESTUARIES & HARBORS SHOWN IN DOTS</span>
            </div>
          </div>

          {/* Column B: Detail Inspection Card (2/5 columns on desktop) */}
          <div className="lg:col-span-2 flex flex-col">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedSpot.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35 }}
                className="w-full h-full rounded-2xl overflow-hidden bg-neutral-900 border border-stone-800 flex flex-col justify-between"
              >
                {/* Photo Header */}
                <div className="relative h-48 sm:h-52 w-full flex-shrink-0 bg-neutral-950">
                  <img
                    src={selectedSpot.image}
                    alt={selectedSpot.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover filter brightness-70"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-neutral-900/10 to-transparent" />
                  
                  {/* Floating category & rating pill overlays */}
                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className="text-[9px] font-mono font-bold text-black bg-amber-500 px-3.5 py-1 rounded tracking-widest uppercase">
                      {selectedSpot.category}
                    </span>
                    <span className="text-[9.5px] font-mono font-black text-amber-300 bg-neutral-950/80 border border-stone-800 px-2.5 py-1 rounded">
                      {selectedSpot.rating}
                    </span>
                  </div>
                </div>

                {/* Body details content */}
                <div className="p-6 flex-grow flex flex-col gap-4">
                  <div>
                    <h3 className="text-xl font-serif text-white tracking-[0.05em] mt-0.5 leading-snug">
                      {selectedSpot.name}
                    </h3>
                    <p className="text-stone-300 text-xs font-light tracking-wide leading-relaxed mt-2.5">
                      {selectedSpot.description}
                    </p>
                  </div>

                  {/* Curated Generational Secret Tip segment */}
                  <div className="relative bg-neutral-950 border border-amber-500/15 p-4 rounded-lg mt-1 group">
                    {/* Glowing sparkle icon */}
                    <div className="absolute -top-2.5 -left-2.5 w-6 h-6 rounded-full bg-amber-500/10 border border-amber-500/25 flex items-center justify-center text-amber-400">
                      <Sparkles className="h-3.5 w-3.5" />
                    </div>
                    
                    <h4 className="text-[10px] font-mono tracking-[0.15em] text-amber-400 uppercase mb-2 font-bold pl-2">
                      GENERATIONAL SECRET TIP
                    </h4>
                    <p className="text-stone-300 text-xs font-light italic leading-relaxed tracking-wide pl-2 select-text">
                      &ldquo;{selectedSpot.secretTip}&rdquo;
                    </p>
                  </div>
                </div>

                {/* Footer buttons */}
                <div className="p-5 pt-0 border-t border-stone-800/40 bg-neutral-950/20 flex gap-2">
                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent(selectedSpot.name + ' Kochi')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-grow flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-lg border border-stone-850 hover:border-amber-500/50 hover:bg-neutral-950 text-stone-300 hover:text-white text-[10px] font-mono tracking-[0.15em] uppercase transition-colors"
                  >
                    DIRECTIONS <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
