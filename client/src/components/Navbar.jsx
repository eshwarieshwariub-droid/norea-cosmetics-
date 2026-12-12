// client/src/components/Navbar.jsx
import { useState } from 'react';
import { ShoppingBag, Store, Search, Menu, X } from 'lucide-react';
import { BRAND_DATA } from '../data/mockData';

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'products', label: 'Our Products' },
  { id: 'concern', label: 'Shop' },
  { id: 'quiz', label: 'Find My Routine' },
  { id: 'ingredients', label: 'Ingredients' },
  { id: 'learn', label: 'Learn' },
  { id: 'about', label: 'Our Story' },
];

export default function Navbar({
  activePage,
  onNavigate,
  bagCount = 0,
  onOpenBag,
  searchQuery = '',
  onSearchChange,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const handleNavClick = (pageId) => {
    setMobileMenuOpen(false);
    if (onNavigate) onNavigate(pageId);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#080A09] text-[#F7F5EF] border-b border-[#4ECBA5]/20">
      {/* Top Announcement Bar */}
      <div className="bg-[#101513] border-b border-[#4ECBA5]/15 px-4 py-1.5 text-center text-[11px] font-medium tracking-wide text-[#78C2D4]">
        {BRAND_DATA?.announcement ||
          'Thoughtful daily skincare • Dispatched within 24–48 hours'}
      </div>

      {/* Main Header Row */}
      <div className="max-w-[76rem] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Left: Mobile Hamburger + Brand Logo */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-lg text-[#F7F5EF] hover:bg-white/10"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="text-left focus:outline-none"
          >
            <span className="font-serif text-xl sm:text-2xl tracking-[0.14em] text-[#F7F5EF] block leading-none">
              NORYAE
            </span>
            <span className="text-[9px] font-bold uppercase tracking-[0.22em] text-[#4ECBA5] block mt-0.5">
              Beauty. Balance. You.
            </span>
          </button>
        </div>

        {/* Center: Desktop Links */}
        <nav className="hidden lg:flex items-center gap-6">
          {NAV_LINKS.map((link) => {
            const isActive = activePage === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNavClick(link.id)}
                className={`text-xs font-semibold tracking-wide transition-colors py-1 border-b-2 ${
                  isActive
                    ? 'text-[#4ECBA5] border-[#4ECBA5]'
                    : 'text-[#F7F5EF]/85 border-transparent hover:text-[#4ECBA5]'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Right: Search, Dedicated Shop Icon, and Bag */}
        <div className="flex items-center gap-1.5 sm:gap-2.5">
          {/* Search Toggle */}
          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            className="p-2 rounded-full text-[#F7F5EF] hover:bg-white/10 transition-colors"
            aria-label="Search formulations"
            title="Search"
          >
            <Search className="w-4 h-4" />
          </button>

          {/* Dedicated Shop Icon Button (Purchasable Store) */}
          <button
            type="button"
            onClick={() => handleNavClick('shop')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
              activePage === 'shop'
                ? 'bg-[#4ECBA5] text-[#080A09] border-[#4ECBA5]'
                : 'border-[#4ECBA5]/45 text-[#F7F5EF] hover:border-[#4ECBA5] hover:text-[#4ECBA5]'
            }`}
            title="Shop available products"
          >
            <Store className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Shop</span>
          </button>

          {/* Shopping Bag Icon */}
          <button
            type="button"
            onClick={onOpenBag}
            className="relative p-2 rounded-full text-[#F7F5EF] hover:bg-white/10 transition-colors"
            aria-label="Open shopping bag"
            title="Shopping Bag"
          >
            <ShoppingBag className="w-4 h-4" />
            {bagCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[1.1rem] h-[1.1rem] px-1 rounded-full bg-[#4ECBA5] text-[#080A09] text-[10px] font-extrabold flex items-center justify-center">
                {bagCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Expandable Search Bar */}
      {searchOpen && (
        <div className="bg-[#0E1311] border-t border-[#4ECBA5]/20 px-4 py-3">
          <div className="max-w-xl mx-auto flex items-center gap-2">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                if (onSearchChange) onSearchChange(e.target.value);
                if (activePage !== 'products' && activePage !== 'shop') {
                  handleNavClick('products');
                }
              }}
              placeholder="Search cleanser, oat extract, dryness..."
              className="w-full px-4 py-2 rounded-full bg-[#151C19] border border-[#4ECBA5]/35 text-xs text-[#F7F5EF] placeholder:text-[#F7F5EF]/45 focus:outline-none focus:border-[#4ECBA5]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange && onSearchChange('')}
                className="text-xs text-[#4ECBA5] px-2"
              >
                Clear
              </button>
            )}
          </div>
        </div>
      )}

      {/* Mobile Slide-Down Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0B0E0D] border-t border-[#4ECBA5]/20 px-5 py-4 space-y-2">
          {NAV_LINKS.map((link) => {
            const isActive = activePage === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNavClick(link.id)}
                className={`block w-full text-left py-2.5 px-3 rounded-xl text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-[#4ECBA5]/15 text-[#4ECBA5]'
                    : 'text-[#F7F5EF] hover:bg-white/5'
                }`}
              >
                {link.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => handleNavClick('shop')}
            className={`flex items-center gap-2 w-full text-left py-2.5 px-3 rounded-xl text-sm font-semibold transition-colors ${
              activePage === 'shop'
                ? 'bg-[#4ECBA5] text-[#080A09]'
                : 'text-[#4ECBA5] border border-[#4ECBA5]/30 mt-2'
            }`}
          >
            <Store className="w-4 h-4" />
            <span>Shop Available Formulations</span>
          </button>
        </div>
      )}
    </header>
  );
}