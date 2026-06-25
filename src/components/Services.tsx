import React from 'react';
import { motion } from 'motion/react';
import { Award, ShieldCheck, Ship, Scale, Smile, ChevronRight } from 'lucide-react';
import { SERVICES } from '../data';

interface ServicesProps {
  cargoImg: string;
  onRequestQuote: () => void;
}

export default function Services({ cargoImg, onRequestQuote }: ServicesProps) {
  // Map icons to services
  const getServiceIcon = (title: string) => {
    switch (title) {
      case 'Quality Assurance':
        return <Award className="w-6 h-6 text-brand-gold-light" />;
      case 'Global Logistics':
        return <Ship className="w-6 h-6 text-teal-400" />;
      case 'Customs Support':
        return <Scale className="w-6 h-6 text-blue-400" />;
      case 'Customer Satisfaction':
        return <Smile className="w-6 h-6 text-emerald-400" />;
      default:
        return <ShieldCheck className="w-6 h-6 text-stone-200" />;
    }
  };

  return (
    <section id="services" className="relative py-28 bg-brand-primary text-white overflow-hidden">
      {/* Background Image with elegant dark green overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="./ship.jpg"
          alt="Cargo vessel"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover  scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-primary via-brand-primary/70 to-brand-primary/55" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Block */}
          <div className="lg:col-span-5 flex flex-col items-start text-left">
            <span className="font-sans font-extrabold text-xs tracking-widest text-brand-gold uppercase mb-2">
              Our Services
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight leading-tight">
              Reliable Export Services<br />You Can Count On
            </h2>
            <div className="w-16 h-1 bg-brand-emerald rounded-full mt-4 mb-6" />
            
            <p className="font-sans text-stone-300 text-base sm:text-lg leading-relaxed mb-8">
              We ensure quality, compliance, and on-time delivery to connect Ethiopian excellence with the world. From the farmlands to international ocean ports and airspace, our services are structured to guarantee absolute reliability.
            </p>

            <button
              id="services-quote-btn"
              onClick={onRequestQuote}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-brand-emerald hover:bg-white hover:text-brand-primary text-white font-sans font-bold text-sm tracking-wide shadow-lg transition-all duration-300 group"
            >
              Our Services
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Right Services List */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {SERVICES.map((service, idx) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white/10 backdrop-blur-sm border border-white/10 hover:border-white/25 hover:bg-white/15 rounded-2xl p-6 transition-all duration-300 flex flex-col items-start text-left"
              >
                {/* Icon wrapper */}
                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mb-5 border border-white/5 shadow-inner">
                  {getServiceIcon(service.title)}
                </div>

                {/* Title */}
                <h3 className="font-display font-bold text-base text-white mb-2">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="font-sans text-xs text-stone-300 leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
