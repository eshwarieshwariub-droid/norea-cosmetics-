// client/src/pages/IngredientsView.jsx
import { ArrowRight } from 'lucide-react';
import { INGREDIENT_LIBRARY, PRODUCTS } from '../data/mockData';
import './IngredientsView.css';

export default function IngredientsView({ onSelectProduct }) {
  return (
    <div className="norie-ing-page">
      <div className="max-w-2xl">
        <span className="norie-kicker">Ingredient Library</span>
        <h1 className="font-serif text-3xl sm:text-5xl text-[#1F2421] mt-1">
          Plain-language ingredient guide
        </h1>
        <p className="text-xs sm:text-sm text-[#525C57] mt-2 leading-relaxed">
          Understand what key ingredients actually do in cosmetic formulations, which skin types
          they suit best, and which Norie products contain them.
        </p>
      </div>

      <div className="norie-ing-grid">
        {INGREDIENT_LIBRARY.map((ing) => {
          const linkedProducts = PRODUCTS.filter((p) => ing.productIds?.includes(p.id));
          return (
            <article key={ing.id} className="norie-ing-card">
              <div className="space-y-2">
                <span className="inline-block px-3 py-1 rounded-full bg-[#DCE5DC] text-[#263C35] text-[11px] font-semibold">
                  {ing.category}
                </span>
                <h2 className="font-serif text-2xl text-[#1F2421]">{ing.name}</h2>
                <p className="text-xs sm:text-sm text-[#35423C] leading-relaxed">
                  {ing.whatItDoes}
                </p>
                <p className="text-xs text-[#525C57] pt-1">
                  <strong>Best suited for:</strong> {ing.bestFor}
                </p>
              </div>

              {linkedProducts.length > 0 && (
                <div className="pt-3 border-t border-[#263C35]/10 flex flex-wrap gap-2">
                  {linkedProducts.map((prod) => (
                    <button
                      key={prod.id}
                      type="button"
                      onClick={() => onSelectProduct(prod)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#263C35]"
                    >
                      <span>Used in: {prod.name}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  ))}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}