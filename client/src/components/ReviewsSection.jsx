import React from 'react';

export default function ReviewsSection() {
  const reviews = [
    { name: "Ananya S.", age: "24", skinType: "Oily & Acne-Prone", text: "Finding a routine that didn't break me out was a nightmare until this. The Niacinamide serum changed my skin texture completely." },
    { name: "Priya M.", age: "29", skinType: "Sensitive", text: "Minimal fragrance and truly gentle formulas. My redness calmed down within two weeks of consistent use." }
  ];

  return (
    <section id="reviews" className="py-16 px-6 lg:px-20 bg-white border-t border-[#E8E8E8]">
      <div className="max-w-5xl mx-auto text-center mb-12">
        <h2 className="font-serif text-2xl lg:text-3xl text-[#2E2E2E] mb-2">Loved By Real Skin</h2>
        <p className="text-sm text-[#2E2E2E]/70">Verified buyers sharing their personal skincare journeys.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {reviews.map((rev, index) => (
          <div key={index} className="bg-[#FAF8F5] p-8 rounded-2xl border border-[#E8E8E8] flex flex-col justify-between">
            <p className="text-sm text-[#2E2E2E]/80 italic mb-6 leading-relaxed">"{rev.text}"</p>
            <div className="border-t border-[#E8E8E8] pt-4 flex justify-between items-center text-xs">
              <div>
                <span className="font-bold text-[#2E2E2E] block">{rev.name}</span>
                <span className="text-[#2E2E2E]/60">Age {rev.age} • {rev.skinType}</span>
              </div>
              <span className="text-[#D97C8D] font-medium">Verified Buyer</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}