import React from 'react';
import { motion } from 'motion/react';
import { Coffee, ShieldCheck, Sprout, Apple, ArrowDown, Sparkles } from 'lucide-react';

interface HeroProps {
  onExploreCategory: (category: string) => void;
  onRequestQuote: () => void;
  coffeeImg: string;
  livestockImg: string;
  fruitsImg: string;
}

export default function Hero({ onExploreCategory, onRequestQuote, coffeeImg, livestockImg, fruitsImg }: HeroProps) {
  return (
    <section
      id="home"
      className="relative min-h-screen pt-24 pb-16 flex items-center overflow-hidden"
    >
      {/* Agricultural Landscape Background Image with high-quality overlays for maximum legibility */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <img
          src="./landing.jpg"
          alt="Ethiopian Agricultural Landscape"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover  object-center"
        />
       
        <div className="absolute inset-0 bg-gradient-to-r from-brand-primary via-brand-primary/70 to-brand-primary/55" />
      </div>

      {/* Decorative organic layout background elements */}
      <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-brand-emerald/5 rounded-full blur-3xl -z-10 pointer-events-none" />
      <div className="absolute -bottom-10 left-10 w-[300px] h-[300px] bg-brand-gold/5 rounded-full blur-2xl -z-10 pointer-events-none" />

      {/* Background Graphic resembling the Map of Ethiopia or curved waves */}
      <div className="absolute right-0 bottom-0 top-0 w-1/3 opacity-5 hidden lg:block pointer-events-none">
        <svg viewBox="0 0 100 100" className="w-full h-full fill-brand-primary">
          <path d="M50 0 C60 30, 40 60, 100 100 L100 0 Z" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Hero Texts Section */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            

            <div className="space-y-1 relative">
              <motion.span
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="font-script text-brand-gold text-4xl sm:text-5xl lg:text-6xl font-medium tracking-wide block"
              >
                From Ethiopia
              </motion.span>
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="font-display font-extrabold text-white tracking-tight text-5xl sm:text-7xl lg:text-8xl leading-[0.9] uppercase"
              >
                TO THE WORLD
              </motion.h1>
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="mt-6 font-sans text-stone-300 text-base sm:text-lg lg:text-xl leading-relaxed max-w-xl"
            >
              Exporting premium Ethiopian coffee, quality livestock, and fresh fruits with trust, quality, and commitment. Connecting rich local heritage with international excellence.
            </motion.p>

            {/* Category Quick Badges/Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <button
                onClick={() => onExploreCategory('coffee')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-stone-200 hover:border-brand-gold/50 shadow-sm hover:shadow-md hover:bg-brand-gold-light/20 transition-all duration-300 group"
              >
                <div className="w-8 h-8 rounded-lg bg-brand-gold/10 text-brand-gold flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Coffee className="w-4 h-4" />
                </div>
                <div className="flex flex-col items-start">
                  <span className="font-sans font-bold text-xs text-stone-800 leading-none">Coffee Export</span>
                </div>
              </button>

              <button
                onClick={() => onExploreCategory('livestock')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-stone-200 hover:border-brand-emerald/50 shadow-sm hover:shadow-md hover:bg-brand-emerald-light/20 transition-all duration-300 group"
              >
                <div className="w-8 h-8 rounded-lg bg-brand-emerald/10 text-brand-emerald flex items-center justify-center group-hover:scale-110 transition-transform">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div className="flex flex-col items-start">
                  <span className="font-sans font-bold text-xs text-stone-800 leading-none">Livestock Export</span>
                </div>
              </button>

              <button
                onClick={() => onExploreCategory('fruits')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-stone-200 hover:border-orange-200 hover:border-orange-400/50 shadow-sm hover:shadow-md hover:bg-orange-50 transition-all duration-300 group"
              >
                <div className="w-8 h-8 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Apple className="w-4 h-4" />
                </div>
                <div className="flex flex-col items-start">
                  <span className="font-sans font-bold text-xs text-stone-800 leading-none">Fruits Export</span>
                </div>
              </button>
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mt-8 flex flex-wrap gap-4 items-center"
            >
              <button
                onClick={onRequestQuote}
                className="px-8 py-4 rounded-xl bg-brand-emerald hover:bg-brand-primary text-white font-sans font-bold text-base tracking-wide shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5"
              >
                Request a Quote
              </button>
              <a
                href="#about"
                className="inline-flex items-center gap-2 px-6 py-4 rounded-xl bg-white border border-stone-200 hover:border-stone-300 font-sans font-bold text-stone-700 hover:text-brand-emerald shadow-sm transition-all"
              >
                Learn More
                <ArrowDown className="w-4 h-4 animate-bounce" />
              </a>
            </motion.div>
          </div>

          {/* Right Hero Graphic Section (Splitted Circles) */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="relative w-[300px] h-[300px] sm:w-[420px] sm:h-[420px] lg:w-[460px] lg:h-[460px]"
            >
              {/* Outer decorative glowing ring */}
              <div className="absolute inset-0 rounded-full border-2 border-stone-200/50 scale-105 pointer-events-none -z-10 animate-pulse" />
              <div className="absolute inset-0 rounded-full border border-dashed border-brand-emerald/10 scale-110 pointer-events-none -z-10" />

              {/* The main circular split layout container */}
              <div className="absolute inset-0 rounded-full border-8 border-white bg-stone-100 shadow-2xl overflow-hidden grid grid-cols-2 grid-rows-2 gap-1.5 p-1.5">
                
                {/* 1. TOP-LEFT WEDGE (Fruits Export) */}
                <div
                  className="col-span-1 row-span-1 rounded-tl-full overflow-hidden relative group cursor-pointer border-r border-b border-white/50"
                  onClick={() => onExploreCategory('fruits')}
                >
                  <img
                    src="./fruit.jpg"
                    alt="Ethiopian fruits"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-115 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                  <div className="absolute bottom-2 left-2 sm:bottom-4 sm:left-4 z-10">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-sm shadow text-[10px] font-bold text-stone-800 tracking-wide uppercase">
                      Fruits
                    </span>
                  </div>
                </div>

                {/* 2. TOP-RIGHT WEDGE (Coffee Export) */}
                <div
                  className="col-span-1 row-span-1 rounded-tr-full overflow-hidden relative group cursor-pointer border-l border-b border-white/50"
                  onClick={() => onExploreCategory('coffee')}
                >
                  <img
                    src="./Coffee.webp"
                    alt="Ethiopian coffee beans"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-115 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                  <div className="absolute bottom-2 right-2 sm:bottom-4 sm:right-4 z-10 text-right">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-sm shadow text-[10px] font-bold text-stone-800 tracking-wide uppercase">
                      Coffee
                    </span>
                  </div>
                </div>

                {/* 3. BOTTOM FULL WEDGE (Livestock Export) */}
                <div
                  className="col-span-2 row-span-1 rounded-b-full overflow-hidden relative group cursor-pointer border-t border-white"
                  onClick={() => onExploreCategory('livestock')}
                >
                  <img
                    src="./livestock.jpg"
                    alt="Ethiopian livestock"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-black/25 group-hover:bg-black/15 transition-colors" />
                  <div className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-10">
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-sm shadow-md text-[10px] sm:text-xs font-bold text-stone-800 tracking-wider uppercase">
                      Livestock Export
                    </span>
                  </div>
                </div>

              </div>

              {/* Central small gold badge holding core emblem */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-white border-4 border-brand-primary shadow-xl flex items-center justify-center z-20">
                <Sprout className="w-6 h-6 text-brand-emerald" />
              </div>

            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
