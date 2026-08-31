import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sparkles, Coffee } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function BrandSection() {
  const sectionRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        textRef.current.children,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.25,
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
      className="relative py-32 md:py-48 bg-coffee-dark text-coffee-cream overflow-hidden flex items-center justify-center text-center"
    >
      {/* Background Animated Subtle Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[750px] h-[750px] bg-coffee-caramel/15 rounded-full blur-[180px] pointer-events-none" />

      {/* Decorative Overlay */}
      <div className="absolute inset-0 bg-noise opacity-15 pointer-events-none" />

      <div ref={textRef} className="relative z-10 max-w-4xl px-6 flex flex-col items-center">
        
        <div className="w-12 h-12 rounded-full bg-coffee-caramel/15 border border-coffee-caramel/40 flex items-center justify-center text-coffee-caramel mb-8 animate-bounce">
          <Coffee className="w-6 h-6" />
        </div>

        <span className="text-xs uppercase tracking-[0.35em] text-coffee-caramel font-semibold mb-6 font-sans">
          The Atelier Philosophy
        </span>

        <h2 className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight text-coffee-cream font-light leading-[1.05] mb-8">
          “CRAFTED FOR THOSE WHO <br />
          <span className="italic font-normal text-coffee-gold">APPRECIATE EVERY SIP.”</span>
        </h2>

        <p className="text-base sm:text-xl text-coffee-muted font-light max-w-xl font-sans leading-relaxed">
          A commitment to micro-batch perfection, uncompromised Arabica sourcing, and cinematic coffee storytelling.
        </p>

      </div>
    </section>
  );
}
