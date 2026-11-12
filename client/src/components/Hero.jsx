import React from 'react';
import { useCart } from '../context/CartContext';
import { PRODUCTS } from '../data/mockData';
import { Sparkles, ArrowRight, Star, ShieldCheck, Heart } from 'lucide-react';

export default function Hero() {
  const { addToCart } = useCart();
  const heroProduct = PRODUCTS[0]; // Rose Gold Radiance Elixir

  return (
    <section className="relative overflow-hidden pt-8 pb-16 sm:py-20 lg:py-24 bg-gradient-to-b from-[#FAF7F2] via-cream-50 to-[#FAF7F2]">
      {/* Decorative ambient gradients */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-dustyRose-200/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -top-20 right-10 w-80 h-80 bg-champagne-300/15 rounded-full blur-2xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Editorial Headline & Copy */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Eyebrow badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cream-200/80 border border-cream-300 text-charcoal-700 text-[11px] uppercase tracking-[0.22em] font-medium backdrop-blur-sm">
              <Sparkles className="w-3.5 h-3.5 text-dustyRose-400" />
              <span>Haute Dermatological Botanicals</span>
            </div>

            {/* Title */}
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-charcoal-900 tracking-tight leading-[1.1] font-normal">
              Cellular Luminescence, <br />
              <span className="italic font-display text-dustyRose-500 font-light">
                Botanical Precision.
              </span>
            </h1>

            {/* Description */}
            <p className="text-sm sm:text-base text-charcoal-600 max-w-xl mx-auto lg:mx-0 leading-relaxed font-light">
              Crafted in limited seasonal batches with active 24-karat bio-gold, quad-ceramides,
              and wild-harvested Damask rose. Engineered to reconstruct depleted skin barriers and impart an ethereal, lit-from-within glass glow.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
              <a
                href="#routine"
                className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-charcoal-900 text-cream-100 text-xs uppercase tracking-[0.2em] font-semibold hover:bg-dustyRose-500 transition-all duration-300 shadow-luxury hover:shadow-luxury-lg flex items-center justify-center gap-2 group"
              >
                <span>Curate Your Regimen</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#bestsellers"
                className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-white/80 border border-cream-300 text-charcoal-800 text-xs uppercase tracking-[0.2em] font-semibold hover:bg-cream-100 hover:border-dustyRose-300 transition-all duration-300 flex items-center justify-center"
              >
                Explore Catalog
              </a>
            </div>

            {/* Trust Badges Pills */}
            <div className="pt-8 border-t border-cream-200/80 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { title: '100% Bio-Active', sub: 'Cold-pressed nectars' },
                { title: 'Derm Validated', sub: 'Zero harsh parabens' },
                { title: '24K Bio-Gold', sub: 'Cellular absorption' },
                { title: 'Free Express Delivery', sub: 'On orders over ₹2,500' },
              ].map((badge, idx) => (
                <div
                  key={idx}
                  className="bg-white/60 backdrop-blur-sm border border-cream-300/60 rounded-xl p-2.5 text-center shadow-xs"
                >
                  <p className="text-[11px] font-semibold text-charcoal-800 uppercase tracking-wider">{badge.title}</p>
                  <p className="text-[9px] text-charcoal-500">{badge.sub}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Hero Showcase Card with Live Interactive Micro-Card */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="relative w-full max-w-md">
              {/* Product Art Frame */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-2 border-white/80 bg-cream-100 group">
                <img
                  src={heroProduct.image}
                  alt={heroProduct.name}
                  className="w-full h-[450px] sm:h-[520px] object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                
                {/* Subtle vignette gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/70 via-charcoal-900/10 to-transparent" />

                {/* Badge top right */}
                <div className="absolute top-4 right-4 bg-charcoal-900/80 backdrop-blur-md text-champagne-300 text-[10px] uppercase tracking-[0.25em] font-bold px-3 py-1 rounded-full border border-champagne-400/30">
                  Iconic Masterpiece
                </div>

                {/* Overlaid Product Details & Quick Add */}
                <div className="absolute bottom-0 inset-x-0 p-6 text-white space-y-2">
                  <div className="flex items-center gap-1.5 text-champagne-300 text-xs">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-champagne-400 text-champagne-400" />
                      ))}
                    </div>
                    <span className="font-semibold text-white ml-1">4.9 / 5.0</span>
                    <span className="text-white/60 text-[11px]">(342 Reviews)</span>
                  </div>

                  <h3 className="font-serif text-2xl text-cream-50 leading-snug">
                    {heroProduct.name}
                  </h3>
                  <p className="text-xs text-cream-200 line-clamp-1">
                    {heroProduct.subtitle}
                  </p>

                  <div className="flex items-center justify-between pt-2">
                    <div className="text-cream-50">
                      <span className="text-xl font-bold font-serif">₹{heroProduct.price.toLocaleString('en-IN')}</span>
                      <span className="text-xs text-white/50 line-through ml-2">₹{heroProduct.originalPrice.toLocaleString('en-IN')}</span>
                    </div>

                    <button
                      onClick={() => addToCart(heroProduct)}
                      className="px-5 py-2.5 rounded-full bg-white text-charcoal-900 font-semibold text-xs uppercase tracking-wider hover:bg-dustyRose-300 transition-colors shadow-lg"
                    >
                      Quick Acquire
                    </button>
                  </div>
                </div>
              </div>

              {/* Floating Award Chip */}
              <div className="absolute -bottom-5 -left-4 sm:-left-6 bg-white/95 backdrop-blur-md p-3.5 rounded-2xl border border-cream-300 shadow-xl flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-dustyRose-100 flex items-center justify-center text-dustyRose-600">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-charcoal-400 font-bold">Vogue Prix de Beauté</p>
                  <p className="font-serif text-sm font-semibold text-charcoal-900">Best Serum of 2026</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
