import React, { useState } from 'react';

const categories = [
  "Oily", "Dry", "Combination", "Sensitive", "Acne", 
  "Pigmentation", "Dullness", "Redness", "Dehydrated", "Teen Skin", "Adult Skin"
];

export default function SkinSelector({ onSelect }) {
  const [active, setActive] = useState("Oily");

  const handleClick = (cat) => {
    setActive(cat);
    onSelect(cat);
  };

  return (
    <section className="py-16 px-6 lg:px-20 bg-white text-center border-y border-[#E8E8E8]">
      <h2 className="font-serif text-2xl lg:text-3xl text-[#2E2E2E] mb-8">Find Products Made For Your Skin</h2>
      <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => handleClick(cat)}
            className={`px-6 py-3 rounded-full text-sm font-medium transition-all border ${
              active === cat
                ? 'bg-[#D97C8D] text-white border-[#D97C8D] shadow-sm'
                : 'bg-[#FAF8F5] text-[#2E2E2E] border-[#E8E8E8] hover:border-[#D97C8D]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
    </section>
  );
}