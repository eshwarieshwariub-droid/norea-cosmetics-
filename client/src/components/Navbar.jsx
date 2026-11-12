import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { ShoppingBag, Search, Sparkles, Menu, X, Heart } from 'lucide-react';

export default function Navbar({ onSearchChange, searchQuery }) {
  const { totalItems, openCart } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Best Sellers', href: '#bestsellers' },
    { label: 'Skin Concerns', href: '#concerns' },
    { label: 'Complexion Spectrum', href: '#complexion' },
    { label: 'AM/PM Ritual', href: '#routine' },
    { label: 'Active Ingredients', href: '#ingredients' },
    { label: 'Clinical Results', href: '#results' },
    { label: 'Reviews', href: '#reviews' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full transition-all duration-300">
      {/* Editorial Announcement Bar */}
      <div className="bg-charcoal-900 text-cream-100 text-[11px] uppercase tracking-[0.2em] py-2 px-4 text-center font-medium flex items-center justify-center gap-3">
        <Sparkles className="w-3.5 h-3.5 text-dustyRose-300 animate-pulse" />
        <span>Complimentary Pan-India Express Delivery Over ₹2,500</span>
        <span className="hidden sm:inline opacity-40">•</span>
        <span className="hidden sm:inline text-dustyRose-200">Use Code <strong className="text-white tracking-widest">NOREA10</strong> for 10% Off</span>
        <Sparkles className="w-3.5 h-3.5 text-dustyRose-300 animate-pulse" />
      </div>

      {/* Main Glass Navigation Bar */}
      <nav
        className={`w-full px-4 sm:px-8 lg:px-12 py-3.5 sm:py-4 transition-all duration-300 border-b ${
          isScrolled
            ? 'glass-panel shadow-sm border-cream-300/80'
            : 'bg-[#FAF7F2]/95 border-cream-200 backdrop-blur-sm'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-charcoal-700 hover:text-charcoal-900 focus:outline-none"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          {/* Luxury Brand Monogram / Wordmark */}
          <a href="#" className="flex flex-col items-center group text-center">
            <span className="font-serif text-2xl sm:text-3xl tracking-[0.22em] text-charcoal-900 font-normal uppercase group-hover:text-dustyRose-500 transition-colors duration-300">
              NORYAE
            </span>
            <span className="text-[9px] uppercase tracking-[0.35em] text-charcoal-500 font-sans -mt-1 group-hover:text-dustyRose-400 transition-colors">
              Norea Cosmetics • Haute Beauté
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[12px] uppercase tracking-[0.16em] text-charcoal-700 hover:text-dustyRose-500 transition-colors duration-200 font-medium relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-dustyRose-400 hover:after:w-full after:transition-all after:duration-300"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Actions: Search, Wishlist, Bag Drawer */}
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Search Input toggle */}
            <div className="relative">
              {searchOpen ? (
                <div className="flex items-center bg-white/90 border border-cream-300 rounded-full px-3 py-1 shadow-sm">
                  <Search className="w-4 h-4 text-charcoal-400 mr-2" />
                  <input
                    type="text"
                    placeholder="Search elixir, cream..."
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    className="w-28 sm:w-44 text-xs bg-transparent focus:outline-none text-charcoal-800 placeholder-charcoal-400"
                    autoFocus
                  />
                  <button
                    onClick={() => {
                      setSearchOpen(false);
                      onSearchChange('');
                    }}
                    className="text-charcoal-400 hover:text-charcoal-700 ml-1"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setSearchOpen(true)}
                  className="p-2 text-charcoal-700 hover:text-dustyRose-500 transition-colors duration-200 rounded-full hover:bg-cream-200/50"
                  title="Search catalog"
                  aria-label="Search"
                >
                  <Search className="w-5 h-5 stroke-[1.6]" />
                </button>
              )}
            </div>

            {/* Vanity Bag Drawer Trigger */}
            <button
              onClick={openCart}
              className="relative flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full bg-charcoal-900 text-cream-100 hover:bg-dustyRose-500 transition-all duration-300 shadow-sm group"
              aria-label="Shopping Vanity Bag"
            >
              <ShoppingBag className="w-4 h-4 group-hover:scale-110 transition-transform duration-200" />
              <span className="hidden sm:inline text-[11px] uppercase tracking-[0.15em] font-medium">Bag</span>
              <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-dustyRose-300 text-charcoal-900 font-bold text-[11px]">
                {totalItems}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-4 pt-4 pb-2 border-t border-cream-300/80 flex flex-col gap-3 bg-cream-50/95 px-2 rounded-xl">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-xs uppercase tracking-[0.16em] text-charcoal-700 hover:text-dustyRose-500 py-1.5 px-2 rounded transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
}
