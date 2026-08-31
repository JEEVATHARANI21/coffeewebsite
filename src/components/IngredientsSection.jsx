import React from 'react';
import { Coffee, Flame, Snowflake, Sparkles } from 'lucide-react';

export default function IngredientsSection() {
  const ingredients = [
    {
      title: 'Single-Origin Arabica',
      origin: 'Highland Terraces (1,800m)',
      description: 'Hand-harvested at peak maturity for a deep cocoa body, floral undertones, and natural sweetness.',
      icon: Coffee,
      badge: '100% Organic'
    },
    {
      title: 'Cold-Pressed Caramel',
      origin: 'Artisanal Slow-Cooked',
      description: 'Crafted in small copper kettles with organic cane sugar and a hint of fine alpine sea salt.',
      icon: Flame,
      badge: 'House Special'
    },
    {
      title: 'Pure Alpine Whole Milk',
      origin: 'Grass-Fed Local Dairies',
      description: 'Micro-foamed to silky velvet perfection, providing a cascading, creamy mouthfeel in every sip.',
      icon: Sparkles,
      badge: 'Fresh Daily'
    },
    {
      title: 'Slow-Melt Ice Spheres',
      origin: 'Triple-Filtered Spring Water',
      description: 'Density-calibrated ice spheres engineered to chill rapidly without diluting the rich coffee extract.',
      icon: Snowflake,
      badge: 'Chilled 2°C'
    }
  ];

  return (
    <section id="ingredients" className="py-28 md:py-36 bg-coffee-dark text-coffee-cream relative overflow-hidden border-t border-coffee-caramel/20">
      {/* Background Lighting Glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-coffee-caramel/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 text-coffee-caramel uppercase text-xs tracking-[0.3em] font-semibold mb-3 font-sans">
            <Sparkles className="w-4 h-4" />
            <span>Pure Components</span>
          </div>

          <h2 className="font-serif text-4xl sm:text-6xl md:text-7xl tracking-tight text-coffee-cream font-light">
            CRAFTED WITH <span className="italic font-normal text-coffee-gold">PRECISION</span>
          </h2>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {ingredients.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="glass-card-dark rounded-xl p-8 flex flex-col justify-between border border-coffee-caramel/20 hover:border-coffee-caramel transition-all duration-500 hover:-translate-y-2 group shadow-xl"
              >
                <div>
                  <div className="w-12 h-12 rounded-full bg-coffee-caramel/15 border border-coffee-caramel/40 flex items-center justify-center text-coffee-caramel mb-6 group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6" />
                  </div>

                  <span className="text-[10px] font-sans font-bold uppercase tracking-[0.25em] text-coffee-caramel block mb-2">
                    {item.badge}
                  </span>

                  <h3 className="font-serif text-2xl text-coffee-cream font-light mb-2 group-hover:text-coffee-caramel transition-colors">
                    {item.title}
                  </h3>

                  <span className="text-xs font-mono text-coffee-muted block mb-4">
                    {item.origin}
                  </span>

                  <p className="text-xs text-coffee-muted leading-relaxed font-sans font-light">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
