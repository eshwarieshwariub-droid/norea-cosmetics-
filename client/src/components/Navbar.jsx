import { ArrowUpRight, Instagram } from 'lucide-react';
import { PRODUCT_DATA } from '../data/mockData';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 px-4 pt-3 sm:px-6">
      <nav className="max-w-6xl mx-auto rounded-full bg-[#FAF3EE]/80 backdrop-blur-xl border border-[#241814]/10 px-5 py-3 flex items-center justify-between shadow-[0_8px_30px_rgba(36,24,20,0.05)]">
        <a href="#" className="flex flex-col leading-none group">
          <span className="font-serif text-2xl sm:text-[26px] tracking-tight text-[#241814]">
            {PRODUCT_DATA.brand}
          </span>
          <span className="text-[8px] tracking-[0.26em] uppercase text-[#6B5850] mt-0.5">
            {PRODUCT_DATA.tagline}
          </span>
        </a>

        <div className="hidden md:flex items-center gap-8 text-xs font-medium tracking-wide text-[#5C4942]">
          <a href="#formula" className="hover:text-[#241814] transition-colors">
            The Formula
          </a>
          <a href="#ritual" className="hover:text-[#241814] transition-colors">
            How to Use & Results
          </a>
          <a href="#complexions" className="hover:text-[#241814] transition-colors">
            All Complexions
          </a>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={PRODUCT_DATA.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Follow noryāe on Instagram"
            className="p-2.5 rounded-full border border-[#241814]/15 bg-white/60 hover:bg-white text-[#241814] transition-all hover:scale-105"
          >
            <Instagram className="w-4 h-4" />
          </a>

          <a
            href={PRODUCT_DATA.amazonUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#241814] hover:bg-[#3A2821] text-[#FAF3EE] px-4 sm:px-5 py-2.5 text-xs font-semibold tracking-wide transition-all hover:scale-[1.03] shadow-md"
          >
            <span>Buy on Amazon</span>
            <span className="text-[#E8C872] font-bold">• {PRODUCT_DATA.price}</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#E8C872]" />
          </a>
        </div>
      </nav>
    </header>
  );
}