import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  ArrowUpRight,
  ShieldCheck,
  Droplets,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { PRODUCT_DATA } from '../data/mockData';

const HERO_VIEWS = [
  {
    id: 'bottle',
    label: 'Bottle',
    src: PRODUCT_DATA.images.bottle,
    alt: 'noryāe Barrier Balance Cleanser 120ml Bottle',
    fit: 'object-cover object-center',
  },
  {
    id: 'frontpack',
    label: 'Front Box',
    src: PRODUCT_DATA.images.frontpack2,
    alt: 'noryāe Barrier Balance Cleanser Front Box Packaging',
    fit: 'object-contain p-3',
  },
  {
    id: 'backpack',
    label: 'Back & INCI',
    src: PRODUCT_DATA.images.info,
    alt: 'noryāe Barrier Balance Cleanser Back Box Packaging & Ingredients',
    fit: 'object-contain p-3',
  },
  {
    id: 'sidepack',
    label: 'Side 1',
    src: PRODUCT_DATA.images.sidepack,
    alt: 'noryāe Barrier Balance Cleanser Side Box Packaging',
    fit: 'object-contain p-3',
  },
  {
    id: 'sidepack2',
    label: 'Side 2',
    src: PRODUCT_DATA.images.frontpack,
    alt: 'noryāe Barrier Balance Cleanser Side Box Packaging 2',
    fit: 'object-contain p-3',
  },
];

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeView = HERO_VIEWS[activeIndex];

  const prevView = () =>
    setActiveIndex((prev) => (prev - 1 + HERO_VIEWS.length) % HERO_VIEWS.length);
  const nextView = () =>
    setActiveIndex((prev) => (prev + 1) % HERO_VIEWS.length);

  return (
    <section className="relative pt-10 pb-20 sm:pt-14 sm:pb-28 overflow-hidden">
      {/* FOREGROUND HERO CONTENT */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        {/* Left Frosted Glass Editorial Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-6 space-y-6 text-center lg:text-left rounded-[2rem] p-6 sm:p-8 bg-[#FAF3EE]/75 backdrop-blur-xl border border-white/80 shadow-[0_16px_40px_rgba(36,24,20,0.06)]"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-[#C69C2E]/30 text-[11px] font-semibold tracking-[0.18em] uppercase text-[#5C4942]">
            <Sparkles className="w-3.5 h-3.5 text-[#C69C2E]" />
            <span>
              New Launch • {PRODUCT_DATA.ph} • {PRODUCT_DATA.skinSuitability}
            </span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-[54px] leading-[1.08] tracking-tight text-[#241814]">
            Cleanse without the{' '}
            <span className="italic text-[#8C6239]">tight-skin</span> tax.
          </h1>

          <p className="text-sm sm:text-base text-[#5C4942] leading-relaxed">
            Meet the{' '}
            <strong className="font-semibold text-[#241814]">
              {PRODUCT_DATA.name}
            </strong>
            —a cushiony hydrating gel powered by{' '}
            <strong className="font-semibold text-[#241814]">
              Oat Extract
            </strong>
            ,{' '}
            <strong className="font-semibold text-[#241814]">
              Niacinamide
            </strong>
            , and{' '}
            <strong className="font-semibold text-[#241814]">
              5 Essential Ceramides
            </strong>{' '}
            to protect every complexion from wash one.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-1">
            <a
              href={PRODUCT_DATA.amazonUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#241814] hover:bg-[#3B2820] text-[#FAF3EE] px-7 py-3.5 text-xs sm:text-sm font-semibold tracking-wide shadow-lg transition-all hover:scale-[1.02]"
            >
              <span>Shop Official Launch on Amazon</span>
              <ArrowUpRight className="w-4 h-4 text-[#E8C872]" />
            </a>

            <a
              href="#formula"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-white/90 hover:bg-white border border-[#241814]/15 text-[#241814] px-6 py-3.5 text-xs sm:text-sm font-medium transition-all"
            >
              <span>Explore Barrier Science</span>
            </a>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs text-[#6B5850]">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#C69C2E]" />
              5 Ceramides Complex
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Droplets className="w-4 h-4 text-[#C69C2E]" />
              {PRODUCT_DATA.volume} • {PRODUCT_DATA.price}
            </span>
          </div>
        </motion.div>

        {/* Right Product Bottle & Real Box Showcase Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="lg:col-span-6 relative flex flex-col items-center"
        >
          <div className="relative w-full max-w-md">
            <div className="relative rounded-[2.25rem] p-3 bg-white/80 backdrop-blur-xl border border-white/90 shadow-[0_24px_60px_rgba(36,24,20,0.12)] space-y-2.5">
              {/* Image Frame */}
              <div className="rounded-[1.75rem] overflow-hidden bg-[#FAF3EE] aspect-[4/5] relative flex items-center justify-center">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeView.id}
                    src={activeView.src}
                    alt={activeView.alt}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.28 }}
                    className={`w-full h-full ${activeView.fit} hover:scale-105 transition-transform duration-700`}
                  />
                </AnimatePresence>

                {/* Prev / Next Arrows for Easy Mobile & Desktop Browsing */}
                <button
                  type="button"
                  onClick={prevView}
                  aria-label="Previous packaging view"
                  className="absolute left-2.5 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-white/85 hover:bg-white text-[#241814] border border-[#241814]/10 shadow-md"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={nextView}
                  aria-label="Next packaging view"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-white/85 hover:bg-white text-[#241814] border border-[#241814]/10 shadow-md"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              {/* Mobile-Friendly Scrollable Pill Bar Docked Below Image */}
              <div className="flex items-center justify-start sm:justify-center gap-1.5 overflow-x-auto px-1.5 py-1.5 rounded-2xl bg-[#241814] text-[#FAF3EE]">
                {HERO_VIEWS.map((view, idx) => {
                  const isActive = activeIndex === idx;
                  return (
                    <button
                      key={view.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`px-3 py-1.5 rounded-xl text-[11px] font-semibold whitespace-nowrap shrink-0 transition-all ${
                        isActive
                          ? 'bg-[#FAF3EE] text-[#241814] shadow-sm'
                          : 'text-[#FAF3EE]/80 hover:text-white'
                      }`}
                    >
                      {view.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Floating Active Badges (Desktop Only so Mobile Never Clips) */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden sm:block absolute -left-6 top-8 px-4 py-2.5 rounded-2xl bg-white/90 backdrop-blur-xl border border-[#241814]/10 shadow-lg z-20"
            >
              <p className="text-[10px] uppercase tracking-widest text-[#8C6239] font-bold">
                Soothing Active
              </p>
              <p className="text-xs font-semibold text-[#241814]">
                Oat Extract + Panthenol
              </p>
            </motion.div>

            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden sm:block absolute -right-6 bottom-20 px-4 py-2.5 rounded-2xl bg-[#241814]/95 backdrop-blur-xl text-[#FAF3EE] border border-[#C69C2E]/40 shadow-xl z-20"
            >
              <p className="text-[10px] uppercase tracking-widest text-[#E8C872] font-bold">
                Skin-Identical Shield
              </p>
              <p className="text-xs font-medium">Niacinamide + 5 Ceramides</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}