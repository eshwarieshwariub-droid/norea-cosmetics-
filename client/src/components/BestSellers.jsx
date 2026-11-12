import React from 'react';
import { useCart } from '../context/CartContext';
import { Star, ShoppingBag, Eye, Sparkles, Check } from 'lucide-react';

export default function BestSellers({ products }) {
  const { addToCart, setQuickViewProduct } = useCart();

  return (
    <section id="bestsellers" className="py-20 max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
      {/* Editorial Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-dustyRose-500 text-[11px] uppercase tracking-[0.25em] font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>The Permanent Collection</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-charcoal-900 tracking-tight">
            Curated Best Sellers
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-charcoal-500 max-w-md font-light leading-relaxed">
          Award-winning formulations celebrated by global dermatologists and esteemed beauty editors. All prices in Indian Rupee (₹).
        </p>
      </div>

      {/* Product Grid */}
      {products.length === 0 ? (
        <div className="py-20 text-center bg-white/60 rounded-3xl border border-cream-300 p-8">
          <p className="font-serif text-xl text-charcoal-800 mb-2">No matching formulations found</p>
          <p className="text-xs text-charcoal-500 max-w-sm mx-auto">
            Try adjusting your skin concern filter or search query to view our active elixirs.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-6 lg:gap-8">
          {products.map((product) => {
            const discountPct = product.originalPrice
              ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
              : null;

            return (
              <div
                key={product._id}
                className="group relative flex flex-col bg-white rounded-3xl overflow-hidden border border-cream-200/90 shadow-sm hover:shadow-xl transition-all duration-500 hover:border-dustyRose-300"
              >
                {/* Image & Badges Container */}
                <div className="relative aspect-[4/5] overflow-hidden bg-cream-100">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-700 ease-out"
                    loading="lazy"
                  />

                  {/* Gradient overlay on hover */}
                  <div className="absolute inset-0 bg-charcoal-900/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Top Badges */}
                  <div className="absolute top-3.5 inset-x-3.5 flex items-center justify-between pointer-events-none">
                    {product.badge && (
                      <span className="bg-charcoal-900/85 backdrop-blur-md text-cream-100 text-[10px] uppercase tracking-[0.2em] font-semibold px-3 py-1 rounded-full shadow-sm">
                        {product.badge}
                      </span>
                    )}
                    {discountPct && (
                      <span className="bg-dustyRose-400 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full shadow-sm ml-auto">
                        Save {discountPct}%
                      </span>
                    )}
                  </div>

                  {/* Quick Action Floating Bar on Hover */}
                  <div className="absolute bottom-3 inset-x-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                    <button
                      onClick={() => setQuickViewProduct(product)}
                      className="flex-1 py-2.5 bg-white/95 backdrop-blur-md text-charcoal-900 rounded-xl text-xs font-semibold uppercase tracking-wider hover:bg-cream-100 transition-colors flex items-center justify-center gap-1.5 shadow-md"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Quick View</span>
                    </button>
                    <button
                      onClick={() => addToCart(product)}
                      className="px-4 py-2.5 bg-charcoal-900 text-cream-100 rounded-xl hover:bg-dustyRose-500 transition-colors flex items-center justify-center shadow-md"
                      title="Add to vanity bag"
                      aria-label="Add to bag"
                    >
                      <ShoppingBag className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Content Block */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    {/* Category & Volume */}
                    <div className="flex items-center justify-between text-[11px] uppercase tracking-wider text-charcoal-400 font-medium mb-1">
                      <span>{product.category}</span>
                      <span>{product.volume}</span>
                    </div>

                    {/* Title */}
                    <h3 className="font-serif text-lg sm:text-xl text-charcoal-900 leading-snug group-hover:text-dustyRose-500 transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-xs text-charcoal-500 line-clamp-1 mt-0.5 font-light">
                      {product.subtitle}
                    </p>

                    {/* Rating & Reviews */}
                    <div className="flex items-center gap-1.5 mt-2.5">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3.5 h-3.5 ${
                              i < Math.floor(product.rating)
                                ? 'fill-champagne-400 text-champagne-400'
                                : 'fill-cream-300 text-cream-300'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-xs font-semibold text-charcoal-800">{product.rating}</span>
                      <span className="text-[11px] text-charcoal-400">({product.reviewCount})</span>
                    </div>

                    {/* Key Ingredients tags */}
                    <div className="flex flex-wrap gap-1 mt-3">
                      {product.keyIngredients?.slice(0, 3).map((ing, i) => (
                        <span
                          key={i}
                          className="text-[10px] px-2 py-0.5 rounded-md bg-cream-100 text-charcoal-600 border border-cream-200"
                        >
                          {ing}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Price & Primary CTA */}
                  <div className="pt-4 border-t border-cream-200/80 flex items-center justify-between">
                    <div>
                      <div className="flex items-baseline gap-2">
                        <span className="font-serif text-xl sm:text-2xl font-bold text-charcoal-900">
                          ₹{product.price.toLocaleString('en-IN')}
                        </span>
                        {product.originalPrice && (
                          <span className="text-xs text-charcoal-400 line-through">
                            ₹{product.originalPrice.toLocaleString('en-IN')}
                          </span>
                        )}
                      </div>
                      <span className="text-[9px] uppercase tracking-wider text-emerald-700 font-semibold block">
                        Complimentary Gift Sample
                      </span>
                    </div>

                    <button
                      onClick={() => addToCart(product)}
                      className="px-4 py-2.5 rounded-full bg-charcoal-900 text-cream-100 text-[11px] uppercase tracking-wider font-semibold hover:bg-dustyRose-500 transition-colors shadow-sm flex items-center gap-1.5"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Add</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
