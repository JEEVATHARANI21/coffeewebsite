import React, { useState, useEffect } from 'react';
import Lenis from '@studio-freight/lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ScrollAnimation from './components/ScrollAnimation';
import Story from './components/Story';
import IngredientsSection from './components/IngredientsSection';
import ProductSection from './components/ProductSection';
import BrewingExperience from './components/BrewingExperience';
import BrandSection from './components/BrandSection';
import CTASection from './components/CTASection';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import { CheckCircle } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  // Initialize Lenis Smooth Scrolling Synchronized with GSAP ScrollTrigger
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      smoothTouch: false,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const updateLenis = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(updateLenis);
      lenis.destroy();
    };
  }, []);

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const showToast = (message) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleAddToCart = (product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        return [...prev, { ...product, quantity: 1 }];
      }
    });
    showToast(`Added "${product.name}" to cart.`);
  };

  const handleUpdateQuantity = (id, quantity) => {
    if (quantity <= 0) {
      handleRemoveItem(id);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity } : item))
    );
  };

  const handleRemoveItem = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  return (
    <div className="min-h-screen bg-coffee-dark text-coffee-cream font-sans selection:bg-coffee-caramel selection:text-coffee-dark">
      {/* Sticky Glass Navbar */}
      <Navbar
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
      />

      {/* Toast Feedback Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 glass-card-dark border border-coffee-caramel/40 px-5 py-3.5 rounded-lg shadow-2xl flex items-center gap-3 animate-bounce">
          <CheckCircle className="w-5 h-5 text-coffee-caramel flex-shrink-0" />
          <span className="text-xs font-sans text-coffee-cream font-medium">
            {toastMessage}
          </span>
        </div>
      )}

      {/* 1. Hero Section */}
      <Hero onOpenCart={() => setIsCartOpen(true)} />

      {/* 2. Pinned 120-Frame Scroll Animation Section */}
      <ScrollAnimation onOpenCart={() => setIsCartOpen(true)} />

      {/* 3. Coffee Story Section */}
      <Story />

      {/* 4. Ingredients Section */}
      <IngredientsSection />

      {/* 5. Product Showcase Section */}
      <ProductSection onAddToCart={handleAddToCart} />

      {/* 6. Brewing Experience Section */}
      <BrewingExperience />

      {/* 7. Brand Statement Section */}
      <BrandSection />

      {/* 8. Call to Action Section */}
      <CTASection onOpenCart={() => setIsCartOpen(true)} />

      {/* 9. Footer */}
      <Footer />

      {/* Interactive Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />
    </div>
  );
}
