import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight, Play, Pause, Compass, ArrowUpRight } from 'lucide-react';
import { StoryHighlight } from '../types';
import { STORY_HIGHLIGHTS } from '../data';

export default function StoryHighlights() {
  const [activeStory, setActiveStory] = useState<StoryHighlight | null>(null);
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);

  // Auto-advance logic
  useEffect(() => {
    if (!activeStory || !isPlaying) return;

    const intervalTime = 50; // trigger progress ticks
    const duration = activeStory.durationMs || 5000;
    const ticksNeeded = duration / intervalTime;
    const stepSize = 100 / ticksNeeded;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          // Go to next slide
          if (currentSlideIndex < activeStory.slides.length - 1) {
            setCurrentSlideIndex((idx) => idx + 1);
            return 0; // reset progress
          } else {
            // Close stories
            setActiveStory(null);
            return 0;
          }
        }
        return prev + stepSize;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [activeStory, isPlaying, currentSlideIndex]);

  const handleNextSlide = () => {
    if (!activeStory) return;
    if (currentSlideIndex < activeStory.slides.length - 1) {
      setCurrentSlideIndex((idx) => idx + 1);
      setProgress(0);
    } else {
      setActiveStory(null);
    }
  };

  const handlePrevSlide = () => {
    if (!activeStory) return;
    if (currentSlideIndex > 0) {
      setCurrentSlideIndex((idx) => idx - 1);
      setProgress(0);
    } else {
      setCurrentSlideIndex(0);
      setProgress(0);
    }
  };

  const startStory = (story: StoryHighlight) => {
    setActiveStory(story);
    setCurrentSlideIndex(0);
    setProgress(0);
    setIsPlaying(true);
  };

  return (
    <div className="w-full bg-neutral-950 px-6 py-12 md:px-12 border-b border-stone-900">
      <div className="max-w-7xl mx-auto">
        {/* Header Title */}
        <div className="flex flex-col mb-8 text-left">
          <span className="text-amber-500 font-mono text-[10px] tracking-[0.4em] uppercase font-bold">
            INSTAGRAM CHRONICLES
          </span>
          <h2 className="text-2xl md:text-3xl font-serif text-white tracking-[0.08em] font-light mt-1">
            Story Highlights
          </h2>
          <p className="text-stone-400 text-xs md:text-sm font-light mt-2 max-w-xl">
            Click to view vertical immersive travel digests as featured on Jithin Martin&apos;s social link-in-bio handles.
          </p>
        </div>

        {/* Circular Dial Grid */}
        <div className="flex items-center gap-6 md:gap-8 overflow-x-auto pb-4 pt-2 no-scrollbar scroll-smooth">
          {STORY_HIGHLIGHTS.map((story) => (
            <button
              key={story.id}
              onClick={() => startStory(story)}
              className="flex flex-col items-center flex-shrink-0 group focus:outline-none cursor-pointer"
            >
              {/* Outer double gold/amber glowing ring */}
              <div className="relative p-[3px] rounded-full border-2 border-dashed border-amber-500/40 group-hover:border-amber-400 group-hover:scale-105 duration-300 transition-all">
                <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden border border-neutral-950">
                  <img
                    src={story.coverImage}
                    alt={story.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:rotate-3 group-hover:scale-110 duration-500 transition-all filter brightness-90 group-hover:brightness-100"
                  />
                  <div className="absolute inset-0 bg-neutral-950/20 group-hover:bg-transparent transition-colors" />
                </div>
                {/* Glowing neon accent dot */}
                <div className="absolute -bottom-0.5 right-1.5 w-3.5 h-3.5 bg-amber-500 rounded-full border-2 border-neutral-950 flex items-center justify-center">
                  <Play className="h-1.5 w-1.5 text-black fill-black ml-0.5" />
                </div>
              </div>

              {/* Title label */}
              <span className="text-[11px] sm:text-xs text-stone-300 group-hover:text-amber-400 duration-300 transition-colors font-mono tracking-[0.08em] font-medium mt-3">
                {story.title}
              </span>
              <span className="text-[9px] text-stone-500 tracking-[0.05em] font-sans">
                {story.category}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* 5. Mobile Video Overlay Portal / Presentation View */}
      <AnimatePresence>
        {activeStory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md px-4 py-6"
          >
            {/* Standard Backdrop Click to Close */}
            <div 
              className="absolute inset-0" 
              onClick={() => setActiveStory(null)} 
            />

            {/* Simulated Smartphone Screen framing container */}
            <motion.div
              initial={{ scale: 0.93, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.93, y: 15 }}
              transition={{ type: 'spring', damping: 25, stiffness: 350 }}
              className="relative w-full max-w-[420px] aspect-[9/16] bg-neutral-900 rounded-2xl overflow-hidden shadow-2xl border border-stone-800 z-10 flex flex-col justify-between"
            >
              {/* Image background block */}
              <div className="absolute inset-0 z-0">
                <img
                  src={activeStory.slides[currentSlideIndex].image}
                  alt={activeStory.slides[currentSlideIndex].title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover filter brightness-85"
                />
                {/* Shadow overlays to guarantee readability of words */}
                <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/80 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-black/95 via-black/70 to-transparent" />
              </div>

              {/* Slide Timeline Bars (Header) */}
              <div className="relative z-10 p-3 flex flex-col gap-2">
                {/* Top bar indicators */}
                <div className="flex gap-1.5 w-full">
                  {activeStory.slides.map((_, idx) => (
                    <div 
                      key={idx} 
                      className="h-1 flex-grow rounded-full bg-neutral-700/50 overflow-hidden"
                    >
                      <div
                        className="h-full bg-amber-400 rounded-full transition-all duration-75"
                        style={{
                          width: `${
                            idx < currentSlideIndex 
                              ? 100 
                              : idx === currentSlideIndex 
                                ? progress 
                                : 0
                          }%`
                        }}
                      />
                    </div>
                  ))}
                </div>

                {/* Profile credentials & Play/Pause & Close buttons */}
                <div className="flex justify-between items-center px-1">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full border border-amber-500 overflow-hidden p-[1px]">
                      <div className="w-full h-full rounded-full bg-neutral-800 flex items-center justify-center text-xs font-bold text-amber-400">
                        JM
                      </div>
                    </div>
                    <div>
                      <h4 className="text-[11px] font-bold text-stone-100 tracking-[0.1em] uppercase">
                        Jithin Martin
                      </h4>
                      <p className="text-[9px] text-stone-400 font-mono tracking-wide">
                        {activeStory.title} • {currentSlideIndex + 1}/{activeStory.slides.length}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <button
                      onClick={() => setIsPlaying(!isPlaying)}
                      className="p-1 px-1.5 rounded-md hover:bg-white/10 text-stone-300 hover:text-white transition-colors cursor-pointer"
                      title={isPlaying ? "Pause autoplay" : "Play autoplay"}
                    >
                      {isPlaying ? (
                        <Pause className="h-4.5 w-4.5 fill-current" />
                      ) : (
                        <Play className="h-4.5 w-4.5 fill-current" />
                      )}
                    </button>
                    <button
                      onClick={() => setActiveStory(null)}
                      className="p-1 rounded-md hover:bg-white/10 text-stone-300 hover:text-white transition-colors cursor-pointer"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Left/Right Tap Zones for quick navigation */}
              <div className="absolute inset-y-16 inset-x-0 z-10 flex">
                <button 
                  onClick={handlePrevSlide}
                  className="w-1/3 h-full cursor-west-resize focus:outline-none"
                  title="Previous slide"
                />
                <button 
                  onClick={handleNextSlide}
                  className="w-2/3 h-full cursor-east-resize focus:outline-none"
                  title="Next slide"
                />
              </div>

              {/* Navigation Arrows for desktop clear visibility */}
              <div className="absolute inset-y-0 -left-14 hidden md:flex items-center z-10">
                <button
                  onClick={handlePrevSlide}
                  disabled={currentSlideIndex === 0}
                  className="p-2.5 rounded-full bg-neutral-900/80 hover:bg-neutral-850 hover:scale-105 transition-all text-amber-400 border border-stone-800/80 disabled:opacity-30 disabled:scale-100 cursor-pointer"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
              </div>
              <div className="absolute inset-y-0 -right-14 hidden md:flex items-center z-10">
                <button
                  onClick={handleNextSlide}
                  className="p-2.5 rounded-full bg-neutral-900/80 hover:bg-neutral-850 hover:scale-105 transition-all text-amber-400 border border-stone-800/80 cursor-pointer"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              {/* Slide Content Details (Footer) */}
              <div className="relative z-20 p-5 pt-8 bg-gradient-to-t from-neutral-950 via-neutral-950/90 to-transparent flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  {/* Category label */}
                  <span className="text-[10px] tracking-[0.25em] font-mono font-bold text-amber-400 uppercase">
                    {activeStory.category}
                  </span>
                  <h3 className="text-xl font-serif text-white tracking-[0.05em] leading-snug">
                    {activeStory.slides[currentSlideIndex].title}
                  </h3>
                  <p className="text-stone-300 text-xs font-light leading-relaxed tracking-wide">
                    {activeStory.slides[currentSlideIndex].description}
                  </p>
                </div>

                {/* Subtag pills */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {activeStory.slides[currentSlideIndex].tags.map((tag) => (
                    <span 
                      key={tag} 
                      className="text-[9px] font-mono tracking-widest uppercase border border-stone-800 bg-neutral-900/60 px-2 py-0.5 rounded text-stone-400"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                {/* Simulated Link or IG Call To Action */}
                <div className="mt-2 border-t border-stone-900/60 pt-3 flex items-center justify-between text-stone-400 text-[10px]">
                  <span className="font-mono tracking-wider">SWIPE UP FOR COL-RATES</span>
                  <span className="flex items-center gap-1.5 font-bold text-amber-400 animate-pulse">
                    PARTNER NOW <ArrowUpRight className="h-3 w-3 stroke-[2.5]" />
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
