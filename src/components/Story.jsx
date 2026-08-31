import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { COFFEE_STORY_STEPS } from '../data/coffeeData';
import { Compass, Flame, Bean, Coffee } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Story() {
  const sectionRef = useRef(null);
  const stepsRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const stepItems = stepsRef.current.children;

      Array.from(stepItems).forEach((stepEl) => {
        gsap.fromTo(
          stepEl,
          { opacity: 0, y: 60 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: stepEl,
              start: 'top 80%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="story"
      ref={sectionRef}
      className="py-28 md:py-40 bg-coffee-dark text-coffee-cream relative overflow-hidden"
    >
      {/* Background Lighting Glow */}
      <div className="absolute top-1/3 left-10 w-80 h-80 bg-coffee-caramel/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-amber-900/10 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-24">
          <div className="inline-flex items-center gap-2 text-coffee-caramel uppercase text-xs tracking-[0.3em] font-semibold mb-4 font-sans">
            <Compass className="w-4 h-4" />
            <span>Craft & Heritage</span>
          </div>

          <h2 className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight text-coffee-cream font-light leading-[1.05]">
            FROM BEAN <br />
            <span className="italic font-normal text-coffee-gold">TO MOMENT.</span>
          </h2>
        </div>

        {/* Vertical Story Stages */}
        <div ref={stepsRef} className="relative flex flex-col space-y-24 md:space-y-32">
          
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-px bg-gradient-to-b from-transparent via-coffee-caramel/30 to-transparent pointer-events-none" />

          {COFFEE_STORY_STEPS.map((item, index) => {
            const isEven = index % 2 === 0;
            return (
              <div
                key={item.step}
                className={`relative flex flex-col md:flex-row items-center gap-8 md:gap-16 ${
                  isEven ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Visual Image Block */}
                <div className="w-full md:w-1/2">
                  <div className="relative rounded-lg overflow-hidden border border-coffee-caramel/20 group shadow-2xl bg-black/40">
                    <img
                      src={item.image}
                      onError={(e) => { e.target.src = item.fallbackImage; }}
                      alt={item.title}
                      className="w-full h-72 md:h-96 object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-coffee-dark/80 via-transparent to-transparent opacity-50" />
                    
                    <div className="absolute top-4 left-4 bg-coffee-dark/80 backdrop-blur-md px-3 py-1 rounded border border-coffee-caramel/30 text-coffee-caramel font-serif text-lg">
                      Stage {item.step}
                    </div>
                  </div>
                </div>

                {/* Timeline Center Node (Desktop) */}
                <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-coffee-dark border-2 border-coffee-caramel items-center justify-center text-coffee-caramel font-serif text-sm font-bold z-10 shadow-xl">
                  {item.step}
                </div>

                {/* Narrative Text Block */}
                <div className="w-full md:w-1/2 text-left">
                  <span className="text-xs font-semibold uppercase tracking-[0.3em] text-coffee-caramel block mb-2 font-sans">
                    {item.subtitle}
                  </span>
                  <h3 className="font-serif text-3xl sm:text-4xl text-coffee-cream font-light mb-4">
                    {item.title}
                  </h3>
                  <p className="text-sm md:text-base text-coffee-muted leading-relaxed font-sans font-light">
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
