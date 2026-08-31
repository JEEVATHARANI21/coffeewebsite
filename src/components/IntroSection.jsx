import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sparkles, Bean, Flame, Coffee } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function IntroSection() {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const imageRef = useRef(null);
  const featuresRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate Section Title & Lead Text
      gsap.fromTo(
        titleRef.current.children,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%'
          }
        }
      );

      // Floating Parallax on Coffee Image Frame
      gsap.fromTo(
        imageRef.current,
        { y: 80, scale: 0.95 },
        {
          y: -40,
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: imageRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
          }
        }
      );

      // Stagger Feature Cards Reveal
      gsap.fromTo(
        featuresRef.current.children,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: featuresRef.current,
            start: 'top 80%'
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="intro"
      ref={sectionRef}
      className="relative py-28 md:py-36 bg-bg-cream text-color-espresso-text overflow-hidden transition-colors"
    >
      {/* Decorative Subtle Grid Lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1c120e08_1px,transparent_1px),linear-gradient(to_bottom,#1c120e08_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header Block */}
        <div ref={titleRef} className="max-w-3xl mb-20">
          <div className="inline-flex items-center gap-2 text-caramel uppercase text-xs tracking-[0.3em] font-semibold mb-4 font-sans">
            <Sparkles className="w-4 h-4" />
            <span>Philosophy & Essence</span>
          </div>

          <h2 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight leading-[1.05] font-light text-color-espresso-text mb-8">
            MORE THAN <br />
            <span className="font-normal italic text-caramel">COFFEE.</span>
          </h2>

          <p className="text-lg md:text-xl font-light text-color-espresso-subtle leading-relaxed font-sans max-w-2xl">
            Every cup is a balance of rich espresso, smooth textures and carefully crafted flavor. We elevate your daily ritual into an unforgettable sensory experience.
          </p>
        </div>

        {/* Visual & Features Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Large Coffee Frame Image with Parallax */}
          <div className="lg:col-span-7 relative">
            <div className="relative rounded-lg overflow-hidden shadow-2xl group border border-black/10">
              <img
                ref={imageRef}
                src="/assets/coffee/ezgif-frame-045.jpg"
                alt="Crafted Specialty Coffee"
                className="w-full h-[450px] md:h-[580px] object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg-dark/80 via-transparent to-transparent opacity-60" />
              
              <div className="absolute bottom-8 left-8 right-8 text-cream">
                <span className="text-[10px] tracking-[0.3em] uppercase text-caramel font-sans font-bold block mb-1">
                  Atelier Roast No. 04
                </span>
                <p className="font-serif text-2xl md:text-3xl font-light">
                  Silky layers of velvet cream & espresso
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Three Feature Cards */}
          <div ref={featuresRef} className="lg:col-span-5 flex flex-col space-y-8">
            
            {/* Feature 01 */}
            <div className="p-8 rounded-lg bg-bg-cream-card/80 border border-color-border-light shadow-sm hover:border-caramel/40 transition-all duration-300 hover:shadow-md group">
              <div className="flex items-center justify-between mb-4">
                <span className="font-serif text-4xl text-caramel font-light">01</span>
                <div className="p-2.5 rounded-full bg-caramel/10 text-caramel group-hover:bg-caramel group-hover:text-bg-dark transition-colors">
                  <Bean className="w-5 h-5" />
                </div>
              </div>
              <h3 className="font-serif text-2xl text-color-espresso-text font-medium mb-2">
                Premium Beans
              </h3>
              <p className="text-sm text-color-espresso-subtle font-sans leading-relaxed">
                100% Arabica single-origin micro-lots, ethically harvested from sustainable high-altitude volcanic farms.
              </p>
            </div>

            {/* Feature 02 */}
            <div className="p-8 rounded-lg bg-bg-cream-card/80 border border-color-border-light shadow-sm hover:border-caramel/40 transition-all duration-300 hover:shadow-md group">
              <div className="flex items-center justify-between mb-4">
                <span className="font-serif text-4xl text-caramel font-light">02</span>
                <div className="p-2.5 rounded-full bg-caramel/10 text-caramel group-hover:bg-caramel group-hover:text-bg-dark transition-colors">
                  <Flame className="w-5 h-5" />
                </div>
              </div>
              <h3 className="font-serif text-2xl text-color-espresso-text font-medium mb-2">
                Crafted Fresh
              </h3>
              <p className="text-sm text-color-espresso-subtle font-sans leading-relaxed">
                Micro-batched weekly and extracted on demand with precise water ratio, temperature, and 9-bar pressure.
              </p>
            </div>

            {/* Feature 03 */}
            <div className="p-8 rounded-lg bg-bg-cream-card/80 border border-color-border-light shadow-sm hover:border-caramel/40 transition-all duration-300 hover:shadow-md group">
              <div className="flex items-center justify-between mb-4">
                <span className="font-serif text-4xl text-caramel font-light">03</span>
                <div className="p-2.5 rounded-full bg-caramel/10 text-caramel group-hover:bg-caramel group-hover:text-bg-dark transition-colors">
                  <Coffee className="w-5 h-5" />
                </div>
              </div>
              <h3 className="font-serif text-2xl text-color-espresso-text font-medium mb-2">
                Rich Flavor
              </h3>
              <p className="text-sm text-color-espresso-subtle font-sans leading-relaxed">
                Harmonious balance of deep roasted cacao, creamy textures, and house-infused sea-salt caramel finish.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
