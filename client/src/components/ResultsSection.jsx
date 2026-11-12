import React, { useState, useRef, useCallback } from 'react';
import { RESULTS_STUDY } from '../data/mockData';
import { Sparkles, MoveHorizontal, CheckCircle2, ShieldCheck } from 'lucide-react';

export default function ResultsSection() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef(null);
  const isDragging = useRef(false);

  const handleMove = useCallback((clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  }, []);

  const handleTouchMove = (e) => {
    if (!isDragging.current) return;
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e) => {
    if (!isDragging.current) return;
    handleMove(e.clientX);
  };

  const handleStart = () => {
    isDragging.current = true;
  };

  const handleEnd = () => {
    isDragging.current = false;
  };

  return (
    <section id="results" className="py-20 bg-cream-50/70 border-b border-cream-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 text-dustyRose-500 text-[11px] uppercase tracking-[0.25em] font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Clinical Verification</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-charcoal-900 tracking-tight">
            14-Day Cellular Metamorphosis
          </h2>
          <p className="text-sm text-charcoal-600 leading-relaxed font-light">
            Slide horizontally to witness the dermatological transformation observed across an independent double-blind clinical trial of 84 subjects.
          </p>
        </div>

        {/* Main Grid: Comparison Slider on Left/Top, Clinical Metrics on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left: Interactive Before / After Comparison Slider */}
          <div className="lg:col-span-7">
            <div
              ref={containerRef}
              onMouseDown={handleStart}
              onMouseUp={handleEnd}
              onMouseLeave={handleEnd}
              onMouseMove={handleMouseMove}
              onTouchStart={handleStart}
              onTouchEnd={handleEnd}
              onTouchMove={handleTouchMove}
              className="relative aspect-[4/3] sm:aspect-[16/11] rounded-3xl overflow-hidden shadow-2xl border-2 border-white select-none cursor-ew-resize group"
            >
              {/* After Image (Background) */}
              <img
                src={RESULTS_STUDY.afterImage}
                alt="After 14 Days"
                className="absolute inset-0 w-full h-full object-cover"
                draggable={false}
              />

              {/* Before Image (Clipped Overlay) */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ width: `${sliderPosition}%` }}
              >
                <img
                  src={RESULTS_STUDY.beforeImage}
                  alt="Before Treatment"
                  className="absolute inset-0 w-full h-full object-cover max-w-none"
                  style={{
                    width: containerRef.current ? `${containerRef.current.offsetWidth}px` : '100%',
                    height: '100%',
                  }}
                  draggable={false}
                />
              </div>

              {/* Vertical Slider Dividing Line */}
              <div
                className="absolute top-0 bottom-0 w-0.5 bg-white shadow-2xl z-20 pointer-events-none"
                style={{ left: `${sliderPosition}%` }}
              >
                {/* Center Handle Button */}
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-charcoal-900 text-cream-100 border-2 border-white shadow-2xl flex items-center justify-center pointer-events-auto">
                  <MoveHorizontal className="w-5 h-5 text-dustyRose-300" />
                </div>
              </div>

              {/* Labels */}
              <div className="absolute bottom-4 left-4 z-10 bg-charcoal-900/80 backdrop-blur-md text-cream-100 text-[10px] uppercase tracking-widest font-bold px-3 py-1.5 rounded-full border border-white/20">
                Day 0 • Depleted Barrier
              </div>
              <div className="absolute bottom-4 right-4 z-10 bg-dustyRose-500/90 backdrop-blur-md text-white text-[10px] uppercase tracking-widest font-bold px-3 py-1.5 rounded-full border border-white/20">
                Day 14 • Luminous Restoration
              </div>
            </div>

            {/* Slider Drag Hint & Range Control */}
            <div className="mt-4 px-2 flex items-center justify-between text-xs text-charcoal-500">
              <span className="flex items-center gap-1">
                <MoveHorizontal className="w-3.5 h-3.5" /> Drag or slide to compare
              </span>
              <span className="font-mono text-charcoal-700 font-semibold">{Math.round(sliderPosition)}% View Split</span>
            </div>
          </div>

          {/* Right: Key Clinical Trial Metrics */}
          <div className="lg:col-span-5 space-y-5">
            <div className="grid grid-cols-2 gap-4">
              {RESULTS_STUDY.stats.map((stat, i) => (
                <div
                  key={i}
                  className="bg-white p-5 rounded-2xl border border-cream-200/90 shadow-sm"
                >
                  <div className="font-serif text-3xl sm:text-4xl font-bold text-dustyRose-500 mb-1">
                    {stat.value}
                  </div>
                  <h4 className="text-xs font-semibold text-charcoal-800 leading-snug">
                    {stat.label}
                  </h4>
                  <p className="text-[10px] text-charcoal-400 mt-1">
                    {stat.metric}
                  </p>
                </div>
              ))}
            </div>

            {/* Investigator Quote Box */}
            <div className="bg-white/80 p-6 rounded-2xl border border-cream-300/80 space-y-3">
              <p className="font-serif italic text-charcoal-700 text-sm leading-relaxed">
                {RESULTS_STUDY.quote}
              </p>
              <div className="text-[11px] font-semibold text-charcoal-900 pt-1 border-t border-cream-200">
                {RESULTS_STUDY.investigator}
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs text-charcoal-500">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
              <span>Independent Clinical Study ID: #NRY-CLIN-2026-84</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
