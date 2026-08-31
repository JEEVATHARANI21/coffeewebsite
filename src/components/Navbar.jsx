import React, { useState, useEffect } from 'react';
import { Coffee, ShoppingBag, Menu as MenuIcon, X, ChevronRight } from 'lucide-react';

export default function Navbar({ cartCount = 0, onOpenCart }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out ${
          scrolled
            ? 'glass-dark py-4 shadow-2xl'
            : 'bg-gradient-to-b from-black/80 via-black/30 to-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          
          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => { e.preventDefault(); scrollToSection('hero'); }}
            className="flex items-center gap-3 group text-decoration-none"
          >
            <div className="w-10 h-10 rounded-full bg-coffee-caramel/15 border border-coffee-caramel/40 flex items-center justify-center text-coffee-caramel transition-transform duration-500 group-hover:scale-110">
              <Coffee className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-xl tracking-widest text-coffee-cream font-bold group-hover:text-coffee-caramel transition-colors">
                ATELIER
              </span>
              <span className="text-[9px] tracking-[0.35em] text-coffee-muted uppercase font-sans -mt-1">
                SPECIALTY COFFEE
              </span>
            </div>
          </a>

          {/* Center Navigation Links */}
          <nav className="hidden md:flex items-center space-x-9 text-xs tracking-[0.2em] font-semibold uppercase text-coffee-muted">
            <button
              onClick={() => scrollToSection('hero')}
              className="hover:text-coffee-caramel transition-colors link-underline bg-transparent border-0 cursor-pointer text-coffee-muted"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection('animation-section')}
              className="hover:text-coffee-caramel transition-colors link-underline bg-transparent border-0 cursor-pointer text-coffee-muted"
            >
              Our Coffee
            </button>
            <button
              onClick={() => scrollToSection('story')}
              className="hover:text-coffee-caramel transition-colors link-underline bg-transparent border-0 cursor-pointer text-coffee-muted"
            >
              Story
            </button>
            <button
              onClick={() => scrollToSection('products')}
              className="hover:text-coffee-caramel transition-colors link-underline bg-transparent border-0 cursor-pointer text-coffee-muted"
            >
              Products
            </button>
            <button
              onClick={() => scrollToSection('footer')}
              className="hover:text-coffee-caramel transition-colors link-underline bg-transparent border-0 cursor-pointer text-coffee-muted"
            >
              Contact
            </button>
          </nav>

          {/* Right Actions: Shop Now Button + Hamburger */}
          <div className="flex items-center gap-4">
            <button
              onClick={onOpenCart}
              className="btn-primary py-2.5 px-5 text-xs flex items-center gap-2 group shadow-xl"
            >
              <ShoppingBag className="w-4 h-4 transition-transform group-hover:scale-110" />
              <span className="hidden sm:inline">SHOP NOW</span>
              {cartCount > 0 && (
                <span className="ml-1 bg-coffee-dark text-coffee-caramel rounded-full text-[10px] w-5 h-5 flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-coffee-cream hover:text-coffee-caramel p-2 transition-colors bg-transparent border-0 cursor-pointer"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <div
        className={`fixed inset-0 z-40 bg-coffee-dark/95 backdrop-blur-xl flex flex-col justify-center px-10 transition-all duration-500 md:hidden ${
          mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex flex-col space-y-8 text-lg font-serif tracking-widest text-coffee-cream uppercase">
          <button
            onClick={() => scrollToSection('hero')}
            className="flex items-center justify-between text-left text-coffee-cream hover:text-coffee-caramel border-b border-white/10 pb-4 bg-transparent border-0 cursor-pointer"
          >
            <span>Home</span>
            <ChevronRight className="w-5 h-5 text-coffee-caramel" />
          </button>
          <button
            onClick={() => scrollToSection('animation-section')}
            className="flex items-center justify-between text-left text-coffee-cream hover:text-coffee-caramel border-b border-white/10 pb-4 bg-transparent border-0 cursor-pointer"
          >
            <span>Our Coffee</span>
            <ChevronRight className="w-5 h-5 text-coffee-caramel" />
          </button>
          <button
            onClick={() => scrollToSection('story')}
            className="flex items-center justify-between text-left text-coffee-cream hover:text-coffee-caramel border-b border-white/10 pb-4 bg-transparent border-0 cursor-pointer"
          >
            <span>Story</span>
            <ChevronRight className="w-5 h-5 text-coffee-caramel" />
          </button>
          <button
            onClick={() => scrollToSection('products')}
            className="flex items-center justify-between text-left text-coffee-cream hover:text-coffee-caramel border-b border-white/10 pb-4 bg-transparent border-0 cursor-pointer"
          >
            <span>Products</span>
            <ChevronRight className="w-5 h-5 text-coffee-caramel" />
          </button>
          <button
            onClick={() => scrollToSection('footer')}
            className="flex items-center justify-between text-left text-coffee-cream hover:text-coffee-caramel border-b border-white/10 pb-4 bg-transparent border-0 cursor-pointer"
          >
            <span>Contact</span>
            <ChevronRight className="w-5 h-5 text-coffee-caramel" />
          </button>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col gap-4">
          <button
            onClick={() => { setMobileMenuOpen(false); onOpenCart(); }}
            className="btn-primary w-full py-4 text-center justify-center text-sm"
          >
            SHOP COFFEE SELECTION
          </button>
        </div>
      </div>
    </>
  );
}
