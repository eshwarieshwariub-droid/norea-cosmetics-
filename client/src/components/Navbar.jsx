import React from 'react';
import { Search, ShoppingBag, User } from 'lucide-react';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-[#FAF8F5]/90 backdrop-blur-md border-b border-[#E8E8E8] px-6 lg:px-16 py-4 flex items-center justify-between transition-all">
      <div className="font-serif tracking-widest text-xl font-bold text-[#2E2E2E]">NORYAE</div>
      <nav className="hidden lg:flex items-center space-x-8 text-sm font-medium text-[#2E2E2E]">
        <a href="#shop" className="hover:text-[#D97C8D] transition-colors">Shop</a>
        <a href="#skin-quiz" className="hover:text-[#D97C8D] transition-colors">Skin Quiz</a>
        <a href="#routine-builder" className="hover:text-[#D97C8D] transition-colors">Routine Builder</a>
        <a href="#ingredients" className="hover:text-[#D97C8D] transition-colors">Ingredients</a>
        <a href="#results" className="hover:text-[#D97C8D] transition-colors">Before & After</a>
        <a href="#reviews" className="hover:text-[#D97C8D] transition-colors">Reviews</a>
        <a href="#about" className="hover:text-[#D97C8D] transition-colors">About</a>
      </nav>
      <div className="flex items-center space-x-6 text-[#2E2E2E]">
        <Search className="w-5 h-5 cursor-pointer hover:text-[#D97C8D] transition-colors" />
        <User className="w-5 h-5 cursor-pointer hover:text-[#D97C8D] transition-colors" />
        <div className="relative cursor-pointer">
          <ShoppingBag className="w-5 h-5 hover:text-[#D97C8D] transition-colors" />
          <span className="absolute -top-2 -right-2 bg-[#D97C8D] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">1</span>
        </div>
      </div>
    </header>
  );
}