import React, { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useImageSequence } from '../hooks/useImageSequence';
import { ChevronDown, Coffee } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSequence({ onOpenCart }) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const textRef = useRef(null);
  const scrollIndicatorRef = useRef(null);
  const [currentFrameNum, setCurrentFrameNum] = useState(1);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  // Load 120 zero-padded 4-digit frames (/assets/coffee/frame_0001.jpg - frame_0120.jpg)
  const { isLoaded, progress, loadedFramesCount, renderFrame } = useImageSequence(120, '/assets/coffee/frame_', 4);

  // Check prefers-reduced-motion
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (e) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  // Subtle 3D mouse parallax tilt
  const handleMouseMove = (e) => {
    if (!canvasRef.current || prefersReducedMotion) return;
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    const x = (clientX / innerWidth - 0.5) * 2;
    const y = (clientY / innerHeight - 0.5) * 2;

    canvasRef.current.style.transform = `perspective(1000px) rotateX(${y * -2.5}deg) rotateY(${x * 2.5}deg) scale(1.02)`;
  };

  const handleMouseLeave = () => {
    if (!canvasRef.current) return;
    canvasRef.current.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1.02)';
  };

  useEffect(() => {
    if (!isLoaded || !canvasRef.current || !containerRef.current) return;

    // Render initial frame (Frame 0001)
    renderFrame(canvasRef.current, 0);

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top top',
        end: '+=500%', // 500vh pin space
        pin: true,
        scrub: 0.5, // Smooth 0.5 scrub value as requested
        anticipatePin: 1,
        onUpdate: (self) => {
          // Map scroll progress (0.0 to 1.0) -> Frame index (0 to 119)
          const targetFrame = Math.min(119, Math.max(0, Math.floor(self.progress * 119)));
          renderFrame(canvasRef.current, targetFrame);
          setCurrentFrameNum(targetFrame + 1);

          // Hero text fades away as scrolling progresses
          if (textRef.current) {
            const textOpacity = Math.max(0, 1 - self.progress * 2.2);
            const textY = -self.progress * 220;
            textRef.current.style.opacity = textOpacity;
            textRef.current.style.transform = `translateY(${textY}px) scale(${1 - self.progress * 0.1})`;
            textRef.current.style.pointerEvents = textOpacity < 0.1 ? 'none' : 'auto';
          }

          // Scroll indicator appears near the end of the pinned hero
          if (scrollIndicatorRef.current) {
            const indicatorOpacity = self.progress > 0.8 ? (self.progress - 0.8) / 0.2 : 0;
            scrollIndicatorRef.current.style.opacity = indicatorOpacity;
          }
        }
      });
    }, containerRef);

    const handleResize = () => {
      ScrollTrigger.refresh();
      renderFrame(canvasRef.current, currentFrameNum - 1);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      ctx.revert();
      window.removeEventListener('resize', handleResize);
    };
  }, [isLoaded, renderFrame, prefersReducedMotion]);

  const scrollToNext = () => {
    const introSection = document.getElementById('intro');
    if (introSection) {
      introSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full h-screen overflow-hidden bg-bg-dark flex items-center justify-center select-none"
    >
      {/* HTML5 Canvas for 120-frame scroll animation */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full object-cover z-0 transition-transform duration-300 ease-out"
      />

      {/* Dark Vignette Overlay for Editorial Contrast */}
      <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-transparent to-bg-dark/60 z-10 pointer-events-none" />
      <div className="absolute inset-0 bg-radial-gradient from-transparent via-bg-dark/20 to-bg-dark/80 z-10 pointer-events-none" />

      {/* Frame Counter HUD */}
      {isLoaded && !prefersReducedMotion && (
        <div className="absolute top-24 right-8 z-20 hidden md:flex items-center gap-2 px-3 py-1.5 rounded bg-bg-dark/75 backdrop-blur-md border border-caramel/30 text-[10px] uppercase font-sans tracking-[0.25em] text-caramel shadow-xl">
          <span className="w-1.5 h-1.5 rounded-full bg-caramel animate-ping" />
          <span>FRAME {String(currentFrameNum).padStart(4, '0')} / 0120</span>
        </div>
      )}

      {/* Minimal Preloading Screen */}
      {!isLoaded && (
        <div className="absolute inset-0 z-50 bg-bg-dark flex flex-col items-center justify-center px-6">
          <div className="w-14 h-14 rounded-full bg-caramel/10 border border-caramel/30 flex items-center justify-center mb-6">
            <Coffee className="w-6 h-6 text-caramel animate-spin" />
          </div>

          <h2 className="font-serif text-3xl md:text-5xl tracking-widest text-cream font-bold mb-2">
            ATELIER COFFEE
          </h2>

          <p className="text-xs uppercase tracking-[0.35em] text-cream-muted mb-6 font-sans">
            LOADING EXPERIENCE...
          </p>

          {/* 0% -> 100% Progress Bar */}
          <div className="w-64 h-1 bg-white/10 rounded-full overflow-hidden mb-4">
            <div
              className="h-full bg-caramel transition-all duration-200 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="flex items-center justify-between w-64 text-xs font-sans text-cream-muted">
            <span>Loading {loadedFramesCount} / 120</span>
            <span className="font-serif text-base text-caramel font-semibold">{progress}%</span>
          </div>
        </div>
      )}

      {/* Hero Content Overlay */}
      <div
        ref={textRef}
        className="relative z-20 max-w-5xl mx-auto px-6 text-center flex flex-col items-center pt-16 md:pt-20 transition-all duration-100"
      >
        {/* Eyebrow */}
        <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full glass-card-dark border border-caramel/30 mb-6 animate-fade-in">
          <span className="w-2 h-2 rounded-full bg-caramel animate-pulse" />
          <span className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-caramel font-semibold">
            CRAFTED FOR YOUR MOMENT
          </span>
        </div>

        {/* Main Headline */}
        <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight text-cream font-light leading-[1.05] mb-6">
          YOUR DAILY <br className="hidden sm:block" />
          <span className="font-normal italic text-caramel-accent">DOSE OF</span> INDULGENCE.
        </h1>

        {/* Supporting Text */}
        <p className="max-w-xl text-sm md:text-base text-cream-muted font-light leading-relaxed mb-10 tracking-wide font-sans">
          Rich espresso, creamy texture and irresistible caramel, crafted into a moment worth slowing down for.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
          <button
            onClick={scrollToNext}
            className="btn-primary w-full sm:w-auto py-4 px-8 text-xs tracking-[0.2em]"
          >
            EXPLORE COFFEE
          </button>
          <button
            onClick={onOpenCart}
            className="btn-secondary w-full sm:w-auto py-4 px-8 text-xs tracking-[0.2em]"
          >
            ORDER NOW
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        ref={scrollIndicatorRef}
        onClick={scrollToNext}
        className="absolute bottom-8 z-20 left-1/2 -translate-x-1/2 opacity-0 transform translate-y-4 flex flex-col items-center gap-2 cursor-pointer group"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-cream-muted group-hover:text-caramel transition-colors font-sans">
          Scroll To Discover
        </span>
        <div className="w-7 h-10 rounded-full border border-cream/30 flex items-center justify-center p-1 group-hover:border-caramel transition-colors">
          <ChevronDown className="w-4 h-4 text-caramel animate-bounce" />
        </div>
      </div>
    </section>
  );
}
