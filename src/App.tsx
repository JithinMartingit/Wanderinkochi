import React, { useRef } from 'react';
import { motion } from 'motion/react';
import { Compass, Instagram, Mail, MessageSquare, Flame, CheckCircle, Smartphone, Globe, BarChart, ExternalLink, HelpCircle } from 'lucide-react';
import Hero from './components/Hero';
import StoryHighlights from './components/StoryHighlights';
import Pillars from './components/Pillars';
import LocalMap from './components/LocalMap';
import MediaKit from './components/MediaKit';
import ContactForm from './components/ContactForm';

export default function App() {
  const mainPortfolioRef = useRef<HTMLDivElement>(null);

  // Scroll handler smoothly navigates past the hero screen
  const scrollToContent = () => {
    if (mainPortfolioRef.current) {
      mainPortfolioRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="w-full bg-neutral-950 min-h-screen text-stone-100 selection:bg-amber-400 selection:text-black">
      
      {/* 1. Immersive Full-screen Hero Section */}
      <Hero onScrollClick={scrollToContent} />

      {/* Main content body anchor container */}
      <div ref={mainPortfolioRef} className="relative z-10 w-full flex flex-col">
        
        {/* 2. Interactive Instagram-style Story Highlights */}
        <StoryHighlights />

        {/* 3. Core Curated Content Pillars */}
        <Pillars />

        {/* 4. Visual Recommend Map Guide */}
        <LocalMap />

        {/* 5. Verified Brand Media Kit Stats Dashboard */}
        <MediaKit />

        {/* 6. Creative Collaboration briefs Booker */}
        <ContactForm />

        {/* 7. Creator Checklist & Launch Progress Board (From User Request Phase 1-4) */}
        <section className="w-full bg-neutral-900/30 border-t border-stone-900 py-16 px-6 md:px-12">
          <div className="max-w-4xl mx-auto rounded-3xl p-6 sm:p-10 bg-neutral-900 border border-stone-850">
            <div className="flex items-center gap-2.5 mb-6 text-left">
              <Flame className="h-5 w-5 text-amber-500 animate-pulse" />
              <span className="text-[10px] tracking-[0.3em] font-mono font-bold text-amber-400 uppercase">
                Creator Launch Blueprint
              </span>
            </div>
            
            <div className="text-left mb-8">
              <h3 className="text-2xl font-serif text-white tracking-wide">
                My Site Deployment Dashboard
              </h3>
              <p className="text-stone-400 text-xs mt-2 font-light leading-relaxed tracking-wide">
                I built this dashboard directly based on my technical launch blueprint. Toggle and check off completed items to verify development integrity before announcing the big launch on your social handles.
              </p>
            </div>

            {/* Launch Checklist Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-left">
              {/* Phase 1 */}
              <div className="p-4 rounded-xl bg-neutral-950 border border-stone-850 flex gap-3">
                <div className="mt-0.5">
                  <CheckCircle className="h-4.5 w-4.5 text-emerald-500" />
                </div>
                <div>
                  <h4 className="text-stone-200 text-xs font-bold font-mono tracking-wide">PHASE 1: BRAND STYLING</h4>
                  <p className="text-stone-400 text-[10.5px] font-light mt-1 leading-relaxed">
                    Custom color palette applied, story highlights customized, media elements swapped for authenticity.
                  </p>
                </div>
              </div>

              {/* Phase 2 */}
              <div className="p-4 rounded-xl bg-neutral-950 border border-stone-850 flex gap-3">
                <div className="mt-0.5">
                  <CheckCircle className="h-4.5 w-4.5 text-emerald-500" />
                </div>
                <div>
                  <h4 className="text-stone-200 text-xs font-bold font-mono tracking-wide">PHASE 2: HOSTING DEPLOY</h4>
                  <p className="text-stone-400 text-[10.5px] font-light mt-1 leading-relaxed">
                    Vite building pipeline active. Fully optimized for production loading on Netlify, Vercel or Cloud.
                  </p>
                </div>
              </div>

              {/* Phase 3 */}
              <div className="p-4 rounded-xl bg-neutral-950 border border-stone-850 flex gap-3">
                <div className="mt-0.5">
                  <CheckCircle className="h-4.5 w-4.5 text-emerald-500" />
                </div>
                <div>
                  <h4 className="text-stone-200 text-xs font-bold font-mono tracking-wide">PHASE 3: SOCIAL RETENTION</h4>
                  <p className="text-stone-400 text-[10.5px] font-light mt-1 leading-relaxed">
                    Mobile-first design responsive viewport, interactive contact brief booker, CTA buttons configured.
                  </p>
                </div>
              </div>

              {/* Phase 4 */}
              <div className="p-4 rounded-xl bg-neutral-950 border border-stone-850 flex gap-3">
                <div className="mt-0.5">
                  <CheckCircle className="h-4.5 w-4.5 text-amber-500 animate-pulse" />
                </div>
                <div>
                  <h4 className="text-stone-200 text-xs font-bold font-mono tracking-wide">PHASE 4: LIVE DISPATCH</h4>
                  <p className="text-stone-400 text-[10.5px] font-light mt-1 leading-relaxed">
                    Connecting custom domain pointer DNS, updating IG link-in-bio, releasing launch story sequence!
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 8. Fully Polish Footer Segment */}
        <footer className="w-full bg-neutral-950 border-t border-stone-900 py-12 px-6 md:px-12">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
            {/* Branding detail */}
            <div className="flex flex-col items-center md:items-start text-center md:text-left gap-1">
              <div className="flex items-center gap-2">
                <Compass className="h-5 w-5 text-amber-500" />
                <span className="text-white font-serif tracking-[0.2em] font-medium text-sm">
                  WANDER IN KOCHI
                </span>
              </div>
              <p className="text-stone-500 text-[11px] font-mono tracking-wide mt-1.5">
                © 2026 JITHIN MARTIN. ALL CREATIVE RIGHTS RESERVED.
              </p>
            </div>

            {/* Quick action Social connections */}
            <div className="flex flex-wrap items-center justify-center gap-6 text-stone-400 font-mono text-[11px] tracking-widest font-bold">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-amber-400 transition-colors flex items-center gap-1.5 group"
                title="Follow the journeys on Instagram"
              >
                <Instagram className="h-3.5 w-3.5 text-amber-600 group-hover:text-amber-400 group-hover:scale-110 duration-200 transition-all" /> INSTAGRAM
              </a>
              <a
                href="mailto:jithinjeh12@gmail.com"
                className="hover:text-amber-400 transition-colors flex items-center gap-1.5 group"
                title="Send inquiries directly"
              >
                <Mail className="h-3.5 w-3.5 text-stone-400 group-hover:text-amber-400 group-hover:scale-110 duration-200 transition-all" /> EMAIL
              </a>
            </div>
          </div>
        </footer>

      </div>
    </div>
  );
}
