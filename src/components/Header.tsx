import React, { useState, useEffect } from 'react';
import { Menu, X, Sprout, Globe, FileText, Send } from 'lucide-react';

interface HeaderProps {
  onRequestQuote: () => void;
}

export default function Header({ onRequestQuote }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about' },
    { name: 'Our Products', href: '#products' },
    { name: 'Services', href: '#services' },
    { name: 'Contact Us', href: '#contact' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md py-3 border-b border-stone-100'
          : 'bg-stone-50/80 backdrop-blur-sm py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo Section */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, '#home')}
            className="flex items-center gap-3 group"
          >
            <div className="relative flex items-center justify-center w-12 h-12 rounded-full bg-brand-primary/10 border border-brand-emerald/20 overflow-hidden group-hover:bg-brand-emerald group-hover:text-white transition-all duration-300">
              <Sprout className="w-6 h-6 text-brand-emerald group-hover:text-white transition-colors duration-300" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-sm tracking-wide text-brand-primary leading-none uppercase md:text-base">
                Amin Abdulkadir Hassen
              </span>
              <span className="text-[9px] font-mono font-medium tracking-widest text-brand-gold uppercase mt-0.5">
                Coffee, Livestock & Fruits Export
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="font-sans font-medium text-sm text-stone-600 hover:text-brand-emerald transition-colors duration-200 relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-brand-emerald hover:after:w-full after:transition-all after:duration-300"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Desktop Action Buttons */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              id="header-quote-btn"
              onClick={onRequestQuote}
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-brand-emerald hover:bg-brand-primary text-white font-sans font-semibold text-sm tracking-wide shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5"
            >
              Request a Quote
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden">
            <button
              id="mobile-menu-toggle"
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-lg text-stone-600 hover:text-brand-emerald hover:bg-stone-100 transition-colors focus:outline-none"
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden fixed inset-x-0 top-[72px] bg-white border-b border-stone-200 shadow-xl transition-all duration-300 ease-in-out z-40 transform origin-top ${
          isOpen ? 'scale-y-100 opacity-100 pointer-events-auto' : 'scale-y-0 opacity-0 pointer-events-none'
        }`}
      >
        <div className="px-4 pt-4 pb-6 space-y-3 bg-stone-50">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="block px-4 py-3 rounded-lg font-sans font-semibold text-base text-stone-700 hover:text-brand-emerald hover:bg-white border-l-4 border-transparent hover:border-brand-emerald shadow-sm transition-all duration-200"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-4 border-t border-stone-200 px-4">
            <button
              id="mobile-quote-btn"
              onClick={() => {
                setIsOpen(false);
                onRequestQuote();
              }}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-brand-emerald hover:bg-brand-primary text-white font-sans font-bold text-base tracking-wide shadow-md transition-colors"
            >
              <FileText className="w-5 h-5" />
              Request a Quote
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
