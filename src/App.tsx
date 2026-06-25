import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import AboutUs from './components/AboutUs';
import OurProducts from './components/OurProducts';
import Services from './components/Services';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ProductDetailModal from './components/ProductDetailModal';
import QuoteModal from './components/QuoteModal';
import { PRODUCTS } from './data';
import { ProductDetail } from './types';

// Asset paths for our generated images
const ASSETS = {
  coffee: '/src/assets/images/coffee_export_1782326587686.jpg',
  livestock: '/src/assets/images/livestock_export_1782326604516.jpg',
  fruits: '/src/assets/images/fruits_export_1782326618222.jpg',
  cargo: '/src/assets/images/cargo_logistics_1782326630773.jpg'
};

export default function App() {
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [quoteCategory, setQuoteCategory] = useState<'coffee' | 'livestock' | 'fruits' | 'all'>('all');
  const [selectedProduct, setSelectedProduct] = useState<ProductDetail | null>(null);

  // Scroll smoothly and display the product detail modal immediately
  const handleExploreCategory = (categoryId: string) => {
    // 1. Locate and scroll to products section
    const productsSection = document.getElementById('products');
    if (productsSection) {
      productsSection.scrollIntoView({ behavior: 'smooth' });
    }

    // 2. Open specific product modal right away for deeper immersive detail
    const product = PRODUCTS.find((p) => p.id === categoryId);
    if (product) {
      setTimeout(() => {
        setSelectedProduct(product);
      }, 500); // Wait slightly for scroll animation to initiate
    }
  };

  const handleOpenQuoteModal = (category: 'coffee' | 'livestock' | 'fruits' | 'all' = 'all') => {
    setQuoteCategory(category);
    setIsQuoteOpen(true);
  };

  return (
    <div className="relative min-h-screen flex flex-col font-sans selection:bg-brand-emerald/25 selection:text-brand-primary">
      
      {/* 1. Universal sticky header */}
      <Header onRequestQuote={() => handleOpenQuoteModal('all')} />

      {/* Main sections container */}
      <main className="flex-grow">
        {/* 2. Interactive hero with split circular segments */}
        <Hero
          onExploreCategory={handleExploreCategory}
          onRequestQuote={() => handleOpenQuoteModal('all')}
          coffeeImg={ASSETS.coffee}
          livestockImg={ASSETS.livestock}
          fruitsImg={ASSETS.fruits}
        />

        {/* 3. Credentials & Stats */}
        <AboutUs onRequestQuote={() => handleOpenQuoteModal('all')} />

        {/* 4. Interactive product catalogue */}
        <OurProducts onSelectProduct={(product) => setSelectedProduct(product)} />

        {/* 5. Full-width cargo parallax services strip */}
        <Services
          cargoImg={ASSETS.cargo}
          onRequestQuote={() => handleOpenQuoteModal('all')}
        />

        {/* 6. Multi-functional contact & location center */}
        <ContactSection />
      </main>

      {/* 7. Comprehensive multi-column footer */}
      <Footer />

      {/* --- OVERLAYS & MODALS --- */}
      
      {/* Product Information Detail Overlay */}
      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onRequestQuote={(category) => handleOpenQuoteModal(category)}
        />
      )}

      {/* Corporate Trade Quote Request Overlay */}
      {isQuoteOpen && (
        <QuoteModal
          isOpen={isQuoteOpen}
          onClose={() => setIsQuoteOpen(false)}
          defaultCategory={quoteCategory}
        />
      )}

    </div>
  );
}
