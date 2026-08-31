'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';

interface FinalCTASectionProps {
  onOrderClick?: () => void;
}

export default function FinalCTASection({ onOrderClick }: FinalCTASectionProps) {
  return (
    <section className="relative py-32 md:py-44 bg-gradient-to-b from-black via-dark-card to-black text-white overflow-hidden">
      
      {/* Slanted Background Accent Container */}
      <div className="absolute inset-0 bg-gradient-to-r from-deep-crimson/30 via-strawberry-red/20 to-glow-gold/10 -skew-y-3 transform origin-top-left pointer-events-none" />

      {/* Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-strawberry-red/25 rounded-full blur-[200px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 text-center relative z-10 flex flex-col items-center">
        
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="w-16 h-16 rounded-full bg-strawberry-red/20 border border-strawberry-red/40 flex items-center justify-center text-strawberry-red mb-8 shadow-red-glow"
        >
          <Sparkles className="w-8 h-8 animate-pulse text-glow-gold" />
        </motion.div>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          viewport={{ once: true }}
          className="font-outfit text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black uppercase tracking-tight text-white leading-[0.95] mb-8"
        >
          EXPERIENCE THE <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-strawberry-red via-strawberry-accent to-glow-gold">
            EXPLOSION
          </span>
        </motion.h2>

        {/* Supporting Text */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-base sm:text-xl text-gray-300 font-light max-w-xl mb-12 leading-relaxed"
        >
          Make your everyday beverage ritual extraordinary. Cold-pressed alpine strawberries fused with micro-batched Arabica espresso.
        </motion.p>

        {/* Large Glowing Button */}
        <motion.button
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          onClick={onOrderClick}
          className="group inline-flex items-center justify-center gap-4 px-10 py-5 bg-gradient-to-r from-strawberry-red via-deep-crimson to-strawberry-accent hover:from-glow-gold hover:to-strawberry-red text-white hover:text-black font-outfit text-sm font-black uppercase tracking-[0.25em] rounded-sm transition-all duration-500 shadow-red-glow hover:shadow-gold-glow border border-strawberry-red/50 cursor-pointer hover:scale-105"
        >
          <span>ORDER PRIMO STRAWBERRY (₹130)</span>
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </motion.button>

      </div>
    </section>
  );
}
