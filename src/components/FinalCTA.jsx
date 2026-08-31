import React from 'react';
import { ShoppingBag, ArrowUpRight, Coffee } from 'lucide-react';

export default function FinalCTA({ onOpenCart }) {
  const scrollToMenu = () => {
    const menuSection = document.getElementById('menu');
    if (menuSection) {
      menuSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-28 md:py-40 bg-gradient-to-b from-bg-cream via-[#f5e8d8] to-bg-cream text-color-espresso-text relative overflow-hidden">
      
      {/* Decorative Background Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-caramel/15 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 text-center relative z-10 flex flex-col items-center">
        
        {/* Icon & Eyebrow */}
        <div className="w-14 h-14 rounded-full bg-caramel/15 border border-caramel/40 flex items-center justify-center text-caramel mb-8 animate-bounce">
          <Coffee className="w-7 h-7" />
        </div>

        {/* Heading */}
        <h2 className="font-serif text-5xl sm:text-7xl md:text-8xl tracking-tight leading-[1.05] font-light text-color-espresso-text mb-8">
          YOUR NEXT <br />
          <span className="italic font-normal text-caramel">COFFEE IS WAITING.</span>
        </h2>

        {/* Supporting Text */}
        <p className="text-base sm:text-xl text-color-espresso-subtle font-light max-w-xl mb-12 font-sans leading-relaxed">
          Make your everyday coffee moment a little more special. Experience hand-extracted specialty espresso delivered directly to your doorstep.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-5 w-full sm:w-auto">
          <button
            onClick={onOpenCart}
            className="btn-primary py-4 px-9 text-xs tracking-[0.2em] w-full sm:w-auto flex items-center justify-center gap-3 shadow-xl"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>ORDER YOUR COFFEE</span>
          </button>

          <button
            onClick={scrollToMenu}
            className="btn-secondary py-4 px-9 text-xs tracking-[0.2em] w-full sm:w-auto text-color-espresso-text border-color-espresso-text/30 hover:border-caramel hover:text-caramel flex items-center justify-center gap-2"
          >
            <span>EXPLORE MENU</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
}
