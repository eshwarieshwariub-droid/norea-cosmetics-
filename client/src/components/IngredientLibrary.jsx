import React, { useState } from 'react';
import { INGREDIENTS } from '../data/mockData';
import { ChevronDown, ChevronUp, Sparkles, Dna, Leaf, Shield, Award } from 'lucide-react';

export default function IngredientLibrary() {
  const [expandedId, setExpandedId] = useState('ing_01'); // First one expanded by default

  const toggleExpand = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const getIcon = (idx) => {
    switch (idx) {
      case 0:
        return <Sparkles className="w-5 h-5 text-amber-500" />;
      case 1:
        return <Shield className="w-5 h-5 text-emerald-600" />;
      case 2:
        return <Dna className="w-5 h-5 text-indigo-600" />;
      default:
        return <Leaf className="w-5 h-5 text-rose-500" />;
    }
  };

  return (
    <section id="ingredients" className="py-20 max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
        <div className="inline-flex items-center gap-2 text-dustyRose-500 text-[11px] uppercase tracking-[0.25em] font-semibold">
          <Dna className="w-3.5 h-3.5" />
          <span>Molecular Bio-Actives</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-charcoal-900 tracking-tight">
          The Clean Active Library
        </h2>
        <p className="text-sm text-charcoal-600 leading-relaxed font-light">
          We extract high-potency molecules at clinical efficacy levels, free of synthetic fillers, silicones, and artificial fragrance.
          Explore the 4 core pillars powering our formulations.
        </p>
      </div>

      {/* 4 Expandable Glass Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {INGREDIENTS.map((ing, idx) => {
          const isExpanded = expandedId === ing.id;

          return (
            <div
              key={ing.id}
              className={`glass-panel rounded-3xl border transition-all duration-500 overflow-hidden ${
                isExpanded
                  ? 'border-dustyRose-300 shadow-luxury-lg bg-white/90'
                  : 'border-cream-300/70 hover:border-dustyRose-200 bg-white/60'
              }`}
            >
              {/* Header trigger */}
              <button
                onClick={() => toggleExpand(ing.id)}
                className="w-full p-6 sm:p-7 text-left flex items-start justify-between gap-4 focus:outline-none"
                aria-expanded={isExpanded}
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-cream-100 flex items-center justify-center flex-shrink-0 shadow-inner">
                    {getIcon(idx)}
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.25em] text-dustyRose-500 font-bold block mb-1">
                      {ing.badge}
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl text-charcoal-900">
                      {ing.name}
                    </h3>
                    <p className="text-xs font-serif italic text-charcoal-400 mt-0.5">
                      {ing.latinName}
                    </p>
                  </div>
                </div>

                <div className="w-8 h-8 rounded-full border border-cream-300 flex items-center justify-center text-charcoal-500 hover:text-charcoal-900">
                  {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </div>
              </button>

              {/* Expandable Body */}
              {isExpanded && (
                <div className="px-6 sm:px-7 pb-7 pt-1 border-t border-cream-200/80 space-y-4 text-xs sm:text-sm animate-fadeIn">
                  <div className="grid grid-cols-2 gap-3 text-xs bg-cream-50/80 p-3.5 rounded-2xl border border-cream-200">
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-charcoal-400 font-semibold block">Origin</span>
                      <span className="font-medium text-charcoal-800">{ing.origin}</span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-charcoal-400 font-semibold block">Primary Function</span>
                      <span className="font-medium text-charcoal-800">{ing.role}</span>
                    </div>
                  </div>

                  <p className="text-charcoal-600 leading-relaxed font-light">
                    {ing.overview}
                  </p>

                  <div className="space-y-2 pt-1">
                    <span className="text-[11px] uppercase tracking-wider font-semibold text-charcoal-800 block">
                      Validated Clinical Benefits:
                    </span>
                    <ul className="space-y-1.5 text-xs text-charcoal-600">
                      {ing.benefits.map((b, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-dustyRose-400 flex-shrink-0" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-3 border-t border-cream-200 flex items-center justify-between text-xs">
                    <span className="text-charcoal-500">
                      Featured in: <strong className="text-charcoal-900">{ing.featuredIn}</strong>
                    </span>
                    <a
                      href="#bestsellers"
                      className="text-dustyRose-600 hover:text-dustyRose-700 font-semibold underline"
                    >
                      View Formulation
                    </a>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
