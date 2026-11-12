import React, { useState } from 'react';
import { ROUTINE_STEPS_CONFIG, PRODUCTS } from '../data/mockData';
import { useCart } from '../context/CartContext';
import { Sun, Moon, Sparkles, Check, ShoppingBag, Plus } from 'lucide-react';

export default function RoutineBuilder() {
  const [ritualMode, setRitualMode] = useState('AM'); // 'AM' | 'PM'
  const { addMultipleToCart } = useCart();

  // Selected product IDs mapped by step index
  const [selectedProductIds, setSelectedProductIds] = useState(() => {
    const initial = {};
    ROUTINE_STEPS_CONFIG.forEach((step) => {
      initial[step.stepNumber] = step.defaultAmProductId;
    });
    return initial;
  });

  // Switch ritual mode
  const handleToggleMode = (mode) => {
    setRitualMode(mode);
    const updated = {};
    ROUTINE_STEPS_CONFIG.forEach((step) => {
      updated[step.stepNumber] =
        mode === 'AM' ? step.defaultAmProductId : step.defaultPmProductId;
    });
    setSelectedProductIds(updated);
  };

  // Toggle or select step product
  const handleSelectProductForStep = (stepNumber, prodId) => {
    setSelectedProductIds((prev) => ({
      ...prev,
      [stepNumber]: prev[stepNumber] === prodId ? null : prodId,
    }));
  };

  // Gather active selected products
  const activeProducts = Object.values(selectedProductIds)
    .filter(Boolean)
    .map((id) => PRODUCTS.find((p) => p._id === id))
    .filter(Boolean);

  const totalStepCount = activeProducts.length;

  // Bundle Discount tiers:
  // 3 products -> 15% off
  // 4 products -> 20% off
  // 5 products -> 25% off
  let discountRate = 0;
  if (totalStepCount === 3) discountRate = 0.15;
  else if (totalStepCount === 4) discountRate = 0.20;
  else if (totalStepCount >= 5) discountRate = 0.25;

  const originalTotal = activeProducts.reduce((acc, p) => acc + p.price, 0);
  const bundleDiscount = Math.round(originalTotal * discountRate);
  const finalBundlePrice = originalTotal - bundleDiscount;

  const handleAddAllToBag = () => {
    if (activeProducts.length === 0) return;
    addMultipleToCart(activeProducts);
  };

  return (
    <section id="routine" className="py-20 bg-cream-100/60 border-y border-cream-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        
        {/* Editorial Title */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 text-dustyRose-500 text-[11px] uppercase tracking-[0.25em] font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Harmonized Cellular Synergies</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-charcoal-900 tracking-tight">
            The AM / PM Ritual Architect
          </h2>
          <p className="text-sm text-charcoal-600 leading-relaxed font-light">
            Skincare is a deliberate choreography. Build your bespoke morning illumination or evening restorative regimen
            and unlock tiered bundle privileges of up to 25% off.
          </p>

          {/* AM / PM Ritual Switcher */}
          <div className="inline-flex p-1.5 rounded-full bg-white border border-cream-300 shadow-sm mt-4">
            <button
              onClick={() => handleToggleMode('AM')}
              className={`flex items-center gap-2 px-6 py-2 rounded-full text-xs uppercase tracking-wider font-semibold transition-all duration-300 ${
                ritualMode === 'AM'
                  ? 'bg-charcoal-900 text-cream-100 shadow-md'
                  : 'text-charcoal-600 hover:text-charcoal-900'
              }`}
            >
              <Sun className={`w-4 h-4 ${ritualMode === 'AM' ? 'text-amber-400' : ''}`} />
              <span>Morning Ritual (AM)</span>
            </button>
            <button
              onClick={() => handleToggleMode('PM')}
              className={`flex items-center gap-2 px-6 py-2 rounded-full text-xs uppercase tracking-wider font-semibold transition-all duration-300 ${
                ritualMode === 'PM'
                  ? 'bg-charcoal-900 text-cream-100 shadow-md'
                  : 'text-charcoal-600 hover:text-charcoal-900'
              }`}
            >
              <Moon className={`w-4 h-4 ${ritualMode === 'PM' ? 'text-dustyRose-300' : ''}`} />
              <span>Evening Restorative (PM)</span>
            </button>
          </div>
        </div>

        {/* 5 Step Regimen Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-10">
          {ROUTINE_STEPS_CONFIG.map((step) => {
            const selectedId = selectedProductIds[step.stepNumber];
            const assignedProduct = PRODUCTS.find((p) => p._id === selectedId);
            const isStepActive = !!assignedProduct;

            return (
              <div
                key={step.stepNumber}
                className={`relative rounded-3xl p-5 border transition-all duration-300 flex flex-col justify-between ${
                  isStepActive
                    ? 'bg-white border-dustyRose-300 shadow-luxury'
                    : 'bg-white/40 border-cream-200 opacity-60'
                }`}
              >
                {/* Step indicator header */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="w-6 h-6 rounded-full bg-cream-200 text-charcoal-700 text-[10px] font-bold flex items-center justify-center font-mono">
                      0{step.stepNumber}
                    </span>
                    <button
                      onClick={() => {
                        const targetId =
                          ritualMode === 'AM'
                            ? step.defaultAmProductId
                            : step.defaultPmProductId;
                        handleSelectProductForStep(step.stepNumber, targetId);
                      }}
                      className={`w-6 h-6 rounded-full border flex items-center justify-center transition-colors ${
                        isStepActive
                          ? 'bg-charcoal-900 text-cream-100 border-charcoal-900'
                          : 'border-cream-300 bg-white text-charcoal-400'
                      }`}
                      aria-label="Toggle step inclusion"
                    >
                      {isStepActive ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                    </button>
                  </div>

                  <h3 className="font-serif text-lg font-semibold text-charcoal-900">
                    {step.title}
                  </h3>
                  <p className="text-[11px] text-charcoal-500 mb-3 leading-snug">
                    {ritualMode === 'AM' ? step.amDescription : step.pmDescription}
                  </p>
                </div>

                {/* Assigned Product Visual */}
                {assignedProduct ? (
                  <div className="mt-3 pt-3 border-t border-cream-200">
                    <img
                      src={assignedProduct.image}
                      alt={assignedProduct.name}
                      className="w-full h-32 object-cover rounded-xl mb-2 bg-cream-100"
                    />
                    <h4 className="font-serif text-xs font-semibold text-charcoal-900 line-clamp-1">
                      {assignedProduct.name}
                    </h4>
                    <p className="text-[10px] text-charcoal-500 line-clamp-1">
                      {assignedProduct.volume}
                    </p>
                    <div className="font-semibold text-xs text-charcoal-900 mt-1">
                      ₹{assignedProduct.price.toLocaleString('en-IN')}
                    </div>
                  </div>
                ) : (
                  <div className="mt-3 pt-8 pb-4 text-center border-t border-cream-200 text-[11px] text-charcoal-400">
                    Step omitted from bundle
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bundle Summary Bar */}
        <div className="bg-charcoal-900 text-cream-100 p-6 sm:p-8 rounded-3xl shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 text-dustyRose-300 text-xs uppercase tracking-widest font-semibold">
              <Sparkles className="w-4 h-4" />
              <span>Curated Regimen Bundle ({totalStepCount} of 5 Steps Active)</span>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl font-normal text-cream-50">
              {discountRate > 0 ? (
                <>Unlocked: {discountRate * 100}% Regimen Discount Privilege</>
              ) : (
                <>Select 3 or more steps to unlock 15% – 25% savings</>
              )}
            </h3>
            <p className="text-xs text-cream-300 max-w-xl font-light">
              Includes complimentary botanical samples, custom vanity pouch, and express white-glove courier dispatch.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="text-right sm:text-right">
              <div className="text-xs text-cream-400">Total Valuation</div>
              <div className="flex items-baseline gap-2">
                {bundleDiscount > 0 && (
                  <span className="text-sm line-through text-cream-400">
                    ₹{originalTotal.toLocaleString('en-IN')}
                  </span>
                )}
                <span className="font-serif text-2xl sm:text-3xl font-bold text-champagne-300">
                  ₹{finalBundlePrice.toLocaleString('en-IN')}
                </span>
              </div>
              {bundleDiscount > 0 && (
                <div className="text-[11px] text-emerald-400 font-medium">
                  You save ₹{bundleDiscount.toLocaleString('en-IN')} ({discountRate * 100}%)
                </div>
              )}
            </div>

            <button
              onClick={handleAddAllToBag}
              disabled={totalStepCount === 0}
              className="px-8 py-4 rounded-full bg-cream-100 text-charcoal-900 hover:bg-dustyRose-300 text-xs uppercase tracking-[0.2em] font-semibold transition-all duration-300 flex items-center gap-2 shadow-lg hover:scale-105 disabled:opacity-50"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Add Regimen to Bag</span>
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
