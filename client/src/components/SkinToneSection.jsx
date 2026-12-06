import { useState } from 'react';
import { motion } from 'framer-motion';
import { PRODUCT_DATA } from '../data/mockData';

export default function SkinToneSection() {
  const [selectedId, setSelectedId] = useState('all');
  const activeProfile =
    PRODUCT_DATA.complexionProfiles.find((p) => p.id === selectedId) ||
    PRODUCT_DATA.complexionProfiles[0];

  return (
    <section id="complexions" className="py-16 sm:py-24 px-4 sm:px-6 max-w-6xl mx-auto">
      <div className="rounded-[2.25rem] bg-gradient-to-br from-[#F4E4D8] via-[#FAF3EE] to-[#EFE0D4] border border-[#241814]/10 p-7 sm:p-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: Interactive Complexion & Skin Type Selector */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#8C6239]">
                {PRODUCT_DATA.tagline}
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#241814] mt-2 leading-tight">
                Formulated to celebrate every complexion & skin type.
              </h2>
              <p className="text-xs sm:text-sm text-[#5C4942] mt-2.5 leading-relaxed">
                Whether your skin is fair, olive, medium, or deep melanin-rich—or feels dry, tight,
                oily, or easily irritated—healthy glow starts with an intact acid mantle:
              </p>
            </div>

            {/* Interactive Complexion Pills */}
            <div className="flex flex-wrap gap-2.5">
              {PRODUCT_DATA.complexionProfiles.map((profile) => {
                const active = profile.id === selectedId;
                return (
                  <button
                    key={profile.id}
                    onClick={() => setSelectedId(profile.id)}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold transition-all ${
                      active
                        ? 'bg-[#241814] text-[#FAF3EE] shadow-md scale-[1.02]'
                        : 'bg-white/80 hover:bg-white text-[#241814] border border-[#241814]/10'
                    }`}
                  >
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-white/60 shadow-inner"
                      style={{ background: profile.swatch }}
                    />
                    <span>{profile.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Active Complexion Insight Card */}
            <motion.div
              key={activeProfile.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="p-6 rounded-3xl bg-white/85 backdrop-blur-md border border-[#241814]/10 space-y-2"
            >
              <h3 className="font-serif text-xl sm:text-2xl text-[#241814]">
                {activeProfile.headline}
              </h3>
              <p className="text-xs sm:text-sm text-[#5C4942] leading-relaxed">
                {activeProfile.body}
              </p>
            </motion.div>
          </div>

          {/* Right: Five Diverse Glowing Complexions Portrait (asset3) */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="rounded-[2rem] overflow-hidden border border-[#241814]/10 shadow-xl max-w-sm aspect-[4/5] bg-[#F8EAE1]">
              <img
                src={PRODUCT_DATA.images.asset3}
                alt="Healthy glowing skin across normal, dry, oily, combination, and sensitive skin types"
                className="w-full h-full object-cover object-top scale-[1.06]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}