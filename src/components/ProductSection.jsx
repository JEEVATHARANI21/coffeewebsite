import React, { useState } from 'react';
import { COFFEE_PRODUCTS } from '../data/coffeeData';
import { ShoppingBag, Check, Plus, Coffee } from 'lucide-react';

export default function ProductSection({ onAddToCart }) {
  const [addedIds, setAddedIds] = useState({});

  const handleAdd = (product) => {
    onAddToCart(product);
    setAddedIds((prev) => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedIds((prev) => ({ ...prev, [product.id]: false }));
    }, 2000);
  };

  return (
    <section id="products" className="py-28 md:py-36 bg-coffee-espresso text-coffee-cream relative overflow-hidden">
      
      {/* Background Lighting */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-coffee-caramel/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 text-coffee-caramel uppercase text-xs tracking-[0.3em] font-semibold mb-3 font-sans">
            <Coffee className="w-4 h-4" />
            <span>Artisanal Lineup</span>
          </div>

          <h2 className="font-serif text-4xl sm:text-6xl md:text-7xl tracking-tight text-coffee-cream font-light">
            EXPLORE OUR <span className="italic font-normal text-coffee-gold">COFFEE</span>
          </h2>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {COFFEE_PRODUCTS.map((product) => {
            const isAdded = addedIds[product.id];
            return (
              <div
                key={product.id}
                className="glass-card-dark rounded-xl p-6 md:p-8 flex flex-col justify-between border border-coffee-caramel/20 hover:border-coffee-caramel transition-all duration-500 hover:-translate-y-2 group shadow-xl"
              >
                {/* Product Image Box */}
                <div>
                  <div className="relative w-full h-64 rounded-lg overflow-hidden mb-6 bg-black/40">
                    <img
                      src={product.image}
                      onError={(e) => { e.target.src = product.fallbackImage; }}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-coffee-dark/80 via-transparent to-transparent opacity-50" />
                    
                    <div className="absolute top-3 left-3 bg-coffee-dark/80 backdrop-blur-md text-coffee-caramel text-[10px] uppercase font-bold tracking-[0.2em] px-3 py-1 rounded border border-coffee-caramel/30 font-sans">
                      {product.badge}
                    </div>
                  </div>

                  <span className="text-[10px] uppercase tracking-[0.25em] text-coffee-caramel font-semibold block mb-1 font-sans">
                    {product.category}
                  </span>

                  <h3 className="font-serif text-2xl md:text-3xl text-coffee-cream font-light mb-3 group-hover:text-coffee-caramel transition-colors">
                    {product.name}
                  </h3>

                  <p className="text-xs text-coffee-muted leading-relaxed mb-6 font-sans">
                    {product.description}
                  </p>
                </div>

                {/* Footer Action */}
                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-coffee-muted block font-sans">
                      Price
                    </span>
                    <span className="font-serif text-2xl md:text-3xl text-coffee-caramel font-bold">
                      {product.formattedPrice}
                    </span>
                  </div>

                  <button
                    onClick={() => handleAdd(product)}
                    className={`py-3 px-5 rounded text-xs font-semibold uppercase tracking-[0.15em] flex items-center gap-2 transition-all duration-300 font-sans cursor-pointer ${
                      isAdded
                        ? 'bg-green-600 text-white'
                        : 'bg-coffee-caramel text-coffee-dark hover:bg-coffee-cream'
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>ADDED</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>ADD TO CART</span>
                      </>
                    )}
                  </button>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
