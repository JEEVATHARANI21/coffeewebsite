'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Snowflake, Timer, Scale } from 'lucide-react';
import { Product } from '../data/products';

interface FreshnessSectionProps {
  product: Product;
}

export default function FreshnessSection({ product }: FreshnessSectionProps) {
  const { freshnessSection } = product;

  return (
    <section id="freshness" className="relative py-28 md:py-36 bg-dark-card text-white overflow-hidden border-y border-strawberry-red/20">
      {/* Background Soft Parallax Glow */}
      <div className="absolute top-1/2 right-10 -translate-y-1/2 w-[500px] h-[500px] bg-strawberry-red/15 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Block */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 text-glow-gold uppercase text-xs font-bold tracking-[0.3em]">
              <Snowflake className="w-4 h-4 text-glow-gold animate-spin" />
              <span>{freshnessSection.subtitle}</span>
            </div>

            <h2 className="font-outfit text-4xl sm:text-6xl font-black uppercase tracking-tight text-white leading-none">
              {freshnessSection.title}
            </h2>

            <p className="text-base text-gray-300 font-light leading-relaxed">
              {freshnessSection.description}
            </p>

            <div className="pt-4 flex items-center gap-3 text-xs text-red-400 font-mono">
              <ShieldCheck className="w-5 h-5 text-strawberry-red" />
              <span>Chilled insulated express packaging with temperature telemetry.</span>
            </div>
          </motion.div>

          {/* Right Metrics Grid */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true }}
            className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-6"
          >
            {freshnessSection.metrics.map((metric, i) => (
              <div
                key={i}
                className="glass-panel-gold rounded-xl p-6 text-center shadow-gold-glow flex flex-col items-center justify-center space-y-3"
              >
                {i === 0 && <Snowflake className="w-7 h-7 text-glow-gold mb-1" />}
                {i === 1 && <Timer className="w-7 h-7 text-strawberry-red mb-1" />}
                {i === 2 && <Scale className="w-7 h-7 text-white mb-1" />}

                <span className="font-outfit text-2xl md:text-3xl font-black text-white">
                  {metric.value}
                </span>
                <span className="text-[11px] uppercase tracking-[0.2em] text-gray-400 font-mono">
                  {metric.label}
                </span>
              </div>
            ))}
          </motion.div>

        </div>

      </div>
    </section>
  );
}
