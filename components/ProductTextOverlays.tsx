'use client';

import React from 'react';
import { useScroll, useTransform, motion } from 'framer-motion';

export default function ProductTextOverlays() {
  const { scrollYProgress } = useScroll();

  // Section 1: Hero Intro (Progress 0.0 -> 0.2, fade out by ~0.2)
  const opacity1 = useTransform(scrollYProgress, [0, 0.08, 0.18, 0.25], [1, 1, 0, 0]);
  const y1 = useTransform(scrollYProgress, [0, 0.25], [0, -100]);

  // Section 2: Alpine Harvest (Progress 0.25 -> 0.45)
  const opacity2 = useTransform(scrollYProgress, [0.22, 0.3, 0.42, 0.48], [0, 1, 1, 0]);
  const y2 = useTransform(scrollYProgress, [0.22, 0.3, 0.48], [60, 0, -60]);

  // Section 3: Micro-Batch Fusion (Progress 0.5 -> 0.7)
  const opacity3 = useTransform(scrollYProgress, [0.48, 0.55, 0.65, 0.72], [0, 1, 1, 0]);
  const y3 = useTransform(scrollYProgress, [0.48, 0.55, 0.72], [60, 0, -60]);

  // Section 4: Explosive Finish (Progress 0.75 -> 0.95)
  const opacity4 = useTransform(scrollYProgress, [0.72, 0.8, 0.9, 0.98], [0, 1, 1, 0]);
  const y4 = useTransform(scrollYProgress, [0.72, 0.8, 0.98], [60, 0, -60]);

  return (
    <div className="fixed inset-0 pointer-events-none z-30 flex flex-col justify-center items-center px-6 md:px-12">
      
      {/* Overlay 1: Hero Intro */}
      <motion.div
        style={{ opacity: opacity1, y: y1 }}
        className="text-center max-w-5xl flex flex-col items-center"
      >
        <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full glass-panel border border-strawberry-red/40 mb-6 shadow-red-glow">
          <span className="w-2 h-2 rounded-full bg-strawberry-red animate-ping" />
          <span className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-red-400 font-bold">
            UNLEASH THE EXPLOSION
          </span>
        </div>

        <h1 className="font-outfit text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tight text-white leading-[0.95] mb-6 uppercase">
          PRIMO <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-deep-crimson via-strawberry-red to-glow-gold">
            STRAWBERRY
          </span>
        </h1>

        <p className="max-w-xl text-sm md:text-lg text-red-100/70 font-light tracking-wide leading-relaxed mb-8">
          Smooth. Bold. Explosive. A high-end luxury strawberry beverage commercial experience.
        </p>
      </motion.div>

      {/* Overlay 2: Alpine Harvest */}
      <motion.div
        style={{ opacity: opacity2, y: y2 }}
        className="text-left max-w-4xl w-full flex flex-col items-start"
      >
        <span className="text-xs uppercase tracking-[0.4em] text-strawberry-red font-extrabold mb-2">
          01 / ALPINE HARVEST
        </span>
        <h2 className="font-outfit text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-white uppercase mb-4 leading-none">
          COLD-PRESSED <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-strawberry-red to-glow-gold">
            REAL BERRIES
          </span>
        </h2>
        <p className="max-w-md text-sm md:text-base text-gray-300 font-light leading-relaxed">
          Harvested at peak maturity from mountain terraces to preserve vivid aroma, pure sweetness, and intense berry flavor.
        </p>
      </motion.div>

      {/* Overlay 3: Micro-Batch Fusion */}
      <motion.div
        style={{ opacity: opacity3, y: y3 }}
        className="text-right max-w-4xl w-full flex flex-col items-end"
      >
        <span className="text-xs uppercase tracking-[0.4em] text-glow-gold font-extrabold mb-2">
          02 / MICRO-BATCH EXTRACTION
        </span>
        <h2 className="font-outfit text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-white uppercase mb-4 leading-none">
          CASCADING <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-glow-gold to-strawberry-red">
            VELVET CREMA
          </span>
        </h2>
        <p className="max-w-md text-sm md:text-base text-gray-300 font-light leading-relaxed">
          Steeped alongside high-altitude single-origin Arabica espresso for 18 hours to create a creamy commercial finish.
        </p>
      </motion.div>

      {/* Overlay 4: Explosive Finish */}
      <motion.div
        style={{ opacity: opacity4, y: y4 }}
        className="text-center max-w-4xl flex flex-col items-center"
      >
        <span className="text-xs uppercase tracking-[0.4em] text-strawberry-red font-extrabold mb-2">
          03 / THE RITUAL
        </span>
        <h2 className="font-outfit text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-white uppercase mb-4 leading-none">
          MADE TO <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-strawberry-red via-glow-gold to-white">
            SLOW DOWN TIME
          </span>
        </h2>
        <p className="max-w-md text-sm md:text-base text-gray-300 font-light leading-relaxed">
          Infused with sea-salt caramel and cold artisanal milk. Made to elevate your everyday moment.
        </p>
      </motion.div>

    </div>
  );
}
