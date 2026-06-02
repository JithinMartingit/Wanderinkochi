import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowRight, X, Heart, MessageSquare, BarChart3, ShieldCheck } from 'lucide-react';
import { ContentPillar } from '../types';
import { CONTENT_PILLARS } from '../data';

export default function Pillars() {
  const [selectedPillar, setSelectedPillar] = useState<ContentPillar | null>(null);

  return (
    <section id="content-pillars-section" className="w-full bg-neutral-950 px-6 py-16 md:px-12 border-b border-stone-900">
      <div className="max-w-7xl mx-auto">
        {/* Title Block */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12">
          <div className="flex flex-col text-left">
            <span className="text-amber-500 font-mono text-[10px] tracking-[0.4em] uppercase font-bold">
              THE STORY STRUCTURE
            </span>
            <h2 className="text-3xl md:text-4xl font-serif text-white tracking-[0.06em] font-light mt-1">
              Curated Content Pillars
            </h2>
            <p className="text-stone-400 text-xs md:text-sm font-light mt-2 max-w-xl">
              Authentic stories cropped to precise aspect ratios, driving valuable connections between forward-thinking global brands and conscious consumers.
            </p>
          </div>
          <span className="text-stone-500 text-[10px] sm:text-xs font-mono tracking-widest uppercase mt-4 md:mt-0 select-none">
            3 Core Portfolios • Verified Stats
          </span>
        </div>

        {/* Responsive Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {CONTENT_PILLARS.map((pillar) => (
            <div
              key={pillar.id}
              onClick={() => setSelectedPillar(pillar)}
              className="group relative h-[480px] rounded-xl overflow-hidden border border-stone-900 bg-neutral-900/40 hover:border-amber-500/45 duration-500 transition-all cursor-pointer flex flex-col justify-end"
            >
              {/* Pillar Image Background with slow Zoom Hover */}
              <div className="absolute inset-0 z-0">
                <img
                  src={pillar.image}
                  alt={pillar.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 duration-700 transition-transform filter brightness-75 contrast-[1.05] grayscale-[15%] group-hover:grayscale-0 group-hover:brightness-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/65 to-transparent" />
                <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/60 to-transparent" />
              </div>

              {/* Tag indicator on top right */}
              <div className="absolute top-5 right-5 z-10">
                <span className="text-[9px] font-mono font-bold text-amber-400 bg-neutral-950/70 border border-amber-500/30 px-2.5 py-0.5 rounded tracking-widest uppercase">
                  {pillar.category}
                </span>
              </div>

              {/* Bottom Card Copy content */}
              <div className="relative z-10 p-6 flex flex-col gap-3">
                <div className="flex flex-col">
                  <span className="text-[10px] font-mono tracking-[0.2em] text-stone-400 uppercase">
                    {pillar.subtitle}
                  </span>
                  <h3 className="text-2xl font-serif text-white tracking-[0.05em] mt-1 group-hover:text-amber-300 transition-colors">
                    {pillar.title}
                  </h3>
                </div>

                <p className="text-stone-300 text-xs font-light line-clamp-3 leading-relaxed tracking-wide">
                  {pillar.description}
                </p>

                {/* Micro metrics */}
                <div className="flex items-center justify-between mt-3 pt-3 border-t border-stone-800/40 text-[10px] font-mono text-stone-400">
                  <span className="flex items-center gap-1.5 text-amber-400 font-semibold">
                    <BarChart3 className="h-3 w-3" /> {pillar.stats}
                  </span>
                  <span className="flex items-center gap-1 hover:text-stone-200 transition-all group-hover:translate-x-1 duration-200 uppercase tracking-widest font-bold">
                    Case Study <ArrowRight className="h-3 w-3" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 6. High-Contrast Side Modal Drawer for Case details */}
      <AnimatePresence>
        {selectedPillar && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex justify-end bg-black/80 backdrop-blur-md"
          >
            {/* Click backdrop to close */}
            <div className="absolute inset-0 cursor-zoom-out" onClick={() => setSelectedPillar(null)} />

            {/* Content Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 220 }}
              className="relative w-full max-w-2xl h-full bg-neutral-900 border-l border-stone-800 z-10 overflow-y-auto flex flex-col"
            >
              {/* Header Image Header banner */}
              <div className="relative h-64 sm:h-80 w-full flex-shrink-0">
                <img
                  src={selectedPillar.image}
                  alt={selectedPillar.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover filter brightness-50"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-neutral-900/10 to-transparent" />
                <button
                  onClick={() => setSelectedPillar(null)}
                  className="absolute top-6 right-6 p-2 rounded-full bg-black/60 hover:bg-amber-500 hover:text-black border border-stone-800 text-stone-200 hover:scale-105 duration-200 transition-all cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>

                <div className="absolute bottom-6 left-6 right-6 flex flex-col">
                  <span className="text-amber-400 font-mono text-[10px] tracking-[0.3em] uppercase font-bold">
                    {selectedPillar.category}
                  </span>
                  <h2 className="text-3xl font-serif text-white tracking-[0.06em] mt-1 leading-tight">
                    {selectedPillar.title}
                  </h2>
                </div>
              </div>

              {/* Scrollable details body */}
              <div className="p-6 sm:p-8 flex flex-col gap-6">
                <div>
                  <h4 className="text-[10px] font-mono tracking-[0.2em] text-neutral-400 uppercase mb-2">
                    SCOPE SUMMARY
                  </h4>
                  <p className="text-stone-300 font-light text-sm leading-relaxed tracking-wide">
                    {selectedPillar.description}
                  </p>
                </div>

                {/* Core metrics and reaches */}
                <div className="bg-neutral-950 p-4 rounded-lg border border-stone-850 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
                      <BarChart3 className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-stone-200 text-xs font-bold tracking-wide">Audience Metrics</h4>
                      <p className="text-stone-400 text-xs font-mono">{selectedPillar.stats}</p>
                    </div>
                  </div>
                  <span className="px-3 py-1 text-[9px] font-mono text-emerald-400 bg-emerald-950/40 border border-emerald-500/20 rounded-full font-semibold uppercase tracking-wider flex items-center gap-1">
                    <ShieldCheck className="h-3 w-3" /> VERIFIED
                  </span>
                </div>

                {/* Editorial Details bullet points */}
                <div className="flex flex-col gap-3">
                  <h4 className="text-[10px] font-mono tracking-[0.15em] text-neutral-400 uppercase">
                    JOURNAL SPOTLIGHTS
                  </h4>
                  <ul className="flex flex-col gap-3.5">
                    {selectedPillar.details.map((detail, idx) => (
                      <li key={idx} className="flex gap-3 text-stone-300 font-light text-xs sm:text-sm leading-relaxed tracking-wide">
                        <span className="text-amber-500 font-mono text-xs font-semibold mt-0.5">
                          0{idx + 1}.
                        </span>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Verified Collaborating Brands */}
                <div className="pt-4 border-t border-stone-800 flex flex-col gap-3">
                  <h4 className="text-[10px] font-mono tracking-[0.15em] text-neutral-400 uppercase">
                    PAST OR DISCUSSING BRANDS
                  </h4>
                  <div className="flex flex-wrap gap-2.5">
                    {selectedPillar.brands.map((brand) => (
                      <span
                        key={brand}
                        className="text-amber-400 font-semibold font-mono tracking-wide text-[10px] sm:text-[11px] bg-neutral-950 px-3.5 py-1.5 rounded-full border border-stone-800"
                      >
                        {brand}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-6">
                  <a
                    href="#contact-form-section"
                    onClick={() => setSelectedPillar(null)}
                    className="w-full flex items-center justify-center gap-2 py-3 px-6 rounded-lg bg-amber-500 hover:bg-amber-400 text-black text-xs font-mono font-bold tracking-[0.15em] uppercase transition-all duration-300 shadow-md cursor-pointer"
                  >
                    PROPOSE A SIMILAR CAMPAIGN
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
