import { ArrowUpRight, Instagram, Sparkles, MessageCircleQuestion } from 'lucide-react';
import { PRODUCT_DATA } from '../data/mockData';

export default function Footer() {
  return (
    <footer className="pt-8 pb-14 px-4 sm:px-6 max-w-6xl mx-auto w-full">
      {/* New Launch Conversion Banner */}
      <div className="rounded-[2.25rem] bg-[#241814] text-[#FAF3EE] p-8 sm:p-12 text-center relative overflow-hidden">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/10 text-[#E8C872] text-[11px] font-bold uppercase tracking-[0.2em] mb-4">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Newly Launched • Direct Official Channels</span>
        </div>

        <h2 className="font-serif text-3xl sm:text-5xl leading-tight max-w-2xl mx-auto">
          Start your barrier-first ritual today.
        </h2>
        <p className="text-xs sm:text-sm text-[#D9C7BC] max-w-lg mx-auto mt-3 leading-relaxed">
          Available now on Amazon India ({PRODUCT_DATA.volume} • {PRODUCT_DATA.price}). Have a question about the formula or your skin type? Ask directly on our Amazon listing or connect with us on Instagram.
        </p>

        <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3.5 mt-7">
          <a
            href={PRODUCT_DATA.amazonUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#E8C872] hover:bg-[#F0D486] text-[#241814] px-7 py-3.5 text-xs sm:text-sm font-bold tracking-wide transition-transform hover:scale-[1.03]"
          >
            <span>Order on Amazon ({PRODUCT_DATA.price})</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>

          <a
            href={PRODUCT_DATA.amazonQuestionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-[#FAF3EE] px-6 py-3.5 text-xs sm:text-sm font-medium transition-all"
          >
            <MessageCircleQuestion className="w-4 h-4 text-[#E8C872]" />
            <span>Product Questions? Ask on Amazon</span>
          </a>

          <a
            href={PRODUCT_DATA.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-[#FAF3EE] px-6 py-3.5 text-xs sm:text-sm font-medium transition-all"
          >
            <Instagram className="w-4 h-4 text-[#E8C872]" />
            <span>Follow @noryaecosmetics</span>
          </a>
        </div>
      </div>

      {/* Bottom Legal & Packaging Info */}
      <div className="mt-8 pt-6 border-t border-[#241814]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6B5850]">
        <div>
          <span className="font-serif text-lg text-[#241814] mr-2">{PRODUCT_DATA.brand}</span>
          <span>• {PRODUCT_DATA.tagline}</span>
        </div>
        <div className="text-center sm:text-right">
          Net Content: {PRODUCT_DATA.volume} • MRP: {PRODUCT_DATA.price} (Incl. of all taxes) • Made in India
        </div>
      </div>
    </footer>
  );
}