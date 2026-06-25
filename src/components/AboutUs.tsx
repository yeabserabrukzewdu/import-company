import React from 'react';
import { motion } from 'motion/react';
import { Globe2, ShieldCheck, CalendarRange, ArrowRight, Award, Landmark } from 'lucide-react';
import { STATS } from '../data';

interface AboutUsProps {
  onRequestQuote: () => void;
}

export default function AboutUs({ onRequestQuote }: AboutUsProps) {
  // Map icons to the stat items dynamically
  const getIcon = (id: string) => {
    switch (id) {
      case 'countries':
        return <Globe2 className="w-8 h-8 text-brand-emerald" />;
      case 'quality':
        return <ShieldCheck className="w-8 h-8 text-brand-gold" />;
      case 'experience':
        return <CalendarRange className="w-8 h-8 text-emerald-700" />;
      default:
        return <Award className="w-8 h-8 text-stone-600" />;
    }
  };

  return (
    <section id="about" className="py-24 bg-stone-100/50 border-y border-stone-200/50 relative overflow-hidden">
      {/* Decorative vectors */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-brand-emerald/5 rounded-full blur-3xl pointer-events-none -translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-5 flex flex-col items-start text-left">
            <span className="font-sans font-extrabold text-xs tracking-widest text-brand-emerald uppercase mb-2">
              About Us
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-brand-primary tracking-tight leading-tight">
              Building Bridges,<br />Delivering Excellence
            </h2>
            <div className="w-16 h-1 bg-brand-gold rounded-full mt-4 mb-6" />
            
            <p className="font-sans text-stone-600 text-base sm:text-lg leading-relaxed mb-6">
              We are a trusted Ethiopian export company specialized in the procurement and global distribution of premium coffee beans, organic livestock, and freshly harvested fruits. Under the leadership of Amin Abdulkadir Hassen, we connect the rich soils and vibrant agricultural assets of Ethiopia with demanding markets across the globe.
            </p>

            <p className="font-sans text-stone-500 text-sm sm:text-base leading-relaxed mb-8">
              By prioritizing direct sourcing, sustainable farming cooperations, and state-of-the-art cold logistics, we assure absolute traceability and premium grades. We believe in mutual growth, fair trade with our farming partners, and uncompromising excellence in compliance with international export standards.
            </p>

            <div className="flex flex-wrap gap-4">
              <button
                id="about-quote-btn"
                onClick={onRequestQuote}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-emerald hover:bg-brand-primary text-white font-sans font-bold text-sm tracking-wide shadow-md transition-all duration-300 group"
              >
                Learn More About Us
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* Right Cards/Stats Column */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-3 gap-6">
            {STATS.map((stat, idx) => (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="bg-white rounded-2xl p-6 shadow-md border border-stone-200/60 hover:shadow-xl hover:border-brand-emerald/30 transition-all duration-300 flex flex-col items-start text-left group"
              >
                {/* Icon Wrapper */}
                <div className="w-16 h-16 rounded-2xl bg-stone-50 border border-stone-100 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-sm">
                  {getIcon(stat.id)}
                </div>

                {/* Stat value */}
                <span className="font-display font-extrabold text-4xl sm:text-5xl text-brand-primary tracking-tight leading-none mb-2">
                  {stat.value}
                </span>

                {/* Stat Label */}
                <span className="font-sans font-bold text-sm text-stone-800 tracking-wide uppercase mb-3">
                  {stat.label}
                </span>

                {/* Description */}
                <p className="font-sans text-xs text-stone-500 leading-relaxed mt-auto">
                  {stat.description}
                </p>
              </motion.div>
            ))}

            {/* Extra trust elements card spanning full width on md screen */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.45 }}
              className="md:col-span-3 bg-brand-primary text-white rounded-2xl p-6 shadow-md border border-stone-800 flex flex-col sm:flex-row sm:items-center justify-between gap-6"
            >
              <div className="flex items-center gap-4 text-left">
                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                  <Landmark className="w-6 h-6 text-brand-gold-light" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-base">Certified Government Exporter</h4>
                  <p className="font-sans text-xs text-stone-300">Fully licensed by the Ministry of Trade & Industry of Ethiopia.</p>
                </div>
              </div>
              <div className="flex gap-2 shrink-0">
                <span className="px-3 py-1 rounded-full bg-white/10 border border-white/10 text-[10px] font-mono tracking-widest uppercase">
                  QS-9000
                </span>
                <span className="px-3 py-1 rounded-full bg-white/10 border border-white/10 text-[10px] font-mono tracking-widest uppercase">
                  Phytosanitary Cert
                </span>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
