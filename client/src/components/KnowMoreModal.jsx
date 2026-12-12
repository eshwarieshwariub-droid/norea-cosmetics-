import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, FlaskConical, Droplets, TrendingUp } from 'lucide-react';
import './KnowMoreModal.css';

export default function KnowMoreModal({ product, isOpen, onClose }) {
  const [activeTab, setActiveTab] = useState('affects');

  if (!isOpen || !product?.knowMore) return null;

  const { howItAffects, madeOf, howToUse, regularResults } = product.knowMore;

  const tabs = [
    { id: 'affects', label: 'How It Works', icon: Sparkles },
    { id: 'madeOf', label: 'Ingredients', icon: FlaskConical },
    { id: 'howToUse', label: 'How to Use', icon: Droplets },
    { id: 'results', label: 'Results', icon: TrendingUp },
  ];

  return (
    <AnimatePresence>
      <div className="noryae-modal-overlay">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="noryae-modal-backdrop"
        />

        {/* Pop-Up Modal Window */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.96 }}
          transition={{ duration: 0.25 }}
          className="noryae-modal-box"
        >
          {/* Modal Header */}
          <div className="px-5 sm:px-8 py-4 sm:py-5 bg-white/80 border-b border-[#241814]/10 flex items-center justify-between gap-4">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#8C6239]">
                Deep Dive • {product.category}
              </span>
              <h3 className="font-serif text-xl sm:text-2xl text-[#241814]">
                {product.name}
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="p-2 rounded-full bg-[#FAF3EE] hover:bg-[#241814] hover:text-[#FAF3EE] text-[#241814] border border-[#241814]/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* 4-Section Navigation Pills */}
          <div className="px-5 sm:px-8 py-3 bg-[#F4E4D8]/60 border-b border-[#241814]/10 flex items-center gap-2 overflow-x-auto">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-all ${
                    isActive
                      ? 'bg-[#241814] text-[#FAF3EE] shadow-sm'
                      : 'bg-white/80 text-[#5C4942] hover:text-[#241814]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 text-[#C69C2E]" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Scrollable Modal Body */}
          <div className="flex-1 overflow-y-auto p-5 sm:p-8">
            {/* TAB 1: HOW IT AFFECTS YOUR SKIN */}
            {activeTab === 'affects' && (
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-5 rounded-3xl overflow-hidden aspect-[4/5] bg-white border border-[#241814]/10">
                  <img
                    src={howItAffects.image}
                    alt={howItAffects.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="md:col-span-7 space-y-4">
                  <div>
                    <h4 className="font-serif text-2xl sm:text-3xl text-[#241814]">
                      {howItAffects.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-[#5C4942] mt-1">
                      {howItAffects.subtitle}
                    </p>
                  </div>
                  <div className="space-y-3">
                    {howItAffects.points.map((pt, i) => (
                      <div
                        key={i}
                        className="p-4 rounded-2xl bg-white/90 border border-[#241814]/10 space-y-1"
                      >
                        <p className="font-serif text-lg text-[#241814]">{pt.heading}</p>
                        <p className="text-xs sm:text-sm text-[#5C4942] leading-relaxed">
                          {pt.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: WHAT IT IS MADE OF */}
            {activeTab === 'madeOf' && (
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                <div className="md:col-span-5 rounded-3xl overflow-hidden aspect-[4/5] bg-white border border-[#241814]/10">
                  <img
                    src={madeOf.image}
                    alt={madeOf.title}
                    className="w-full h-full object-cover scale-[1.06]"
                  />
                </div>
                <div className="md:col-span-7 space-y-4">
                  <div>
                    <h4 className="font-serif text-2xl sm:text-3xl text-[#241814]">
                      {madeOf.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-[#5C4942] mt-1">
                      {madeOf.subtitle}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {madeOf.keyActives.map((item, i) => (
                      <div
                        key={i}
                        className="p-3.5 rounded-2xl bg-white/90 border border-[#241814]/10"
                      >
                        <p className="text-xs font-bold text-[#241814]">{item.name}</p>
                        <p className="text-[11px] text-[#8C6239] mt-0.5">{item.role}</p>
                      </div>
                    ))}
                  </div>

                  <div className="p-4 rounded-2xl bg-white/70 border border-[#241814]/10 space-y-1.5">
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8C6239]">
                      Full Transparent INCI List
                    </p>
                    <p className="text-xs text-[#241814] leading-relaxed">
                      {madeOf.fullInci}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: HOW TO USE */}
            {activeTab === 'howToUse' && (
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-5 rounded-3xl overflow-hidden aspect-[4/5] bg-white border border-[#241814]/10">
                  <img
                    src={howToUse.image}
                    alt={howToUse.title}
                    className="w-full h-full object-cover scale-[1.06]"
                  />
                </div>
                <div className="md:col-span-7 space-y-4">
                  <div>
                    <h4 className="font-serif text-2xl sm:text-3xl text-[#241814]">
                      {howToUse.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-[#5C4942] mt-1">
                      {howToUse.subtitle}
                    </p>
                  </div>
                  <div className="space-y-3">
                    {howToUse.steps.map((s) => (
                      <div
                        key={s.step}
                        className="p-4 rounded-2xl bg-white/90 border border-[#241814]/10 flex gap-4 items-start"
                      >
                        <span className="font-serif text-2xl font-bold text-[#C69C2E]">
                          {s.step}
                        </span>
                        <div>
                          <p className="font-serif text-lg text-[#241814]">{s.title}</p>
                          <p className="text-xs sm:text-sm text-[#5C4942] mt-0.5">
                            {s.desc}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 4: REGULAR USAGE RESULTS */}
            {activeTab === 'results' && (
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-5 rounded-3xl overflow-hidden aspect-[4/5] bg-white border border-[#241814]/10">
                  <img
                    src={regularResults.image}
                    alt={regularResults.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="md:col-span-7 space-y-4">
                  <div>
                    <h4 className="font-serif text-2xl sm:text-3xl text-[#241814]">
                      {regularResults.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-[#5C4942] mt-1">
                      {regularResults.subtitle}
                    </p>
                  </div>
                  <div className="space-y-3">
                    {regularResults.timeline.map((item, i) => (
                      <div
                        key={i}
                        className="p-4 rounded-2xl bg-white/90 border border-[#241814]/10 space-y-1"
                      >
                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8C6239]">
                          {item.period}
                        </span>
                        <p className="text-xs sm:text-sm text-[#241814] leading-relaxed">
                          {item.result}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}