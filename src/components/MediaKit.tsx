import React from 'react';
import { motion } from 'motion/react';
import { Download, Users, TrendingUp, Sparkles, MessageSquare, Briefcase, BarChart4, ArrowDown, ExternalLink } from 'lucide-react';
import { MediaStat } from '../types';

export default function MediaKit() {
  const STATS: MediaStat[] = [
    {
      label: 'YOUTUBE & IG REACH',
      value: '280K+',
      change: '+14.2% MoM',
      icon: 'users',
    },
    {
      label: 'VLOG RETENTION RATE',
      value: '68.4%',
      change: 'Industry avg: 35%',
      icon: 'trending',
    },
    {
      label: 'MONTHLY VIDEO VIEWS',
      value: '420K+',
      change: '94% Full-Reel Watch',
      icon: 'sparkles',
    },
    {
      label: 'VERIFIED SPONSORS',
      value: '22+',
      change: 'Premium Travel Brands',
      icon: 'briefcase',
    },
  ];

  return (
    <section id="media-kit-section" className="w-full bg-neutral-950 px-6 py-16 md:px-12 border-b border-stone-900">
      <div className="max-w-7xl mx-auto">
        
        {/* Title Block */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12">
          <div className="flex flex-col text-left">
            <span className="text-amber-500 font-mono text-[10px] tracking-[0.4em] uppercase font-bold">
              PARTNERSHIP PORTAL
            </span>
            <h2 className="text-3xl md:text-4xl font-serif text-white tracking-[0.06em] font-light mt-1">
              Jithin&apos;s Creator Stats & Media Kit
            </h2>
            <p className="text-stone-400 text-xs md:text-sm font-light mt-2 max-w-xl">
              Authentic viewer metrics verified by Google & Meta Creator Analytics. Built specifically for luxury hospitality, eco-stays, and design labels looking to place integrated ads.
            </p>
          </div>
          <a
            href="#contact-form-section"
            className="flex items-center gap-2 text-amber-400 hover:text-amber-300 transition-colors font-mono tracking-widest text-[11px] font-bold mt-4 md:mt-0 uppercase border border-amber-500/30 rounded-full px-5 py-2 hover:bg-amber-500/5"
          >
            INQUIRE SPONSORSHIP <ArrowDown className="h-3.5 w-3.5 stroke-[2.5]" />
          </a>
        </div>

        {/* Brand Key Metrics Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-12">
          {STATS.map((stat, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-neutral-900 border border-stone-850 hover:border-amber-500/25 duration-300 transition-all flex flex-col justify-between"
            >
              <div className="flex justify-between items-start">
                <span className="text-[9px] font-mono tracking-[0.1em] text-stone-500 font-medium">
                  {stat.label}
                </span>
                {stat.icon === 'users' && <Users className="h-4.5 w-4.5 text-amber-500" />}
                {stat.icon === 'trending' && <TrendingUp className="h-4.5 w-4.5 text-emerald-400" />}
                {stat.icon === 'sparkles' && <Sparkles className="h-4.5 w-4.5 text-blue-400" />}
                {stat.icon === 'briefcase' && <Briefcase className="h-4.5 w-4.5 text-amber-500" />}
              </div>

              <div className="mt-5">
                <h3 className="text-2xl sm:text-3xl font-mono text-white font-semibold flex items-baseline">
                  {stat.value}
                </h3>
                <span className="text-[10px] font-mono text-emerald-500 mt-1 block">
                  {stat.change}
                </span>

              </div>
            </div>
          ))}
        </div>

        {/* Interactive Stats Charts row */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          
          {/* Column A: Monthly Impression Growth Trend (3/5 columns) */}
          <div className="lg:col-span-3 rounded-2xl bg-neutral-900/30 border border-stone-850 p-6 flex flex-col justify-between min-h-[340px]">
            <div>
              <span className="text-[9px] font-mono tracking-widest text-amber-400 font-bold uppercase">
                VLOG VIEWERSHIP SEGMENTS
              </span>
              <h3 className="text-xl font-serif text-white tracking-[0.05em] mt-1 leading-tight">
                Video Clicks & Watch Time Curve
              </h3>
              <p className="text-stone-400 text-xs font-light tracking-wide mt-1">
                Audience retention on Jithin Martin&apos;s cinematic travel episodes over the past 4 quarters.
              </p>
            </div>

            {/* Custom Responsive SVG Line Chart representing growth */}
            <div className="h-48 w-full flex items-end mt-4 relative">
              <svg 
                viewBox="0 0 500 150" 
                className="w-full h-full text-amber-500 stroke-current fill-none overflow-visible"
                strokeWidth="2.5"
                strokeLinecap="round"
              >
                {/* Horizontal mesh backing guides */}
                <line x1="0" y1="20" x2="500" y2="20" stroke="#1c1917" strokeWidth="1" strokeDasharray="3 3" />
                <line x1="0" y1="65" x2="500" y2="65" stroke="#1c1917" strokeWidth="1" strokeDasharray="3 3" />
                <line x1="0" y1="110" x2="500" y2="110" stroke="#1c1917" strokeWidth="1" strokeDasharray="3 3" />
                <line x1="0" y1="145" x2="500" y2="145" stroke="#292524" strokeWidth="1" />

                {/* Vertical guides corresponding to Q1-Q4 */}
                <line x1="5" y1="0" x2="5" y2="145" stroke="#1c1917" />
                <line x1="125" y1="0" x2="125" y2="145" stroke="#1c1917" />
                <line x1="250" y1="0" x2="250" y2="145" stroke="#1c1917" />
                <line x1="375" y1="0" x2="375" y2="145" stroke="#1c1917" />
                <line x1="495" y1="0" x2="495" y2="145" stroke="#1c1917" />

                {/* Filled mountain gradient mask underneath growth line */}
                <path
                  d="M 5,145 Q 125,95 250,75 T 375,35 T 495,15 L 495,145 Z"
                  className="fill-amber-500/5 stroke-none"
                />

                {/* Spline trace line showing progress */}
                <path 
                  d="M 5,145 Q 125,95 250,75 T 375,35 T 495,15" 
                  className="stroke-amber-500 drop-shadow-[0_4px_12px_rgba(245,158,11,0.3)]"
                />

                {/* Interaction Node circles represent summits */}
                <circle cx="5" cy="145" r="4" className="fill-black stroke-stone-500" />
                <circle cx="125" cy="95" r="4.5" className="fill-black stroke-stone-500 hover:scale-120 duration-100" />
                <circle cx="250" cy="75" r="4.5" className="fill-black stroke-stone-500 hover:scale-120 duration-100" />
                <circle cx="375" cy="35" r="4.5" className="fill-black stroke-stone-500 hover:scale-120 duration-100" />
                <circle cx="495" cy="15" r="5" className="fill-amber-400 stroke-black stroke-2" />

                {/* Floating tooltips */}
                <text x="135" y="85" fill="#f59e0b" fontSize="8" className="font-mono">82K (Q2)</text>
                <text x="260" y="65" fill="#f59e0b" fontSize="8" className="font-mono">145K (Q3)</text>
                <text x="385" y="25" fill="#f59e0b" fontSize="8" className="font-mono">280K (Q4)</text>
                <text x="440" y="28" fill="#ffffff" fontSize="9.5" className="font-mono font-bold">420K ACTIVE CURRENT</text>
              </svg>
            </div>

            {/* Labels under alignment */}
            <div className="flex justify-between items-center px-1 font-mono text-[9px] text-stone-500 mt-3 uppercase">
              <span>EST. START</span>
              <span>JUN &apos;25</span>
              <span>OCT &apos;25</span>
              <span>FEB &apos;26</span>
              <span>JUNE &apos;26 (LIVE)</span>
            </div>
          </div>

          {/* Column B: Demographic Splitting Details (2/5 columns) */}
          <div className="lg:col-span-2 rounded-2xl bg-neutral-900 border border-stone-850 p-6 flex flex-col justify-between min-h-[340px]">
            <div>
              <span className="text-[9px] font-mono tracking-widest text-[#a8a29e] font-bold uppercase">
                TARGET AUDIENCE
              </span>
              <h3 className="text-xl font-serif text-white tracking-[0.05em] mt-1 leading-tight">
                Regional Distribution
              </h3>
              <p className="text-stone-400 text-xs font-light tracking-wide mt-1">
                Verified locations where high-income organic travelers connect with my visual feeds.
              </p>
            </div>

            {/* Vertical stat columns comparing countries */}
            <div className="flex flex-col gap-3 my-4">
              {[
                { name: 'INDIA (KERALA, MUMBAI, BLR)', percent: 62, count: '173.6K' },
                { name: 'UNITED ARAB EMIRATES (DUBAI)', percent: 18, count: '50.4K' },
                { name: 'UNITED STATES & EUROPE', percent: 12, count: '33.6K' },
                { name: 'OTHERS (MIDDLE EAST/SINGAPORE)', percent: 8, count: '22.4K' }
              ].map((region, idx) => (
                <div key={idx} className="flex flex-col gap-1">
                  <div className="flex justify-between text-[10px] font-mono">
                    <span className="text-stone-300 font-bold">{region.name}</span>
                    <span className="text-amber-400 font-semibold">{region.count} ({region.percent}%)</span>
                  </div>
                  {/* Progress bars background */}
                  <div className="h-1.5 w-full bg-neutral-950 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-amber-500 rounded-full" 
                      style={{ width: `${region.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Simulated Digital PDF trigger kit */}
            <div className="border-t border-stone-850 pt-4 text-left">
              <button
                onClick={() => {
                  alert("Digital Media Kit v4.2 compiled. Loading and firing automatic browser direct download...");
                  const dummyData = "wander-in-kochi-verified-media-kit-2026";
                  const blob = new Blob([dummyData], { type: 'text/plain' });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = `Wander_In_Kochi_Media_Kit_2026.pdf`;
                  document.body.appendChild(a);
                  a.click();
                  document.body.removeChild(a);
                  URL.revokeObjectURL(url);
                }}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-neutral-950 hover:bg-neutral-900 border border-stone-800 text-stone-300 hover:text-amber-400 font-mono text-[10px] tracking-[0.2em] uppercase transition-colors duration-300 cursor-pointer"
              >
                DOWNLOAD PRESS FILE (PDF) <Download className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
