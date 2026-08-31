import React, { useState } from 'react';
import { Coffee, ArrowRight, Instagram, Twitter, Facebook, Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 4000);
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer id="footer" className="bg-coffee-dark text-coffee-cream border-t border-coffee-caramel/20 relative pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Top 4-Column Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          
          {/* Col 1: Brand Info (Col 1-4) */}
          <div className="md:col-span-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-coffee-caramel/10 border border-coffee-caramel/40 flex items-center justify-center text-coffee-caramel">
                  <Coffee className="w-5 h-5" />
                </div>
                <div className="flex flex-col">
                  <span className="font-serif text-2xl tracking-widest text-coffee-cream font-bold">
                    ATELIER
                  </span>
                  <span className="text-[10px] tracking-[0.35em] text-coffee-muted uppercase font-sans -mt-1">
                    SPECIALTY COFFEE
                  </span>
                </div>
              </div>

              <p className="text-xs text-coffee-muted font-sans leading-relaxed max-w-sm mb-8 font-light">
                Uncompromising specialty coffee crafted through 9-bar pressure extraction, micro-batch roasting, and 3D visual storytelling.
              </p>
            </div>

            {/* Social Icons */}
            <div className="flex items-center space-x-4 text-coffee-muted">
              <a href="#instagram" className="hover:text-coffee-caramel transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#twitter" className="hover:text-coffee-caramel transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#facebook" className="hover:text-coffee-caramel transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Col 2: Navigation Links (Col 5-6) */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="font-serif text-lg text-coffee-cream font-medium tracking-wide">
              Navigation
            </h4>
            <ul className="space-y-3 text-xs font-sans text-coffee-muted uppercase tracking-[0.15em] list-none p-0">
              <li>
                <button onClick={() => scrollToSection('hero')} className="hover:text-coffee-caramel transition-colors bg-transparent border-0 cursor-pointer p-0 text-left text-coffee-muted">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('animation-section')} className="hover:text-coffee-caramel transition-colors bg-transparent border-0 cursor-pointer p-0 text-left text-coffee-muted">
                  Our Coffee
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('story')} className="hover:text-coffee-caramel transition-colors bg-transparent border-0 cursor-pointer p-0 text-left text-coffee-muted">
                  Story
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('products')} className="hover:text-coffee-caramel transition-colors bg-transparent border-0 cursor-pointer p-0 text-left text-coffee-muted">
                  Products
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Contact Info (Col 7-8) */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-serif text-lg text-coffee-cream font-medium tracking-wide">
              Contact & Location
            </h4>
            <div className="space-y-3 text-xs font-sans text-coffee-muted leading-relaxed">
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-coffee-caramel flex-shrink-0" />
                <span>Atelier Roastery, 45 Alpine Estate Ave</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-coffee-caramel flex-shrink-0" />
                <span>+91 (800) 456-7890</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-coffee-caramel flex-shrink-0" />
                <span>concierge@ateliercoffee.com</span>
              </div>
            </div>
          </div>

          {/* Col 4: Newsletter (Col 9-12) */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-serif text-lg text-coffee-cream font-medium tracking-wide">
              The Gazette
            </h4>
            <p className="text-xs text-coffee-muted font-sans leading-relaxed font-light">
              Subscribe to receive exclusive micro-lot roast release invitations.
            </p>

            <form onSubmit={handleSubscribe} className="flex items-center">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="w-full bg-coffee-espresso border border-white/15 px-4 py-3 text-xs text-coffee-cream focus:outline-none focus:border-coffee-caramel rounded-l font-sans"
                required
              />
              <button
                type="submit"
                className="btn-primary py-3 px-4 rounded-r rounded-l-none text-xs border-l-0"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {subscribed && (
              <span className="text-xs text-coffee-caramel font-sans block animate-fade-in">
                Thank you for subscribing to Atelier Gazette.
              </span>
            )}
          </div>

        </div>

        {/* Bottom Rights */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-sans text-coffee-muted">
          <p>© 2026 Atelier Coffee Brand. All rights reserved.</p>
          <p className="text-[11px] text-coffee-muted/70">
            Designed for Coffee Connoisseurs & Motion Aesthetics.
          </p>
        </div>

      </div>
    </footer>
  );
}
