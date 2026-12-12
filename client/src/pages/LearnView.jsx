// client/src/pages/LearnView.jsx
import { useState } from 'react';
import { ArrowRight, BookOpen, Clock, ShieldCheck } from 'lucide-react';
import { LEARN_ARTICLES, PRODUCTS } from '../data/mockData';
import './LearnView.css';

export default function LearnView({ onSelectProduct }) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', ...new Set(LEARN_ARTICLES.map((item) => item.category))];

  const visibleArticles =
    selectedCategory === 'All'
      ? LEARN_ARTICLES
      : LEARN_ARTICLES.filter((item) => item.category === selectedCategory);

  return (
    <div className="norie-learn-page">
      {/* Page Header */}
      <div className="norie-learn-header">
        <span className="norie-learn-eyebrow">Skincare Education</span>
        <h1 className="font-serif text-3xl sm:text-5xl text-[#1F2421] mt-1">
          Guides &amp; Skincare Basics
        </h1>
        <p className="text-xs sm:text-sm text-[#35423C] mt-2.5 max-w-2xl leading-relaxed">
          Evidence-led explanations of cleansing pH, routine sizing, and everyday
          ingredients—without clickbait or 10-step pressure.
        </p>

        {/* Interactive Category Filter Bar */}
        {categories.length > 1 && (
          <div className="norie-learn-tabs" role="tablist" aria-label="Filter guides by topic">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(cat)}
                  className={`norie-learn-tab ${isActive ? 'is-active' : ''}`}
                >
                  {cat === 'All' ? `All Guides (${LEARN_ARTICLES.length})` : cat}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Editorial Guide Cards */}
      <div className="norie-learn-stack">
        {visibleArticles.map((article, index) => {
          const relatedProduct = PRODUCTS.find((p) => p.id === article.relatedProductId);
          const guideNumber = String(index + 1).padStart(2, '0');

          return (
            <article key={article.id} className="norie-learn-full-card">
              {/* Top Metadata Bar: Minimal Green Accent + Crisp White Text */}
              <div className="norie-learn-card-top">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="norie-learn-num-pill">GUIDE {guideNumber}</span>
                  <span className="text-xs font-semibold text-[#FFFFFF]">{article.category}</span>
                  <span className="text-white/35">•</span>
                  <span className="inline-flex items-center gap-1 text-xs text-white/80">
                    <Clock className="w-3.5 h-3.5 text-[#4ECBA5]" />
                    <span>{article.readTime}</span>
                  </span>
                </div>

                {article.reviewer && (
                  <span className="inline-flex items-center gap-1.5 text-[11px] text-white/75">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#4ECBA5] shrink-0" />
                    <span>{article.reviewer}</span>
                  </span>
                )}
              </div>

              {/* Title & Summary in Pure White */}
              <div className="space-y-2.5">
                <h2 className="font-serif text-2xl sm:text-3xl text-[#FFFFFF] leading-snug">
                  {article.title}
                </h2>
                <p className="text-xs sm:text-sm text-white/90 leading-relaxed max-w-3xl">
                  {article.summary}
                </p>
              </div>

              {/* Numbered Key Takeaways Grid */}
              <div className="norie-learn-points-grid">
                {article.points.map((pt, idx) => (
                  <div key={idx} className="norie-learn-point-box">
                    <span className="norie-learn-point-index">0{idx + 1}</span>
                    <p className="text-xs sm:text-sm text-[#FFFFFF] leading-relaxed">{pt}</p>
                  </div>
                ))}
              </div>

              {/* Related Product Footer */}
              {relatedProduct && (
                <div className="norie-learn-card-footer">
                  <div className="inline-flex items-center gap-2 text-xs text-white/75">
                    <BookOpen className="w-3.5 h-3.5 text-[#4ECBA5] shrink-0" />
                    <span>Recommended pairing for this routine step</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectProduct && onSelectProduct(relatedProduct)}
                    className="norie-learn-product-btn"
                  >
                    <span>
                      {relatedProduct.name} ({relatedProduct.ph})
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}