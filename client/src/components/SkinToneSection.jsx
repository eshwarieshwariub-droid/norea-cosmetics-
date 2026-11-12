import React, { useState } from 'react';
import { SKIN_TONES } from '../data/mockData';
import { useCart } from '../context/CartContext';
import { Sparkles, Check, ArrowRight, Shield, Palette } from 'lucide-react';

export default function SkinToneSection() {
  const [selectedShadeIndex, setSelectedShadeIndex] = useState(2); // Warm Sand default
  const { showNotification } = useCart();

  const currentShade = SKIN_TONES[selectedShadeIndex];

  return (
    <section id="complexion" className="py-20 bg-gradient-to-b from-[#FAF7F2] via-white to-[#FAF7F2] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 text-dustyRose-500 text-[11px] uppercase tracking-[0.25em] font-semibold">
            <Palette className="w-3.5 h-3.5" />
            <span>Inclusive Universal Melanin Harmony</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-charcoal-900 tracking-tight">
            The Complexion Spectrum
          </h2>
          <p className="text-sm text-charcoal-600 leading-relaxed font-light">
            Every complexion holds unique undertones. Explore our chromatic spectrum to unveil the exact cellular hydrator,
            tinted serum, and mineral sun shield designed for your natural pigment.
          </p>
        </div>

        {/* Interactive Gradient Ribbon & Swatch Selector */}
        <div className="max-w-4xl mx-auto bg-cream-50/80 p-6 sm:p-8 rounded-3xl border border-cream-300/80 shadow-luxury mb-10">
          
          {/* Continuous Gradient Ribbon */}
          <div className="mb-6">
            <div className="flex justify-between items-center text-[11px] uppercase tracking-widest text-charcoal-400 mb-2 font-semibold">
              <span>Fair Alabaster</span>
              <span>Rich Amber</span>
              <span>Midnight Espresso</span>
            </div>
            
            {/* Gradient Bar with Swatch Dots */}
            <div
              className="h-10 rounded-2xl relative shadow-inner flex items-center px-4"
              style={{
                background:
                  'linear-gradient(to right, #F9ECE3 0%, #F2DFD2 16%, #E3C8B4 33%, #CCA588 50%, #B08364 67%, #8C5A3F 84%, #5E3825 100%)',
              }}
            >
              <div className="w-full flex justify-between">
                {SKIN_TONES.map((shade, idx) => (
                  <button
                    key={shade.id}
                    onClick={() => setSelectedShadeIndex(idx)}
                    className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 transition-all duration-300 transform -translate-y-0 flex items-center justify-center shadow-md ${
                      selectedShadeIndex === idx
                        ? 'border-white scale-125 ring-4 ring-dustyRose-400/50'
                        : 'border-white/60 hover:scale-110'
                    }`}
                    style={{ backgroundColor: shade.hex }}
                    aria-label={`Select shade ${shade.name}`}
                  >
                    {selectedShadeIndex === idx && (
                      <Check className={`w-3.5 h-3.5 ${idx > 3 ? 'text-white' : 'text-charcoal-900'}`} />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Range Slider for Continuous Fluid Scrubbing */}
            <div className="mt-4">
              <input
                type="range"
                min="0"
                max={SKIN_TONES.length - 1}
                step="1"
                value={selectedShadeIndex}
                onChange={(e) => setSelectedShadeIndex(Number(e.target.value))}
                className="w-full slider-input cursor-pointer"
                aria-label="Spectrum Shade Slider"
              />
            </div>
          </div>

          {/* Interactive Shade Breakdown Card */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 bg-white p-6 sm:p-8 rounded-2xl border border-cream-200 shadow-sm items-center">
            
            {/* Color Swatch Circle Display */}
            <div className="md:col-span-4 flex flex-col items-center text-center">
              <div
                className="w-24 h-24 sm:w-28 sm:h-28 rounded-full shadow-lg border-4 border-white ring-1 ring-cream-300 transition-all duration-500 mb-3"
                style={{ backgroundColor: currentShade.hex }}
              />
              <span className="text-[10px] font-mono uppercase tracking-widest text-charcoal-400">
                HEX {currentShade.hex}
              </span>
              <h3 className="font-serif text-xl sm:text-2xl text-charcoal-900 mt-1">
                {currentShade.name}
              </h3>
              <span className="inline-block px-3 py-1 bg-dustyRose-100 text-dustyRose-600 rounded-full text-[11px] font-medium mt-2">
                {currentShade.undertone}
              </span>
            </div>

            {/* Recommendations & Profile */}
            <div className="md:col-span-8 space-y-3.5">
              <div>
                <h4 className="text-[11px] uppercase tracking-wider text-charcoal-400 font-semibold mb-1">
                  Complexion Profile
                </h4>
                <p className="text-xs sm:text-sm text-charcoal-700 leading-relaxed font-light">
                  {currentShade.fitDescription}
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-cream-100/70 border border-cream-200">
                <h4 className="text-[10px] uppercase tracking-wider text-dustyRose-600 font-bold mb-1 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> Recommended Ritual Formulation
                </h4>
                <p className="text-xs font-serif text-charcoal-900 font-medium">
                  {currentShade.recommendedFormula}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-cream-200/80">
                <div className="text-xs text-charcoal-500">
                  <span className="font-medium text-charcoal-800">Accent Harmony: </span>
                  {currentShade.complementaryColors}
                </div>
                <button
                  onClick={() => {
                    showNotification(`Complexion shade ${currentShade.name} saved to your bespoke profile.`);
                  }}
                  className="px-4 py-2 rounded-full bg-charcoal-900 text-cream-100 text-[11px] uppercase tracking-wider font-semibold hover:bg-dustyRose-500 transition-colors flex items-center justify-center gap-1.5"
                >
                  <span>Select Shade Profile</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
