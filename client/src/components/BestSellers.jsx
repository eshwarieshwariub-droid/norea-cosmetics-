import React from 'react';

export default function BestSellers({ filter }) {
  // Sample mock array (will be replaced by client database content)
  const products = [
    { id: 1, name: "Gentle Hydrating Cleanser", type: "Oily", price: "₹699", rating: "4.8", desc: "For all skin types" },
    { id: 2, name: "Niacinamide 10% Serum", type: "Acne", price: "₹899", rating: "4.9", desc: "Oil control & brightening" },
    { id: 3, name: "Ceramide Barrier Moisturizer", type: "Dry", price: "₹999", rating: "4.8", desc: "Strengthens & protects" },
    { id: 4, name: "Hydrating Sunscreen SPF 50", type: "Sensitive", price: "₹799", rating: "4.7", desc: "No white cast" }
  ];

  return (
    <section id="shop" className="py-16 px-6 lg:px-20 bg-white">
      <div className="max-w-6xl mx-auto flex justify-between items-center mb-10">
        <div>
          <h2 className="font-serif text-2xl lg:text-3xl text-[#2E2E2E] mb-1">Best Sellers</h2>
          <p className="text-xs text-[#2E2E2E]/60">Loved by thousands of real women. Showing items for: <span className="font-semibold text-[#D97C8D]">{filter}</span></p>
        </div>
        <a href="#" className="text-xs font-bold uppercase tracking-wider text-[#D97C8D] hover:underline">View All</a>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
        {products.map((product) => (
          <div key={product.id} className="bg-[#FAF8F5] p-6 rounded-2xl border border-[#E8E8E8] flex flex-col justify-between hover:-translate-y-1 transition-all">
            <div>
              <div className="h-40 bg-white rounded-xl mb-4 flex items-center justify-center border border-[#E8E8E8]/50 text-xs text-[#2E2E2E]/40">[Product Image]</div>
              <h4 className="font-serif font-bold text-base text-[#2E2E2E] mb-1">{product.name}</h4>
              <p className="text-xs text-[#2E2E2E]/60 mb-4">{product.desc}</p>
            </div>
            <div>
              <div className="flex justify-between items-center mb-4">
                <span className="font-bold text-sm text-[#2E2E2E]">{product.price}</span>
                <span className="text-xs text-[#D97C8D] font-medium">★ {product.rating}</span>
              </div>
              <button className="w-full bg-[#D97C8D] hover:bg-[#C66578] text-white py-2.5 rounded-full text-xs font-medium transition-all shadow-sm">
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}