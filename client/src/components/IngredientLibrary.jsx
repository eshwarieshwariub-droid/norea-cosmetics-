import React from 'react';

const ingredients = [
  { name: "Niacinamide", desc: "Controls oil, minimizes pores, and brightens tone." },
  { name: "Hyaluronic Acid", desc: "Draws intense hydration deep into skin barriers." },
  { name: "Ceramides", desc: "Strengthens and repairs the protective lipid layer." },
  { name: "Salicylic Acid", desc: "Clears blemishes and targets deep pore congestion." }
];

export default function IngredientLibrary() {
  return (
    <section id="ingredients" className="py-16 px-6 lg:px-20 bg-[#FAF8F5]">
      <div className="max-w-6xl mx-auto text-center mb-12">
        <h2 className="font-serif text-2xl lg:text-3xl text-[#2E2E2E] mb-2">Transparent Ingredient Library</h2>
        <p className="text-sm text-[#2E2E2E]/70">Know exactly what you put on your skin.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
        {ingredients.map((item, idx) => (
          <div key={idx} className="bg-white p-6 rounded-2xl border border-[#E8E8E8] hover:shadow-md transition-all text-left">
            <h4 className="font-serif font-bold text-lg mb-2 text-[#2E2E2E]">{item.name}</h4>
            <p className="text-xs text-[#2E2E2E]/70 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}