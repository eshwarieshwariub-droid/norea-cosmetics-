import React from 'react';

export default function Hero() {
  return (
    <section className="px-6 lg:px-20 py-16 flex flex-col items-center text-center bg-[#FAF8F5]">
      <span className="text-xs uppercase tracking-widest text-[#B6869D] mb-4 font-semibold">Skincare For Every You</span>
      <h1 className="font-serif text-4xl lg:text-6xl text-[#2E2E2E] max-w-3xl leading-tight mb-6">
        Healthy Skin Doesn't Have One Shade.
      </h1>
      <p className="text-[#2E2E2E]/80 max-w-xl text-base mb-10 leading-relaxed font-light">
        Created for every skin tone, every skin type, and every skincare journey. Real solutions for real skin, designed around your skin—not unrealistic beauty standards.
      </p>
      
      <div className="flex flex-col sm:flex-row gap-4 mb-16">
        <button className="bg-[#D97C8D] hover:bg-[#C66578] text-white px-8 py-3.5 rounded-full font-medium transition-all shadow-sm">
          Start Your Routine
        </button>
        <button className="border border-[#D97C8D] text-[#D97C8D] hover:bg-[#D97C8D]/10 px-8 py-3.5 rounded-full font-medium transition-all">
          Shop Best Sellers
        </button>
      </div>

      {/* Small Trust Bar */}
      <div className="grid grid-cols-2 md:grid-cols-6 gap-6 border-t border-[#E8E8E8] pt-10 text-xs text-[#2E2E2E]/70 font-medium w-full max-w-5xl">
        <div>✓ Cruelty Free</div>
        <div>✓ Dermatologist Mindset</div>
        <div>✓ Suitable for Multiple Skin Types</div>
        <div>✓ Gentle Formulas</div>
        <div>✓ Transparent Ingredients</div>
        <div>✓ Minimal Fragrance</div>
      </div>
    </section>
  );
}