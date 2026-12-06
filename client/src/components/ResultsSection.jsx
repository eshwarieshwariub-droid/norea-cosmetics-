import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Pause, Play, Sparkles, CheckCircle2 } from 'lucide-react';
import { PRODUCT_DATA } from '../data/mockData';

const SLIDES = [
  {
    id: 'glance',
    pill: '01 • FORMULA AT A GLANCE',
    title: 'Skin-Friendly pH 5.5 Hydrating Gel',
    subtitle: 'Gentle, effective cleansing with a hydrating, non-drying finish.',
  },
  {
    id: 'key-actives',
    pill: '02 • KEY INGREDIENTS',
    title: 'Oat Extract + Niacinamide (Vitamin B3)',
    subtitle: 'Soothing botanical comfort meets barrier-strengthening clarity.',
  },
  {
    id: 'blend',
    pill: '03 • THOUGHTFUL BLEND',
    title: 'Glycerin, Panthenol & Betaine + Ceramides',
    subtitle: 'Supported by Allantoin, Cholesterol & Phytosphingosine.',
  },
  {
    id: 'howto',
    pill: '04 • DAILY RITUAL',
    title: 'How to Use (AM & PM)',
    subtitle: 'Three effortless steps for calm, balanced skin.',
  },
  {
    id: 'how-it-works',
    pill: '05 • REGULAR USAGE & BARRIER SCIENCE',
    title: 'How It Works on Your Skin Barrier',
    subtitle: 'Lifts daily impurities while locking moisture inside skin layers.',
  },
  {
    id: 'inci',
    pill: '06 • 100% TRANSPARENT PACKAGING',
    title: 'Full Ingredient & Box Breakdown',
    subtitle: 'Nothing hidden—every active and gentle cleanser listed clearly.',
  },
];

export default function ResultsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % SLIDES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isPaused]);

  const prevSlide = () =>
    setCurrentIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  const nextSlide = () =>
    setCurrentIndex((prev) => (prev + 1) % SLIDES.length);

  return (
    <section id="ritual" className="py-16 sm:py-24 px-4 sm:px-6 max-w-6xl mx-auto">
      <div
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="rounded-[2.25rem] bg-white/80 backdrop-blur-xl border border-[#241814]/10 p-6 sm:p-10 shadow-[0_24px_60px_rgba(36,24,20,0.06)]"
      >
        {/* Top 6-Step Story Progress Bars */}
        <div className="grid grid-cols-6 gap-2 mb-6">
          {SLIDES.map((s, idx) => (
            <button
              key={s.id}
              onClick={() => setCurrentIndex(idx)}
              aria-label={`Go to ${s.title}`}
              className="h-1.5 rounded-full bg-[#241814]/10 overflow-hidden"
            >
              <div
                className={`h-full transition-all duration-500 ${
                  idx === currentIndex
                    ? 'w-full bg-[#241814]'
                    : idx < currentIndex
                    ? 'w-full bg-[#C69C2E]'
                    : 'w-0'
                }`}
              />
            </button>
          ))}
        </div>

        {/* Header + Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#8C6239]">
              {SLIDES[currentIndex].pill}
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl text-[#241814] mt-1">
              {SLIDES[currentIndex].title}
            </h2>
            <p className="text-xs sm:text-sm text-[#5C4942] mt-1">
              {SLIDES[currentIndex].subtitle}
            </p>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-center">
            <button
              onClick={() => setIsPaused(!isPaused)}
              aria-label={isPaused ? 'Play slideshow' : 'Pause slideshow'}
              className="p-2.5 rounded-full border border-[#241814]/15 hover:bg-[#FAF3EE] text-[#241814]"
            >
              {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
            </button>
            <button
              onClick={prevSlide}
              aria-label="Previous slide"
              className="p-2.5 rounded-full border border-[#241814]/15 hover:bg-[#FAF3EE] text-[#241814]"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={nextSlide}
              aria-label="Next slide"
              className="p-2.5 rounded-full bg-[#241814] text-[#FAF3EE] hover:bg-[#3B2820]"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Dynamic Slide Body */}
        <div className="min-h-[380px] flex items-center">
          <AnimatePresence mode="wait">
            {/* SLIDE 1: Editorial Flatlay (asset1) + Live Interactive Formula Highlights */}
            {currentIndex === 0 && (
              <motion.div
                key="slide-0"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.35 }}
                className="w-full grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
              >
                <div className="md:col-span-5 rounded-3xl overflow-hidden border border-[#241814]/10 aspect-[4/5] max-h-[430px] mx-auto bg-[#F8EAE1] shadow-md">
                  <img
                    src={PRODUCT_DATA.images.asset1}
                    alt="noryāe Barrier Balance Cleanser with Oat Extract and Niacinamide"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="md:col-span-7 space-y-4">
                  <div className="p-6 rounded-3xl bg-[#FAF3EE] border border-[#241814]/10 space-y-4">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8C6239]">
                      WHY YOUR SKIN WILL LOVE IT
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl text-[#241814]">
                      Dewy Gel Cushion. Zero Squeaky Tightness.
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                      {[
                        'pH 5.5 skin-friendly acid mantle balance',
                        'Gently cleanses without stripping moisture',
                        'Supports & strengthens the lipid barrier',
                        'Leaves skin calm, hydrated & soft',
                      ].map((point) => (
                        <div
                          key={point}
                          className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-white/80 border border-[#241814]/10"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#C69C2E] shrink-0 mt-0.5" />
                          <span className="text-xs font-medium text-[#241814] leading-snug">
                            {point}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

           {/* SLIDE 2: Key Ingredients (Editorial Flatlay + Interactive Active Cards) */}
            {currentIndex === 1 && (
              <motion.div
                key="slide-1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.35 }}
                className="w-full grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
              >
                <div className="md:col-span-5 rounded-3xl overflow-hidden border border-[#241814]/10 aspect-[4/5] max-h-[420px] mx-auto bg-[#F8EAE1] shadow-md">
                  <img
                    src={PRODUCT_DATA.images.keyIngredients}
                    alt="Oat Extract and Niacinamide Macro Flatlay"
                    className="w-full h-full object-cover scale-[1.06]"
                  />
                </div>

                <div className="md:col-span-7 space-y-4">
                  {/* Oat Extract Card */}
                  <div className="p-6 rounded-3xl bg-[#FAF3EE] border border-[#241814]/10 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8C6239]">
                        BOTANICAL SOOTHER • AVENA SATIVA
                      </span>
                      <span className="text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-[#F4E4D8] text-[#5C4942]">
                        Calms & Hydrates
                      </span>
                    </div>
                    <h4 className="font-serif text-2xl text-[#241814]">
                      Oat Kernel Extract
                    </h4>
                    <p className="text-xs sm:text-sm text-[#5C4942] leading-relaxed">
                      Packed with natural beta-glucans and soothing antioxidants that wrap sensitive, stressed skin in a calming moisture veil while lifting daily impurities without redness.
                    </p>
                  </div>

                  {/* Niacinamide Card */}
                  <div className="p-6 rounded-3xl bg-[#241814] text-[#FAF3EE] border border-[#C69C2E]/40 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#E8C872]">
                        BARRIER ARCHITECT • VITAMIN B3
                      </span>
                      <span className="text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-white/10 text-[#E8C872]">
                        Smooths & Balances
                      </span>
                    </div>
                    <h4 className="font-serif text-2xl">
                      Niacinamide (Vitamin B3)
                    </h4>
                    <p className="text-xs sm:text-sm text-[#E5D7CE] leading-relaxed">
                      Boosts natural ceramide synthesis, refines uneven texture, and keeps T-zone oil balanced so skin looks smooth, clear, and glass-like right after rinsing.
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            {/* SLIDE 3: Thoughtful Blend */}
            {currentIndex === 2 && (
              <motion.div
                key="slide-2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.35 }}
                className="w-full grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
              >
                <div className="md:col-span-5 rounded-3xl overflow-hidden border border-[#241814]/10 aspect-[4/5] max-h-[420px] mx-auto bg-[#F8EAE1]">
                  <img
                    src={PRODUCT_DATA.images.thoughtfulBlend}
                    alt="Glycerin, Panthenol, and Betaine"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="md:col-span-7 space-y-4">
                  <div className="p-6 rounded-3xl bg-[#FAF3EE] border border-[#241814]/10 space-y-3">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#8C6239]">
                      BARRIER-SUPPORTING CO-ACTIVES
                    </span>
                    <h4 className="font-serif text-2xl text-[#241814]">
                      Multi-Layer Humectant & Lipid Cushion
                    </h4>
                    <p className="text-xs sm:text-sm text-[#5C4942] leading-relaxed">
                      Alongside <strong>5 Essential Ceramides</strong>, our gel blends{' '}
                      <strong>Glycerin</strong>, <strong>Panthenol (Pro-Vitamin B5)</strong>, and{' '}
                      <strong>Betaine</strong> with{' '}
                      <strong>Allantoin, Cholesterol & Phytosphingosine</strong> so your skin
                      barrier feels conditioned even before applying moisturizer.
                    </p>
                  </div>
                  <div className="grid grid-cols-3 gap-3 text-center">
                    <div className="p-4 rounded-2xl bg-[#F4E4D8]/70">
                      <p className="font-serif text-base font-bold text-[#241814]">Glycerin</p>
                      <p className="text-[11px] text-[#6B5850] mt-0.5">Attracts moisture</p>
                    </div>
                    <div className="p-4 rounded-2xl bg-[#F4E4D8]/70">
                      <p className="font-serif text-base font-bold text-[#241814]">Panthenol</p>
                      <p className="text-[11px] text-[#6B5850] mt-0.5">Soothes & conditions</p>
                    </div>
                    <div className="p-4 rounded-2xl bg-[#F4E4D8]/70">
                      <p className="font-serif text-base font-bold text-[#241814]">Betaine</p>
                      <p className="text-[11px] text-[#6B5850] mt-0.5">Locks in comfort</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* SLIDE 4: How to Use */}
            {currentIndex === 3 && (
              <motion.div
                key="slide-3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.35 }}
                className="w-full grid grid-cols-1 lg:grid-cols-12 gap-5 items-center"
              >
                <div className="lg:col-span-4 rounded-3xl overflow-hidden border border-[#241814]/10 aspect-[4/5] max-h-[400px] mx-auto bg-[#F8EAE1]">
                  <img
                    src={PRODUCT_DATA.images.howToUse}
                    alt="How to Use noryāe Cleanser"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-4">
                  {PRODUCT_DATA.usageSteps.map((s) => (
                    <div
                      key={s.step}
                      className="p-6 rounded-3xl bg-[#FAF3EE] border border-[#241814]/10 flex flex-col justify-between"
                    >
                      <span className="font-serif text-3xl text-[#C69C2E] font-bold">
                        {s.step}
                      </span>
                      <div className="mt-6">
                        <h4 className="font-serif text-xl text-[#241814]">{s.title}</h4>
                        <p className="text-xs sm:text-sm text-[#5C4942] mt-2 leading-relaxed">
                          {s.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* SLIDE 5: 3D Cellular Barrier Science (asset2) + Timeline */}
            {currentIndex === 4 && (
              <motion.div
                key="slide-4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.35 }}
                className="w-full grid grid-cols-1 lg:grid-cols-12 gap-5 items-center"
              >
                <div className="lg:col-span-4 rounded-3xl overflow-hidden border border-[#241814]/10 aspect-[4/5] max-h-[410px] mx-auto bg-[#F8EAE1] shadow-md">
                  <img
                    src={PRODUCT_DATA.images.asset2}
                    alt="3D Cellular Skin Barrier Hydration and Niacinamide Infusion"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-4">
                  {PRODUCT_DATA.timelineResults.map((item, index) => (
                    <div
                      key={item.phase}
                      className={`p-6 rounded-3xl border flex flex-col justify-between ${
                        index === 2
                          ? 'bg-[#241814] text-[#FAF3EE] border-[#C69C2E]/50'
                          : 'bg-[#FAF3EE] text-[#241814] border-[#241814]/10'
                      }`}
                    >
                      <span
                        className={`inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest ${
                          index === 2 ? 'text-[#E8C872]' : 'text-[#8C6239]'
                        }`}
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        {item.phase}
                      </span>
                      <div className="mt-6">
                        <h4 className="font-serif text-xl">{item.headline}</h4>
                        <p
                          className={`text-xs sm:text-sm mt-2 leading-relaxed ${
                            index === 2 ? 'text-[#E5D7CE]' : 'text-[#5C4942]'
                          }`}
                        >
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

           {/* SLIDE 6: Full INCI List + Back Packaging */}
            {currentIndex === 5 && (
              <motion.div
                key="slide-5"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.35 }}
                className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
              >
                <div className="lg:col-span-4 rounded-3xl overflow-hidden border border-[#241814]/10 aspect-[4/5] max-h-[410px] mx-auto bg-[#F8EAE1] shadow-md">
                  <img
                    src={PRODUCT_DATA.images.backpack}
                    alt="noryāe Barrier Balance Cleanser Back Packaging & Ingredients"
                    className="w-full h-full object-cover scale-[1.06]"
                  />
                </div>
                <div className="lg:col-span-8 p-6 sm:p-8 rounded-3xl bg-[#FAF3EE] border border-[#241814]/10 space-y-4">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#8C6239]">
                    Complete Packaging INCI List
                  </p>
                  <p className="text-sm sm:text-base text-[#241814] leading-relaxed font-normal">
                    {PRODUCT_DATA.fullIngredients}
                  </p>
                  <p className="text-xs text-[#6B5850] pt-2 border-t border-[#241814]/10">
                    Caution: For external use only. Patch test before first use. Store in a cool,
                    dry place away from direct sunlight.
                  </p>
                </div>
              </motion.div>
            )}
              
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}