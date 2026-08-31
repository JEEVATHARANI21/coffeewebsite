import React, { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useImageSequence } from '../hooks/useImageSequence';
import { Coffee, Sparkles, Award, Compass, Flame, ArrowRight, Snowflake } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function ScrollAnimation({ onOpenCart }) {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const overlayRef = useRef(null);
  const [currentFrameNum, setCurrentFrameNum] = useState(1);
  const [activePhase, setActivePhase] = useState(1);

  const { isLoaded, progress, loadedCount, renderFrame } = useImageSequence(120, '/assets/coffee/frame-');

  useEffect(() => {
    if (!isLoaded || !canvasRef.current || !sectionRef.current) return;

    // Draw initial frame (Frame 1) immediately on load
    renderFrame(canvasRef.current, 0);

    let triggerInstance = null;

    const ctx = gsap.context(() => {
      triggerInstance = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: '+=500%', // 500vh pinned scroll distance
        pin: true,
        pinSpacing: true,
        scrub: 0.5, // Smooth, real-time scroll scrub
        anticipatePin: 1,
        onUpdate: (self) => {
          // Calculate current frame index (0 to 119) from scroll progress (0.0 to 1.0)
          const frameIndex = Math.min(119, Math.max(0, Math.floor(self.progress * 119)));
          renderFrame(canvasRef.current, frameIndex);
          const currentFrame = frameIndex + 1;
          setCurrentFrameNum(currentFrame);

          // 6-Phase Scroll Story mapping
          if (currentFrame <= 15) {
            setActivePhase(1); // Phase 01 — Intro (Frames 1–15)
          } else if (currentFrame <= 35) {
            setActivePhase(2); // Phase 02 — Product Reveal (Frames 16–35)
          } else if (currentFrame <= 60) {
            setActivePhase(3); // Phase 03 — Caramel (Frames 36–60)
          } else if (currentFrame <= 85) {
            setActivePhase(4); // Phase 04 — Ice & Coffee (Frames 61–85)
          } else if (currentFrame <= 105) {
            setActivePhase(5); // Phase 05 — Hero Shot (Frames 86–105)
          } else {
            setActivePhase(6); // Phase 06 — Final Shot (Frames 106–120)
          }
        }
      });

      // Recalculate ScrollTrigger offsets after pin spacer creation
      ScrollTrigger.refresh();
    }, sectionRef);

    const refreshTimer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 150);

    const handleResize = () => {
      ScrollTrigger.refresh();
      renderFrame(canvasRef.current, currentFrameNum - 1);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      clearTimeout(refreshTimer);
      ctx.revert();
      window.removeEventListener('resize', handleResize);
    };
  }, [isLoaded, renderFrame]);

  return (
    <section
      id="animation-section"
      ref={sectionRef}
      className="relative w-full h-screen overflow-hidden bg-coffee-dark flex items-center justify-center select-none"
    >
      {/* HTML5 Canvas for 120-frame image sequence with stable containment */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-0"
      />

      {/* Background Radial Glow Overlay */}
      <div className="absolute inset-0 bg-radial-gradient from-transparent via-coffee-dark/20 to-coffee-dark/85 z-10 pointer-events-none" />

      {/* Frame Counter HUD */}
      {isLoaded && (
        <div className="absolute top-24 right-8 z-20 hidden md:flex items-center gap-2 px-3.5 py-1.5 rounded bg-coffee-dark/80 backdrop-blur-md border border-coffee-caramel/30 text-[10px] uppercase font-sans tracking-[0.25em] text-coffee-caramel shadow-xl">
          <span className="w-1.5 h-1.5 rounded-full bg-coffee-caramel animate-ping" />
          <span>FRAME {String(currentFrameNum).padStart(3, '0')} / 120</span>
        </div>
      )}

      {/* Loading Screen Overlay */}
      {!isLoaded && (
        <div className="absolute inset-0 z-50 bg-coffee-dark flex flex-col items-center justify-center px-6">
          <div className="w-14 h-14 rounded-full bg-coffee-caramel/10 border border-coffee-caramel/30 flex items-center justify-center mb-6">
            <Coffee className="w-6 h-6 text-coffee-caramel animate-spin" />
          </div>

          <h2 className="font-serif text-3xl md:text-5xl tracking-widest text-coffee-cream font-bold mb-2">
            ATELIER COFFEE
          </h2>

          <p className="text-xs uppercase tracking-[0.35em] text-coffee-muted mb-6 font-sans">
            PRELOADING 120 CINEMATIC FRAMES...
          </p>

          {/* Progress Bar 0% -> 100% */}
          <div className="w-64 h-1.5 bg-white/10 rounded-full overflow-hidden mb-4">
            <div
              className="h-full bg-coffee-caramel transition-all duration-200 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="flex items-center justify-between w-64 text-xs font-sans text-coffee-muted">
            <span>Loading {loadedCount} / 120</span>
            <span className="font-serif text-base text-coffee-caramel font-semibold">{progress}%</span>
          </div>
        </div>
      )}

      {/* Dynamic Text Overlays (6-Phase Scroll Story) */}
      {isLoaded && (
        <div
          ref={overlayRef}
          className="relative z-20 max-w-4xl mx-auto px-6 text-center flex flex-col items-center pointer-events-none"
        >
          {/* Phase 01: Intro (Frames 1–15) */}
          {activePhase === 1 && (
            <div className="animate-fade-in flex flex-col items-center">
              <div className="inline-flex items-center gap-2 text-coffee-caramel uppercase text-xs tracking-[0.3em] font-semibold mb-4 font-sans">
                <Sparkles className="w-4 h-4" />
                <span>PHASE 01 — INTRO</span>
              </div>
              <h2 className="font-serif text-4xl sm:text-6xl md:text-7xl text-coffee-cream font-light tracking-tight mb-4 leading-tight">
                A NEW WAY TO <br />
                <span className="italic font-normal text-coffee-gold">EXPERIENCE COFFEE</span>
              </h2>
              <p className="text-sm md:text-base text-coffee-muted max-w-md font-sans leading-relaxed font-light">
                ICED CARAMEL LATTE
              </p>
            </div>
          )}

          {/* Phase 02: Product Reveal (Frames 16–35) */}
          {activePhase === 2 && (
            <div className="animate-fade-in flex flex-col items-center">
              <div className="inline-flex items-center gap-2 text-coffee-caramel uppercase text-xs tracking-[0.3em] font-semibold mb-4 font-sans">
                <Award className="w-4 h-4" />
                <span>PHASE 02 — PRODUCT REVEAL</span>
              </div>
              <h2 className="font-serif text-4xl sm:text-6xl md:text-7xl text-coffee-cream font-light tracking-tight mb-4 leading-tight">
                ICED CARAMEL <br />
                <span className="italic font-normal text-coffee-gold">LATTE</span>
              </h2>
              <p className="text-sm md:text-base text-coffee-muted max-w-md font-sans leading-relaxed font-light">
                Smooth. Cold. Caramelized.
              </p>
            </div>
          )}

          {/* Phase 03: Caramel (Frames 36–60) */}
          {activePhase === 3 && (
            <div className="animate-fade-in flex flex-col items-center">
              <div className="inline-flex items-center gap-2 text-coffee-caramel uppercase text-xs tracking-[0.3em] font-semibold mb-4 font-sans">
                <Flame className="w-4 h-4" />
                <span>PHASE 03 — CARAMEL</span>
              </div>
              <h2 className="font-serif text-4xl sm:text-6xl md:text-7xl text-coffee-cream font-light tracking-tight mb-4 leading-tight">
                RICH <br />
                <span className="italic font-normal text-coffee-gold">CARAMEL</span>
              </h2>
              <p className="text-sm md:text-base text-coffee-muted max-w-md font-sans leading-relaxed font-light">
                Hand-cooked artisanal sea-salt caramel infusion.
              </p>
            </div>
          )}

          {/* Phase 04: Ice & Coffee (Frames 61–85) */}
          {activePhase === 4 && (
            <div className="animate-fade-in flex flex-col items-center">
              <div className="inline-flex items-center gap-2 text-coffee-caramel uppercase text-xs tracking-[0.3em] font-semibold mb-4 font-sans">
                <Snowflake className="w-4 h-4" />
                <span>PHASE 04 — ICE & COFFEE</span>
              </div>
              <h2 className="font-serif text-4xl sm:text-6xl md:text-7xl text-coffee-cream font-light tracking-tight mb-4 leading-tight">
                COLD. CREAMY. <br />
                <span className="italic font-normal text-coffee-gold">SMOOTH.</span>
              </h2>
              <p className="text-sm md:text-base text-coffee-muted max-w-md font-sans leading-relaxed font-light">
                Micro-foamed milk poured over slow-steeped Arabica espresso.
              </p>
            </div>
          )}

          {/* Phase 05: Hero Shot (Frames 86–105) */}
          {activePhase === 5 && (
            <div className="animate-fade-in flex flex-col items-center">
              <div className="inline-flex items-center gap-2 text-coffee-caramel uppercase text-xs tracking-[0.3em] font-semibold mb-4 font-sans">
                <Compass className="w-4 h-4" />
                <span>PHASE 05 — HERO SHOT</span>
              </div>
              <h2 className="font-serif text-4xl sm:text-6xl md:text-7xl text-coffee-cream font-light tracking-tight mb-4 leading-tight">
                CRAFTED FOR <br />
                <span className="italic font-normal text-coffee-gold">EVERY SIP</span>
              </h2>
              <p className="text-sm md:text-base text-coffee-muted max-w-md font-sans leading-relaxed font-light">
                Elevating your daily beverage ritual.
              </p>
            </div>
          )}

          {/* Phase 06: Final Shot (Frames 106–120) */}
          {activePhase === 6 && (
            <div className="animate-fade-in flex flex-col items-center pointer-events-auto">
              <div className="inline-flex items-center gap-2 text-coffee-caramel uppercase text-xs tracking-[0.3em] font-semibold mb-4 font-sans">
                <Sparkles className="w-4 h-4" />
                <span>PHASE 06 — FINAL SHOT</span>
              </div>
              <h2 className="font-serif text-4xl sm:text-6xl md:text-7xl text-coffee-cream font-light tracking-tight mb-6 leading-tight">
                TASTE THE <br />
                <span className="italic font-normal text-coffee-gold">MOMENT</span>
              </h2>
              <p className="text-sm md:text-base text-coffee-muted max-w-md font-sans leading-relaxed mb-8 font-light">
                The perfect brew, delivered cold.
              </p>
              <button
                onClick={() => {
                  const storySection = document.getElementById('story');
                  if (storySection) storySection.scrollIntoView({ behavior: 'smooth' });
                }}
                className="btn-primary py-4 px-8 text-xs tracking-[0.2em] flex items-center gap-3 shadow-2xl"
              >
                <span>EXPLORE COFFEE STORY</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
