import React, { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PRODUCTS } from '../data/products';
import { Plus, Check, Coffee } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function MenuSection({ onAddToCart }) {
  const sectionRef = useRef(null);
  const scrollTrackRef = useRef(null);
  const [addedIds, setAddedIds] = useState({});

  useEffect(() => {
    const track = scrollTrackRef.current;
    const section = sectionRef.current;
    if (!track || !section) return;

    const ctx = gsap.context(() => {
      const getScrollAmount = () => {
        return track.scrollWidth - window.innerWidth + 80;
      };

      gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${getScrollAmount()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true
        }
      });
    }, sectionRef);

    // Refresh after DOM layout settles
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 500);

    return () => {
      ctx.revert();
      clearTimeout(timer);
    };
  }, []);

  const handleAdd = (product) => {
    onAddToCart(product);
    setAddedIds((prev) => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedIds((prev) => ({ ...prev, [product.id]: false }));
    }, 2000);
  };

  return (
    <section
      id="menu"
      ref={sectionRef}
      className="relative w-full h-screen bg-bg-espresso text-cream overflow-hidden flex flex-col justify-center"
    >
      {/* Background Subtle Gradient Glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-caramel/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Header Block */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full pt-12 pb-6 z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <div className="inline-flex items-center gap-2 text-caramel uppercase text-xs tracking-[0.3em] font-semibold mb-2 font-sans">
              <Coffee className="w-4 h-4" />
              <span>Curated Selection</span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-cream font-light tracking-tight">
              EXPLORE THE <span className="italic font-normal text-caramel-accent">MENU</span>
            </h2>
          </div>
          <p className="text-xs text-cream-muted uppercase tracking-[0.25em] font-sans">
            Scroll vertically to navigate artisanal lineup →
          </p>
        </div>
      </div>

      {/* Horizontal Carousel Track */}
      <div className="w-full overflow-hidden flex-1 flex items-center">
        <div
          ref={scrollTrackRef}
          className="flex items-center space-x-8 md:space-x-12 px-6 md:px-12 py-8 min-w-max"
        >
          {PRODUCTS.map((product, idx) => {
            const isAdded = addedIds[product.id];
            return (
              <div
                key={product.id}
                className="w-[300px] sm:w-[360px] md:w-[400px] flex-shrink-0 glass-card-dark rounded-xl p-6 md:p-8 border border-caramel/20 hover:border-caramel transition-all duration-500 hover:-translate-y-2 group shadow-xl"
              >
                {/* Product Frame Image */}
                <div className="relative w-full h-64 md:h-72 rounded-lg overflow-hidden mb-6 bg-black/40">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-bg-dark/80 via-transparent to-transparent opacity-50" />
                  
                  <div className="absolute top-3 left-3 bg-bg-dark/80 backdrop-blur-md text-caramel text-[10px] uppercase font-bold tracking-[0.2em] px-3 py-1 rounded border border-caramel/30 font-sans">
                    0{idx + 1} / {product.badge}
                  </div>
                </div>

                {/* Content */}
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase tracking-[0.25em] text-caramel font-semibold mb-1 font-sans">
                    {product.category}
                  </span>

                  <h3 className="font-serif text-2xl md:text-3xl text-cream font-light mb-2 group-hover:text-caramel transition-colors">
                    {product.name}
                  </h3>

                  <p className="text-xs text-cream-muted line-clamp-2 leading-relaxed mb-6 font-sans">
                    {product.description}
                  </p>

                  <div className="flex items-center justify-between pt-4 border-t border-white/10">
                    <span className="font-serif text-2xl text-caramel font-bold">
                      {product.formattedPrice}
                    </span>

                    <button
                      onClick={() => handleAdd(product)}
                      className={`py-2.5 px-5 rounded text-xs font-semibold uppercase tracking-[0.15em] flex items-center gap-2 transition-all duration-300 font-sans cursor-pointer ${
                        isAdded
                          ? 'bg-green-600 text-white'
                          : 'bg-caramel text-bg-dark hover:bg-cream'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>ADDED</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" />
                          <span>ADD</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
