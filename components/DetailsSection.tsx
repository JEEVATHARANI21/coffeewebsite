'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Flame, Sparkles, Check } from 'lucide-react';
import { Product } from '../data/products';

interface DetailsSectionProps {
  product: Product;
}

export default function DetailsSection({ product }: DetailsSectionProps) {
  const { detailsSection, stats } = product;

  return (
    <section id="details" className="relative py-28 md:py-36 bg-black text-white overflow-hidden">
      {/* Glow Backdrop */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-strawberry-red/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header Slide-up reveal */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="max-w-3xl mb-20"
        >
          <div className="inline-flex items-center gap-2 text-strawberry-red uppercase text-xs font-bold tracking-[0.3em] mb-4">
            <Sparkles className="w-4 h-4" />
            <span>{detailsSection.subtitle}</span>
          </div>

          <h2 className="font-outfit text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tight text-white leading-none mb-6">
            {detailsSection.title}
          </h2>

          <p className="text-base md:text-xl text-gray-300 font-light leading-relaxed">
            {detailsSection.description}
          </p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20"
        >
          {stats.map((stat, i) => (
            <div
              key={i}
              className="glass-panel rounded-lg p-6 text-center border border-strawberry-red/30 hover:border-glow-gold/50 transition-all duration-300 group shadow-lg"
            >
              <span className="font-outfit text-3xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-strawberry-red to-glow-gold block mb-2">
                {stat.value}
              </span>
              <span className="text-xs uppercase tracking-[0.2em] text-gray-400 font-mono">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>

        {/* Highlights List */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="glass-panel rounded-xl p-8 md:p-12 border border-strawberry-red/30"
        >
          <h3 className="font-outfit text-2xl md:text-3xl font-bold text-white mb-6 uppercase tracking-wide">
            Product Commercial Guarantee
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {detailsSection.highlights.map((highlight, idx) => (
              <div key={idx} className="flex items-start gap-4">
                <div className="p-2 rounded-full bg-strawberry-red/20 text-strawberry-red flex-shrink-0 mt-0.5">
                  <Check className="w-4 h-4" />
                </div>
                <p className="text-sm md:text-base text-gray-300 font-light leading-relaxed">
                  {highlight}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
