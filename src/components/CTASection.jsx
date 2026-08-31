import React from 'react';
import { ArrowRight, Coffee, Sparkles } from 'lucide-react';

export default function CTASection({ onOpenCart }) {
  return (
    <section className="py-32 md:py-44 bg-gradient-to-b from-coffee-dark via-coffee-espresso to-coffee-dark text-coffee-cream relative overflow-hidden text-center">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-coffee-caramel/15 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10 flex flex-col items-center">
        
        <div className="w-14 h-14 rounded-full bg-coffee-caramel/15 border border-coffee-caramel/40 flex items-center justify-center text-coffee-caramel mb-8 animate-pulse">
          <Sparkles className="w-7 h-7" />
        </div>

        <span className="text-xs uppercase tracking-[0.35em] text-coffee-caramel font-semibold mb-6 font-sans">
          The Ultimate Beverage Ritual
        </span>

        <h2 className="font-serif text-5xl sm:text-7xl md:text-8xl tracking-tight text-coffee-cream font-light leading-[1.02] mb-8">
          TASTE THE <br />
          <span className="italic font-normal text-coffee-gold">MOMENT.</span>
        </h2>

        <p className="text-base sm:text-xl text-coffee-muted font-light max-w-xl font-sans leading-relaxed mb-12">
          Experience our signature Iced Caramel Latte. Hand-harvested 100% Arabica, cold-pressed caramel, and pure alpine cream.
        </p>

        <button
          onClick={onOpenCart}
          className="btn-primary py-5 px-10 text-xs tracking-[0.25em] flex items-center gap-3 shadow-2xl hover:scale-105"
        >
          <span>ORDER ICED CARAMEL LATTE (₹249)</span>
          <ArrowRight className="w-4 h-4" />
        </button>

      </div>
    </section>
  );
}
