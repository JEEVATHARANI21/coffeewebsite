'use client';

import React, { useState } from 'react';
import { ArrowRight, Sparkles, Instagram, Twitter, Facebook } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 4000);
  };

  return (
    <footer className="bg-black text-white border-t border-strawberry-red/20 relative pt-20 pb-12 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-strawberry-red/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* 4 Column Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          
          {/* Column 1: Brand (Col 1-4) */}
          <div className="md:col-span-4 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-strawberry-red/20 border border-strawberry-red/40 flex items-center justify-center text-strawberry-red">
                <Sparkles className="w-5 h-5" />
              </div>
              <span className="font-outfit text-2xl font-black tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-strawberry-red via-strawberry-accent to-glow-gold">
                PRIMO STRAWBERRY
              </span>
            </div>

            <p className="text-xs text-gray-400 font-light leading-relaxed max-w-sm">
              Unleash the explosion. A high-end luxury beverage commercial aesthetic blending alpine berries and single-origin Arabica espresso.
            </p>

            <div className="flex items-center space-x-4 text-gray-400">
              <a href="#instagram" className="hover:text-strawberry-red transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#twitter" className="hover:text-strawberry-red transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#facebook" className="hover:text-strawberry-red transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Column 2: Shop (Col 5-6) */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="font-outfit text-sm font-bold uppercase tracking-[0.2em] text-strawberry-red">
              SHOP
            </h4>
            <ul className="space-y-2.5 text-xs text-gray-400 uppercase tracking-widest list-none p-0">
              <li><a href="#buy" className="hover:text-white transition-colors">Primo Strawberry</a></li>
              <li><a href="#details" className="hover:text-white transition-colors">Micro-Batch Roast</a></li>
              <li><a href="#freshness" className="hover:text-white transition-colors">Cold-Sealed Pack</a></li>
              <li><a href="#buy" className="hover:text-white transition-colors">Gift Edition</a></li>
            </ul>
          </div>

          {/* Column 3: Support (Col 7-8) */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="font-outfit text-sm font-bold uppercase tracking-[0.2em] text-strawberry-red">
              SUPPORT
            </h4>
            <ul className="space-y-2.5 text-xs text-gray-400 uppercase tracking-widest list-none p-0">
              <li><a href="#top" className="hover:text-white transition-colors">Express Delivery</a></li>
              <li><a href="#top" className="hover:text-white transition-colors">Sustainability</a></li>
              <li><a href="#top" className="hover:text-white transition-colors">Store Locator</a></li>
              <li><a href="#top" className="hover:text-white transition-colors">Contact Us</a></li>
            </ul>
          </div>

          {/* Column 4: Newsletter (Col 9-12) */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-outfit text-sm font-bold uppercase tracking-[0.2em] text-strawberry-red">
              THE PRIMO CLUB
            </h4>
            <p className="text-xs text-gray-400 leading-relaxed font-light">
              Subscribe to receive exclusive batch release invitations and VIP tasting events.
            </p>

            <form onSubmit={handleSubmit} className="flex items-center max-w-sm">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="w-full bg-dark-card border border-strawberry-red/30 px-4 py-3 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-strawberry-red rounded-l font-sans"
                required
              />
              <button
                type="submit"
                className="px-5 py-3 bg-strawberry-red text-white hover:bg-glow-gold hover:text-black transition-colors rounded-r border border-l-0 border-strawberry-red"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {subscribed && (
              <p className="text-xs text-glow-gold font-sans animate-fade-in">
                Thank you for joining the Primo Club.
              </p>
            )}
          </div>

        </div>

        {/* Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500 font-mono">
          <p>© 2026 Primo Strawberry. All rights reserved.</p>
          <p className="text-[11px] text-gray-600">
            Crafted for High-End Luxury Beverage Commercials.
          </p>
        </div>

      </div>
    </footer>
  );
}
