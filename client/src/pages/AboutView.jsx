// client/src/pages/AboutView.jsx
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { BRAND_DATA } from '../data/mockData';
import './AboutView.css';

export default function AboutView({ onNavigate }) {
  return (
    <div className="noryae-about-page">
      <section className="noryae-about-card space-y-4">
        <span className="norie-kicker">Our Story • {BRAND_DATA.name}</span>
        <h1 className="font-serif text-3xl sm:text-5xl text-[#1F2421]">
          {BRAND_DATA.tagline}
        </h1>
        {BRAND_DATA.fullAbout.map((para, i) => (
          <p key={i} className="text-sm sm:text-base text-[#35423C] leading-relaxed">
            {para}
          </p>
        ))}

        <div className="pt-2 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => onNavigate('shop')}
            className="norie-btn-forest"
          >
            <span>Explore Our Products</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="norie-btn-outline"
          >
            <span>Contact & Company Info</span>
          </button>
        </div>
      </section>

      <section className="noryae-about-pillars">
        {BRAND_DATA.pillars.map((p) => (
          <div key={p.title} className="noryae-about-card">
            <h2 className="font-serif text-xl text-[#1F2421]">{p.title}</h2>
            <p className="text-xs sm:text-sm text-[#525C57] mt-2 leading-relaxed">{p.desc}</p>
          </div>
        ))}
      </section>

      <section className="rounded-2xl bg-[#DCE5DC] p-6 sm:p-8 space-y-3">
        <h2 className="font-serif text-2xl text-[#1F2421]">What Norie Does Not Claim</h2>
        <ul className="space-y-2 text-xs sm:text-sm text-[#1F2421]">
          {BRAND_DATA.whatWeDoNotClaim.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <ShieldCheck className="w-4 h-4 text-[#263C35] shrink-0 mt-0.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}