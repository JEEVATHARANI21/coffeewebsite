'use client';

import React, { useState, useEffect } from 'react';
import { ShoppingBag, Sparkles } from 'lucide-react';

interface NavbarProps {
  onOrderClick?: () => void;
}

export default function Navbar({ onOrderClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'glass-panel py-4 shadow-2xl border-b border-strawberry-red/30'
          : 'bg-gradient-to-b from-black/80 via-black/30 to-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        
        {/* Brand Logo with Custom SVG & Gradient Text */}
        <a href="#top" className="flex items-center gap-3 group text-decoration-none">
          <div className="w-10 h-10 rounded-full bg-strawberry-red/20 border border-strawberry-red/40 flex items-center justify-center text-strawberry-red transition-transform duration-500 group-hover:scale-110 group-hover:shadow-red-glow">
            {/* Custom Strawberry Lightning SVG Icon */}
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-5 h-5 text-strawberry-red group-hover:text-glow-gold transition-colors"
            >
              <path d="M12 2C11.5 2 11 2.5 11 3C11 3.55 11.45 4 12 4C14.21 4 16 5.79 16 8C16 8.55 16.45 9 17 9C17.55 9 18 8.55 18 8C18 4.69 15.31 2 12 2ZM12 6C8.69 6 6 8.69 6 12C6 16.5 12 22 12 22C12 22 18 16.5 18 12C18 8.69 15.31 6 12 6ZM12 15C10.34 15 9 13.66 9 12C9 10.34 10.34 9 12 9C13.66 9 15 10.34 15 12C15 13.66 13.66 15 12 15Z" />
            </svg>
          </div>

          <div className="flex flex-col">
            <span className="font-outfit text-xl font-black tracking-widest uppercase text-transparent bg-clip-text bg-gradient-to-r from-strawberry-red via-strawberry-accent to-glow-gold">
              PRIMO
            </span>
            <span className="text-[9px] tracking-[0.35em] text-gray-400 uppercase font-mono -mt-1">
              STRAWBERRY
            </span>
          </div>
        </a>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center space-x-10 text-xs font-semibold uppercase tracking-[0.2em] text-gray-300">
          <a href="#top" className="hover:text-strawberry-red transition-colors">
            Experience
          </a>
          <a href="#details" className="hover:text-strawberry-red transition-colors">
            Craft
          </a>
          <a href="#freshness" className="hover:text-strawberry-red transition-colors">
            Freshness
          </a>
          <a href="#buy" className="hover:text-strawberry-red transition-colors">
            Order
          </a>
        </nav>

        {/* Action Button with Glowing Hover Effect */}
        <button
          onClick={onOrderClick}
          className="relative inline-flex items-center justify-center gap-2.5 px-6 py-3 bg-gradient-to-r from-deep-crimson to-strawberry-red hover:from-strawberry-red hover:to-glow-gold text-white font-outfit text-xs font-bold uppercase tracking-[0.2em] rounded-sm transition-all duration-500 shadow-red-glow hover:shadow-gold-glow hover:-translate-y-0.5 border border-strawberry-red/50 cursor-pointer"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>ORDER NOW (₹130)</span>
        </button>

      </div>
    </header>
  );
}
