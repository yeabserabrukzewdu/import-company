import React from 'react';
import { Sprout, Mail, Phone, MapPin, Facebook, Linkedin, Instagram, Heart } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-brand-primary text-white pt-16 pb-8 border-t border-stone-800 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Core footer grids */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-stone-800">
          
          {/* Brand/About Col (4 cols) */}
          <div className="md:col-span-4 flex flex-col items-start text-left space-y-6">
            <a href="#home" onClick={(e) => handleLinkClick(e, '#home')} className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center border border-white/10">
                <Sprout className="w-6 h-6 text-brand-emerald" />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-sm tracking-wide uppercase leading-none">
                  Amin Abdulkadir Hassen
                </span>
                <span className="text-[9px] font-mono font-medium tracking-widest text-brand-gold uppercase mt-0.5">
                  Coffee, Livestock & Fruits Export
                </span>
              </div>
            </a>
            
            <p className="font-sans text-xs text-stone-300 leading-relaxed max-w-sm">
              Committed to delivering premium Ethiopian coffee, certified livestock, and fresh fruits to global markets. We guarantee absolute traceability, organic farming integrity, and professional compliance.
            </p>

            <div className="flex gap-2.5">
              <a href="#" className="w-8 h-8 rounded-lg bg-white/5 hover:bg-brand-emerald-light/25 border border-white/5 flex items-center justify-center text-stone-300 hover:text-white transition-all">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-lg bg-white/5 hover:bg-brand-emerald-light/25 border border-white/5 flex items-center justify-center text-stone-300 hover:text-white transition-all">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-lg bg-white/5 hover:bg-brand-emerald-light/25 border border-white/5 flex items-center justify-center text-stone-300 hover:text-white transition-all">
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links (2 cols) */}
          <div className="md:col-span-2 flex flex-col items-start text-left space-y-4">
            <h4 className="font-display font-bold text-xs uppercase tracking-widest text-brand-gold">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-xs text-stone-300 font-sans">
              <li>
                <a href="#home" onClick={(e) => handleLinkClick(e, '#home')} className="hover:text-brand-emerald transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" onClick={(e) => handleLinkClick(e, '#about')} className="hover:text-brand-emerald transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#products" onClick={(e) => handleLinkClick(e, '#products')} className="hover:text-brand-emerald transition-colors">
                  Our Products
                </a>
              </li>
              <li>
                <a href="#services" onClick={(e) => handleLinkClick(e, '#services')} className="hover:text-brand-emerald transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#contact" onClick={(e) => handleLinkClick(e, '#contact')} className="hover:text-brand-emerald transition-colors">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Our Products (2 cols) */}
          <div className="md:col-span-2 flex flex-col items-start text-left space-y-4">
            <h4 className="font-display font-bold text-xs uppercase tracking-widest text-brand-gold">
              Our Products
            </h4>
            <ul className="space-y-2.5 text-xs text-stone-300 font-sans">
              <li>
                <a href="#products" onClick={(e) => handleLinkClick(e, '#products')} className="hover:text-brand-emerald transition-colors">
                  Coffee Export
                </a>
              </li>
              <li>
                <a href="#products" onClick={(e) => handleLinkClick(e, '#products')} className="hover:text-brand-emerald transition-colors">
                  Livestock Export
                </a>
              </li>
              <li>
                <a href="#products" onClick={(e) => handleLinkClick(e, '#products')} className="hover:text-brand-emerald transition-colors">
                  Fruits Export
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info (4 cols) */}
          <div className="md:col-span-4 flex flex-col items-start text-left space-y-4">
            <h4 className="font-display font-bold text-xs uppercase tracking-widest text-brand-gold">
              Contact Info
            </h4>
            <ul className="space-y-3.5 text-xs text-stone-300 font-sans">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-brand-emerald shrink-0 mt-0.5" />
                <span>Addama Town, Oromia Region, Ethiopia</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-brand-emerald shrink-0" />
                <a href="tel:+251913251444" className="hover:text-white transition-colors">
                  +251 913 251 444
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-brand-emerald shrink-0" />
                <a href="mailto:info@aminabdulkadirhassen.com" className="hover:text-white transition-colors break-all">
                  info@aminabdulkadirhassen.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Sprout className="w-4 h-4 text-brand-emerald shrink-0" />
                <a href="https://www.aminabdulkadirhassen.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  www.aminabdulkadirhassen.com
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright details */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-stone-400 font-sans">
          <span>
            © {currentYear} AMIN ABDULKADIR HASSEN. All Rights Reserved.
          </span>
          <div className="flex items-center gap-1.5">
            <span>Proudly Made in Ethiopia</span>
            <Heart className="w-3.5 h-3.5 text-red-500 fill-current" />
          </div>
        </div>

      </div>
    </footer>
  );
}
