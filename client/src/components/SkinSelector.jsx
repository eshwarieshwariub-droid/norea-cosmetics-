import React from 'react';
import { SKIN_CONCERNS, CATEGORIES } from '../data/mockData';
import { Filter, X, Sparkles } from 'lucide-react';

export default function SkinSelector({
  selectedConcern,
  onSelectConcern,
  selectedCategory,
  onSelectCategory,
  matchCount,
}) {
  return (
    <section id="concerns" className="py-12 bg-white/50 border-y border-cream-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 space-y-2">
          <div className="inline-flex items-center gap-2 text-dustyRose-500 text-[11px] uppercase tracking-[0.25em] font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Targeted Clinical Therapeutics</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl text-charcoal-900 tracking-tight">
            Filter by Your Skin Concern
          </h2>
          <p className="text-xs sm:text-sm text-charcoal-500 leading-relaxed font-light">
            Select a primary dermatological focus to discover bio-active formulas calibrated specifically for your epidermis.
          </p>
        </div>

        {/* 11 Dynamic Skin Concern Filter Pills */}
        <div className="mb-6">
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
            {/* "All Concerns" Pill */}
            <button
              onClick={() => onSelectConcern('All')}
              className={`px-4 py-2 rounded-full text-xs uppercase tracking-wider font-medium transition-all duration-300 ${
                selectedConcern === 'All'
                  ? 'bg-charcoal-900 text-cream-50 shadow-md scale-105'
                  : 'bg-white border border-cream-300 text-charcoal-700 hover:border-dustyRose-300 hover:bg-cream-100/60'
              }`}
            >
              All Concerns
            </button>

            {SKIN_CONCERNS.map((concern) => {
              const isSelected = selectedConcern === concern;
              return (
                <button
                  key={concern}
                  onClick={() => onSelectConcern(concern)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                    isSelected
                      ? 'bg-dustyRose-400 text-white shadow-md border border-dustyRose-500 scale-105'
                      : 'bg-white/80 border border-cream-300 text-charcoal-700 hover:border-dustyRose-300 hover:bg-cream-100/50'
                  }`}
                >
                  {concern}
                </button>
              );
            })}
          </div>
        </div>

        {/* Secondary Category Filters & Active Status Bar */}
        <div className="pt-4 border-t border-cream-200/80 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 text-xs">
            <span className="text-[11px] uppercase tracking-wider text-charcoal-400 mr-2 font-medium flex items-center gap-1">
              <Filter className="w-3.5 h-3.5" /> Category:
            </span>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => onSelectCategory(cat)}
                className={`px-3 py-1 rounded-lg text-xs transition-colors ${
                  selectedCategory === cat
                    ? 'bg-cream-300/80 text-charcoal-900 font-semibold'
                    : 'text-charcoal-600 hover:text-charcoal-900 hover:bg-cream-200/50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Matches & Reset Button */}
          <div className="flex items-center gap-3 text-xs">
            <span className="text-charcoal-500">
              Found <strong className="text-charcoal-900 font-semibold">{matchCount}</strong> {matchCount === 1 ? 'formulation' : 'formulations'}
            </span>
            {(selectedConcern !== 'All' || selectedCategory !== 'All') && (
              <button
                onClick={() => {
                  onSelectConcern('All');
                  onSelectCategory('All');
                }}
                className="inline-flex items-center gap-1 text-dustyRose-600 hover:text-dustyRose-700 font-medium underline text-xs"
              >
                <X className="w-3 h-3" />
                Reset filters
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
