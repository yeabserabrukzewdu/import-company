import React from 'react';
import { motion } from 'motion/react';
import { Coffee, ShieldCheck, Apple, ChevronRight } from 'lucide-react';
import { PRODUCTS } from '../data';
import { ProductDetail } from '../types';

interface OurProductsProps {
  onSelectProduct: (product: ProductDetail) => void;
}

export default function OurProducts({ onSelectProduct }: OurProductsProps) {
  // Map icons to products
  const getProductIcon = (id: string) => {
    switch (id) {
      case 'coffee':
        return <Coffee className="w-5 h-5 text-amber-600" />;
      case 'livestock':
        return <ShieldCheck className="w-5 h-5 text-emerald-600" />;
      case 'fruits':
        return <Apple className="w-5 h-5 text-orange-600" />;
      default:
        return <Coffee className="w-5 h-5 text-stone-600" />;
    }
  };

  // Map product badge background styling
  const getBadgeStyle = (id: string) => {
    switch (id) {
      case 'coffee':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'livestock':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'fruits':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      default:
        return 'bg-stone-100 text-stone-800 border-stone-200';
    }
  };

  // Map product action button styling
  const getButtonStyle = (id: string) => {
    switch (id) {
      case 'coffee':
        return 'bg-amber-600 hover:bg-amber-700 focus:ring-amber-500 shadow-amber-600/10';
      case 'livestock':
        return 'bg-emerald-600 hover:bg-emerald-700 focus:ring-emerald-500 shadow-emerald-600/10';
      case 'fruits':
        return 'bg-orange-600 hover:bg-orange-700 focus:ring-orange-500 shadow-orange-600/10';
      default:
        return 'bg-stone-800 hover:bg-stone-900 focus:ring-stone-700 shadow-stone-800/10';
    }
  };

  const productImages: Record<string, string> = {
    coffee: '/Coffee.webp',
    livestock: '/livestock.jpg',
    fruits: '/fruit.jpg'
  };

  return (
    <section id="products" className="py-24 bg-white relative">
      <div className="absolute top-0 right-0 w-80 h-80 bg-brand-gold/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Text */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-sans font-extrabold text-xs tracking-widest text-brand-emerald uppercase block mb-2">
            Our Products
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-brand-primary tracking-tight">
            Premium Products, Global Standards
          </h2>
          <div className="w-16 h-1 bg-brand-gold rounded-full mx-auto mt-4 mb-6" />
          <p className="font-sans text-stone-600 text-sm sm:text-base leading-relaxed">
            Sourced directly from the rich, diverse climates of Ethiopia. Our products represent generations of agricultural tradition and comply with the highest global safety and freshness benchmarks.
          </p>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PRODUCTS.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="group bg-stone-50 rounded-3xl border border-stone-200/60 overflow-hidden shadow-sm hover:shadow-2xl hover:border-stone-200 hover:-translate-y-1.5 transition-all duration-300 flex flex-col h-full"
            >
              {/* Product Card Image Container */}
              <div className="relative h-64 overflow-hidden shrink-0">
                <img
                  src={productImages[product.id] ?? product.image}
                  alt={`${product.name} image`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 via-stone-900/10 to-transparent opacity-60" />
                
                {/* Float Category Badge */}
                <div className="absolute top-4 left-4">
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-bold shadow-sm backdrop-blur-sm ${getBadgeStyle(product.id)}`}>
                    {getProductIcon(product.id)}
                    {product.name}
                  </span>
                </div>
              </div>

              {/* Product Content */}
              <div className="p-8 flex flex-col flex-grow text-left">
                <h3 className="font-display font-bold text-xl text-stone-900 mb-2 group-hover:text-brand-emerald transition-colors">
                  {product.name}
                </h3>
                
                <p className="font-sans font-medium text-xs text-brand-gold tracking-wide uppercase mb-4">
                  {product.tagline}
                </p>

                <p className="font-sans text-stone-600 text-sm leading-relaxed mb-6 flex-grow">
                  {product.description.length > 180 
                    ? `${product.description.substring(0, 180)}...` 
                    : product.description}
                </p>

                {/* Bullet Highlights */}
                <div className="space-y-2 mb-8 text-xs text-stone-500 font-sans border-t border-stone-200/50 pt-4">
                  {product.features.slice(0, 2).map((feature, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-brand-emerald mt-1.5 shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Explore button */}
                <button
                  id={`explore-btn-${product.id}`}
                  onClick={() => onSelectProduct(product)}
                  className={`w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-white font-sans font-bold text-sm tracking-wide shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer ${getButtonStyle(product.id)}`}
                >
                  Explore {product.name.split(' ')[0]}
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
