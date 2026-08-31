import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TESTIMONIALS } from '../data/products';
import { Quote, Heart } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Testimonials() {
  const sectionRef = useRef(null);
  const cardsRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardsRef.current.children,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%'
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-28 md:py-36 bg-bg-cream text-color-espresso-text relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 text-caramel uppercase text-xs tracking-[0.3em] font-semibold mb-3 font-sans">
            <Heart className="w-4 h-4 text-caramel fill-caramel" />
            <span>Community Voices</span>
          </div>

          <h2 className="font-serif text-4xl sm:text-6xl md:text-7xl tracking-tight leading-[1.05] font-light text-color-espresso-text">
            LOVED BY <span className="italic font-normal text-caramel">COFFEE PEOPLE.</span>
          </h2>
        </div>

        {/* 3 Testimonial Cards */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10"
        >
          {TESTIMONIALS.map((item, index) => (
            <div
              key={index}
              className="bg-bg-cream-card/90 rounded-xl p-8 md:p-10 border border-color-border-light shadow-sm hover:shadow-xl hover:border-caramel/40 transition-all duration-500 flex flex-col justify-between group"
            >
              <div>
                <Quote className="w-8 h-8 text-caramel/60 mb-6 group-hover:text-caramel transition-colors" />
                <p className="font-serif text-xl sm:text-2xl text-color-espresso-text font-light leading-relaxed mb-8 italic">
                  {item.quote}
                </p>
              </div>

              <div className="pt-6 border-t border-color-border-light flex items-center justify-between">
                <div>
                  <h4 className="font-sans text-sm font-bold text-color-espresso-text">
                    {item.author}
                  </h4>
                  <span className="font-sans text-xs text-color-espresso-subtle">
                    {item.title}
                  </span>
                </div>
                <div className="flex gap-1 text-caramel">
                  {'★'.repeat(5)}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
