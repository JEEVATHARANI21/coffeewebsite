'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, Truck, RotateCcw, Check, Sparkles } from 'lucide-react';
import { Product } from '../data/products';

interface BuyNowSectionProps {
  product: Product;
  onAddToCart?: () => void;
}

export default function BuyNowSection({ product, onAddToCart }: BuyNowSectionProps) {
  const { buyNowSection } = product;
  const [added, setAdded] = useState(false);

  const handleBuy = () => {
    if (onAddToCart) onAddToCart();
    setAdded(true);
    setTimeout(() => setAdded(false), 2500);
  };

  return (
    <section id="buy" className="relative py-28 md:py-36 bg-black text-white overflow-hidden">
      {/* Red Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-strawberry-red/20 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 md:px-12 relative z-10">
        
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="glass-panel rounded-2xl p-8 md:p-14 border border-strawberry-red/40 shadow-2xl relative"
        >
          {/* Tags */}
          <div className="flex flex-wrap gap-2.5 mb-6">
            {buyNowSection.tags.map((tag, idx) => (
              <span
                key={idx}
                className="px-3.5 py-1 rounded-full bg-strawberry-red/20 text-strawberry-accent text-[11px] font-bold uppercase tracking-[0.2em] border border-strawberry-red/30"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Product Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/10 mb-8">
            <div>
              <span className="text-xs uppercase tracking-[0.3em] text-glow-gold font-mono block mb-2">
                {product.tagline}
              </span>
              <h2 className="font-outfit text-4xl sm:text-6xl font-black uppercase text-white tracking-tight">
                {product.name}
              </h2>
              <span className="text-xs text-gray-400 font-mono block mt-1">
                {buyNowSection.unit} • Cold Sealed Glass
              </span>
            </div>

            <div className="flex flex-col md:items-end">
              {buyNowSection.originalPrice && (
                <span className="text-sm text-gray-400 line-through font-mono">
                  {buyNowSection.originalPrice}
                </span>
              )}
              <span className="font-outfit text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-strawberry-red to-glow-gold">
                {buyNowSection.price}
              </span>
            </div>
          </div>

          {/* Actions */}
          <div className="space-y-6">
            <button
              onClick={handleBuy}
              className={`w-full py-5 rounded-sm font-outfit text-sm font-bold uppercase tracking-[0.25em] flex items-center justify-center gap-3 transition-all duration-500 cursor-pointer shadow-red-glow hover:shadow-gold-glow ${
                added
                  ? 'bg-green-600 text-white'
                  : 'bg-gradient-to-r from-deep-crimson via-strawberry-red to-strawberry-accent hover:from-strawberry-red hover:to-glow-gold text-white hover:text-black border border-strawberry-red/60'
              }`}
            >
              {added ? (
                <>
                  <Check className="w-5 h-5" />
                  <span>ADDED TO BAGGAGE</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-5 h-5" />
                  <span>ADD TO CART — {buyNowSection.price}</span>
                </>
              )}
            </button>

            {/* Promises */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 text-xs text-gray-300 font-sans">
              <div className="flex items-center gap-3 p-3.5 rounded bg-black/40 border border-white/10">
                <Truck className="w-5 h-5 text-strawberry-red flex-shrink-0" />
                <span>{buyNowSection.deliveryPromise}</span>
              </div>
              <div className="flex items-center gap-3 p-3.5 rounded bg-black/40 border border-white/10">
                <RotateCcw className="w-5 h-5 text-glow-gold flex-shrink-0" />
                <span>{buyNowSection.returnPolicy}</span>
              </div>
            </div>
          </div>

        </motion.div>

      </div>
    </section>
  );
}
