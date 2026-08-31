import React from 'react';
import { ArrowDown, ShoppingBag, Sparkles, Coffee } from 'lucide-react';

export default function Hero({ onOpenCart }) {
  const scrollToAnimation = () => {
    const section = document.getElementById('animation-section');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative w-full h-screen bg-coffee-dark text-coffee-cream overflow-hidden flex items-center justify-center select-none pt-16"
    >
      {/* Background Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-coffee-caramel/15 rounded-full blur-[160px] pointer-events-none" />

      {/* Hero Visual Image Asset Background */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/animation/frame-060.webp"
          alt="Atelier Specialty Coffee Visual"
          className="w-full h-full object-cover opacity-40 scale-105 transition-transform duration-1000"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-coffee-dark via-coffee-dark/60 to-coffee-dark/80" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center flex flex-col items-center">
        
        {/* Eyebrow */}
        <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full glass-card-dark border border-coffee-caramel/30 mb-8 animate-fade-in">
          <span className="w-2 h-2 rounded-full bg-coffee-caramel animate-pulse" />
          <span className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-coffee-caramel font-semibold">
            SPECIALTY ARABICA EXPERIENCE
          </span>
        </div>

        {/* Main Headline */}
        <h1 className="font-serif text-5xl sm:text-7xl md:text-8xl lg:text-9xl tracking-tight text-coffee-cream font-light leading-[0.98] mb-8">
          ATELIER <br />
          <span className="font-normal italic text-coffee-gold">COFFEE</span>
        </h1>

        {/* Short Premium Tagline */}
        <p className="max-w-xl text-base sm:text-lg md:text-xl text-coffee-muted font-light leading-relaxed mb-12 tracking-wide font-sans">
          Crafted for those who appreciate every sip. Rich Arabica espresso, creamy textures, and artisanal sea-salt caramel.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-5 w-full sm:w-auto">
          <button
            onClick={scrollToAnimation}
            className="btn-primary w-full sm:w-auto py-4 px-9 text-xs tracking-[0.2em] flex items-center justify-center gap-3 shadow-2xl"
          >
            <span>EXPLORE COFFEE</span>
            <ArrowDown className="w-4 h-4 animate-bounce" />
          </button>

          <button
            onClick={onOpenCart}
            className="btn-secondary w-full sm:w-auto py-4 px-9 text-xs tracking-[0.2em] flex items-center justify-center gap-3"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>SHOP NOW</span>
          </button>
        </div>

      </div>

      {/* Scroll Down Indicator */}
      <div
        onClick={scrollToAnimation}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 cursor-pointer group"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-coffee-muted group-hover:text-coffee-caramel transition-colors font-sans">
          Scroll To Discover
        </span>
        <div className="w-7 h-10 rounded-full border border-white/20 flex items-center justify-center p-1 group-hover:border-coffee-caramel transition-colors">
          <div className="w-1.5 h-2 rounded-full bg-coffee-caramel animate-bounce" />
        </div>
      </div>
    </section>
  );
}
