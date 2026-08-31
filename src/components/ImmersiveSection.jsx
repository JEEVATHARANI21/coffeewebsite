import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function ImmersiveSection() {
  const sectionRef = useRef(null);
  const imageRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Scale image 100% -> 108% on scroll
      gsap.fromTo(
        imageRef.current,
        { scale: 1 },
        {
          scale: 1.08,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
          }
        }
      );

      // Text subtle fade up
      gsap.fromTo(
        textRef.current.children,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%'
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-[70vh] md:h-[85vh] overflow-hidden flex items-center justify-center bg-bg-dark"
    >
      {/* Full-width Image with 100% -> 108% Scroll Zoom */}
      <img
        ref={imageRef}
        src="/assets/coffee/ezgif-frame-095.jpg"
        alt="Atmospheric Specialty Coffee Pour"
        className="absolute inset-0 w-full h-full object-cover z-0 origin-center"
      />

      {/* Dark Overlay for Editorial Depth */}
      <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-bg-dark/60 to-bg-dark/40 z-10" />
      <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px] z-10" />

      {/* Overlay Text Content */}
      <div
        ref={textRef}
        className="relative z-20 text-center max-w-4xl px-6 flex flex-col items-center"
      >
        <span className="text-xs uppercase tracking-[0.35em] text-caramel font-semibold mb-4 font-sans">
          The Atelier Ritual
        </span>

        <h2 className="font-serif text-5xl sm:text-7xl md:text-8xl tracking-tight text-cream font-light leading-[1.05] mb-6">
          SLOW DOWN. <br />
          <span className="italic font-normal text-caramel-accent">SIP BETTER.</span>
        </h2>

        <p className="text-base sm:text-xl text-cream-muted font-light tracking-wide font-sans max-w-lg">
          A little luxury in every cup. Crafted with patience, precision, and passion.
        </p>
      </div>
    </section>
  );
}
