'use client';

import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import ProductBottleScroll from '../components/ProductBottleScroll';
import ProductTextOverlays from '../components/ProductTextOverlays';
import DetailsSection from '../components/DetailsSection';
import FreshnessSection from '../components/FreshnessSection';
import BuyNowSection from '../components/BuyNowSection';
import FinalCTASection from '../components/FinalCTASection';
import Footer from '../components/Footer';
import { PRODUCTS } from '../data/products';

export default function Home() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cartCount, setCartCount] = useState(0);
  const activeProduct = PRODUCTS[currentIndex];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentIndex]);

  const handleAddToCart = () => {
    setCartCount((prev) => prev + 1);
  };

  const scrollToBuy = () => {
    const buyElement = document.getElementById('buy');
    if (buyElement) {
      buyElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <main className="relative bg-black text-white selection:bg-strawberry-red selection:text-white">
      {/* Fixed Navbar */}
      <Navbar onOrderClick={scrollToBuy} />

      {/* Main Content Orchestration with AnimatePresence */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeProduct.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="relative w-full"
        >
          {/* 1. Hero Scroll Experience */}
          <div id="top" className="relative w-full">
            <ProductBottleScroll
              folderPath={activeProduct.folderPath}
              totalFrames={activeProduct.totalFrames}
            />
            <ProductTextOverlays />
          </div>

          {/* 2. Product Details Section */}
          <DetailsSection product={activeProduct} />

          {/* 3. Freshness Section */}
          <FreshnessSection product={activeProduct} />

          {/* 4. Buy Now Section */}
          <BuyNowSection product={activeProduct} onAddToCart={handleAddToCart} />

          {/* 5. Final CTA Section */}
          <FinalCTASection onOrderClick={scrollToBuy} />

          {/* Footer */}
          <Footer />
        </motion.div>
      </AnimatePresence>
    </main>
  );
}
