import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Check, FileText, ChevronRight, Sprout } from 'lucide-react';
import { ProductDetail } from '../types';

interface ProductDetailModalProps {
  product: ProductDetail | null;
  onClose: () => void;
  onRequestQuote: (category: 'coffee' | 'livestock' | 'fruits') => void;
}

export default function ProductDetailModal({ product, onClose, onRequestQuote }: ProductDetailModalProps) {
  if (!product) return null;

  // Map theme colors dynamically
  const getThemeColorClass = () => {
    switch (product.id) {
      case 'coffee':
        return 'text-amber-600 bg-amber-50 border-amber-200';
      case 'livestock':
        return 'text-emerald-600 bg-emerald-50 border-emerald-200';
      case 'fruits':
        return 'text-orange-600 bg-orange-50 border-orange-200';
      default:
        return 'text-stone-600 bg-stone-50 border-stone-200';
    }
  };

  const getButtonBgClass = () => {
    switch (product.id) {
      case 'coffee':
        return 'bg-amber-600 hover:bg-amber-700 focus:ring-amber-500';
      case 'livestock':
        return 'bg-emerald-600 hover:bg-emerald-700 focus:ring-emerald-500';
      case 'fruits':
        return 'bg-orange-600 hover:bg-orange-700 focus:ring-orange-500';
      default:
        return 'bg-stone-800 hover:bg-stone-900 focus:ring-stone-700';
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 overflow-y-auto">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-stone-900/80 backdrop-blur-md cursor-pointer"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', duration: 0.5 }}
          className="bg-white rounded-3xl w-full max-w-4xl shadow-2xl relative z-10 overflow-hidden border border-stone-200"
        >
          {/* Header Image Cover */}
          <div className="relative h-48 sm:h-64 md:h-72 w-full overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            {/* Soft gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
            
            {/* Floating Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 hover:bg-white/40 text-white backdrop-blur-md border border-white/20 flex items-center justify-center transition-colors shadow-lg"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Title Block on Image */}
            <div className="absolute bottom-6 left-6 right-6 text-left">
              <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-bold uppercase mb-2 ${getThemeColorClass()}`}>
                <Sprout className="w-3.5 h-3.5" />
                Specialty Export
              </span>
              <h2 className="font-display font-bold text-2xl sm:text-3xl md:text-4xl text-white tracking-tight">
                Premium {product.name}
              </h2>
              <p className="font-sans text-xs sm:text-sm text-stone-200 font-medium mt-1 uppercase tracking-wider">
                {product.tagline}
              </p>
            </div>
          </div>

          {/* Modal Core Content */}
          <div className="p-6 sm:p-8 max-h-[calc(100vh-22rem)] overflow-y-auto text-left">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
              
              {/* Left description column */}
              <div className="md:col-span-7 space-y-6">
                <div>
                  <h4 className="font-display font-bold text-lg text-stone-900 mb-2">Product Overview</h4>
                  <p className="font-sans text-stone-600 text-sm sm:text-base leading-relaxed">
                    {product.description}
                  </p>
                </div>

                {/* Regional Varieties list */}
                <div>
                  <h4 className="font-display font-bold text-lg text-stone-900 mb-3">Key Varieties & Sourcing Regions</h4>
                  <div className="space-y-3.5">
                    {product.varieties.map((variety) => (
                      <div
                        key={variety.name}
                        className="p-4 rounded-xl border border-stone-200/60 bg-stone-50 hover:border-stone-200 hover:bg-white transition-all shadow-xs"
                      >
                        <h5 className="font-display font-bold text-sm text-stone-800">{variety.name}</h5>
                        <p className="font-sans text-xs text-stone-500 mt-1 leading-relaxed">{variety.description}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Premium Highlights Checklist */}
                <div>
                  <h4 className="font-display font-bold text-lg text-stone-900 mb-3">Guaranteed Quality Standards</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {product.features.map((feature) => (
                      <div key={feature} className="flex items-start gap-2 text-stone-600 text-xs font-sans">
                        <div className="w-5 h-5 rounded-full bg-brand-emerald-light border border-brand-emerald/15 flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3.5 h-3.5 text-brand-emerald font-bold" />
                        </div>
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right technical specs column */}
              <div className="md:col-span-5 space-y-6">
                <div className="bg-stone-50 rounded-2xl border border-stone-200 p-5 sm:p-6 shadow-xs">
                  <h4 className="font-display font-bold text-base text-stone-900 mb-4 inline-flex items-center gap-2">
                    <FileText className="w-4 h-4 text-stone-500" />
                    Technical Specifications
                  </h4>
                  
                  <div className="space-y-3 font-sans text-xs">
                    {product.specifications.map((spec) => (
                      <div key={spec.label} className="flex flex-col border-b border-stone-200 pb-2 last:border-0 last:pb-0">
                        <span className="text-stone-400 font-medium uppercase tracking-wider">{spec.label}</span>
                        <span className="text-stone-800 font-bold mt-0.5 text-sm">{spec.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Instant Quote Block */}
                <div className="bg-brand-primary text-white rounded-2xl p-5 sm:p-6 border border-stone-800 shadow-sm relative overflow-hidden">
                  {/* Small decorative backdrop asset */}
                  <div className="absolute -bottom-10 -right-10 w-24 h-24 bg-white/5 rounded-full blur-xl" />
                  
                  <h4 className="font-display font-bold text-base text-white">Need a bulk shipment?</h4>
                  <p className="font-sans text-xs text-stone-300 mt-1 leading-relaxed">
                    Request a specialized quote tailored to your specific country destination, packaging specifications, and seasonal shipping volumes.
                  </p>
                  
                  <button
                    onClick={() => {
                      onClose();
                      onRequestQuote(product.id as 'coffee' | 'livestock' | 'fruits');
                    }}
                    className={`w-full mt-5 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-white font-sans font-bold text-xs tracking-wider uppercase shadow-md transition-all duration-300 ${getButtonBgClass()}`}
                  >
                    Request {product.name.split(' ')[0]} Quote
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
