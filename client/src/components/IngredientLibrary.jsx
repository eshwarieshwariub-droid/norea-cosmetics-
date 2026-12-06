import { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, Sparkles, Leaf, Droplets, Layers, CheckCircle2 } from 'lucide-react';
import { PRODUCT_DATA } from '../data/mockData';

const ICON_MAP = {
  ceramides: Shield,
  niacinamide: Sparkles,
  oat: Leaf,
  panthenol: Droplets,
  humectants: Layers,
};

export default function IngredientLibrary() {
  const [activeTile, setActiveTile] = useState('ceramides');

  return (
    <section id="formula" className="py-16 sm:py-24 px-4 sm:px-6 max-w-6xl mx-auto">
      <div className="max-w-2xl mb-10 sm:mb-14">
        <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#8C6239]">
          THE BARRIER-BALANCING COMPLEX
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl text-[#241814] mt-2 leading-tight">
          5 clinically loved actives. Zero filler fluff.
        </h2>
        <p className="text-xs sm:text-sm text-[#5C4942] mt-3 leading-relaxed">
          Tap any Bento card below to inspect how each ingredient in{' '}
          <span className="font-semibold text-[#241814]">noryāe Barrier Balance Cleanser</span>{' '}
          protects and hydrates your skin barrier during cleansing.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5">
        {PRODUCT_DATA.bentoIngredients.map((item) => {
          const IconComponent = ICON_MAP[item.id] || Sparkles;
          const isSelected = activeTile === item.id;

          const colSpanClass =
            item.size === 'large'
              ? 'md:col-span-7'
              : item.size === 'medium'
              ? 'md:col-span-5'
              : 'md:col-span-6';

          return (
            <motion.div
              key={item.id}
              layout
              onClick={() => setActiveTile(item.id)}
              onMouseEnter={() => setActiveTile(item.id)}
              whileHover={{ y: -3 }}
              className={`${colSpanClass} cursor-pointer rounded-[1.75rem] p-6 sm:p-7 transition-all duration-300 border relative overflow-hidden ${
                isSelected
                  ? 'bg-[#241814] text-[#FAF3EE] border-[#C69C2E]/60 shadow-[0_20px_45px_rgba(36,24,20,0.16)]'
                  : 'bg-white/75 hover:bg-white text-[#241814] border-[#241814]/10 shadow-sm'
              }`}
            >
              <div className="flex items-center justify-between gap-3 mb-4">
                <span
                  className={`text-[10px] font-bold uppercase tracking-[0.2em] px-3 py-1 rounded-full ${
                    isSelected
                      ? 'bg-[#C69C2E]/20 text-[#E8C872]'
                      : 'bg-[#F4E4D8] text-[#6B5850]'
                  }`}
                >
                  {item.tag}
                </span>

                <div
                  className={`w-10 h-10 rounded-2xl flex items-center justify-center ${
                    isSelected
                      ? 'bg-[#C69C2E]/20 text-[#E8C872]'
                      : 'bg-[#FAF3EE] text-[#8C6239]'
                  }`}
                >
                  <IconComponent className="w-5 h-5" />
                </div>
              </div>

              <h3 className="font-serif text-xl sm:text-2xl leading-snug">{item.title}</h3>
              <p
                className={`text-xs font-medium mt-0.5 ${
                  isSelected ? 'text-[#E8C872]' : 'text-[#8C6239]'
                }`}
              >
                {item.subTitle}
              </p>

              <p
                className={`text-sm font-medium mt-4 leading-relaxed ${
                  isSelected ? 'text-white' : 'text-[#241814]'
                }`}
              >
                {item.shortEffect}
              </p>

              <div
                className={`mt-3 pt-3 border-t text-xs leading-relaxed ${
                  isSelected
                    ? 'border-white/15 text-[#E5D7CE]'
                    : 'border-[#241814]/10 text-[#6B5850]'
                }`}
              >
                {item.deepScience}
              </div>
            </motion.div>
          );
        })}

        <div className="md:col-span-12 rounded-[1.75rem] bg-[#F4E4D8]/85 border border-[#C69C2E]/25 p-5 sm:p-6 flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#241814]">
            Clean Barrier Promise:
          </span>
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            {PRODUCT_DATA.cleanBadges.map((badge) => (
              <span
                key={badge}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/85 text-[#241814] text-xs font-medium border border-[#241814]/10"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-[#C69C2E]" />
                {badge}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}