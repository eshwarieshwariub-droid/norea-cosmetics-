import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Sparkles, ArrowRight, Check, ShieldCheck, Heart } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const { showNotification } = useCart();

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    showNotification('Welcome to the NORYAE Inner Circle! Privilege code NOREA10 unlocked.');
  };

  return (
    <footer className="bg-charcoal-900 text-cream-200 pt-16 pb-12 border-t border-charcoal-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        
        {/* Newsletter Section */}
        <div className="bg-charcoal-800/80 border border-charcoal-700/60 rounded-3xl p-8 sm:p-12 mb-16 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-dustyRose-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-2xl mx-auto text-center space-y-4 relative z-10">
            <div className="inline-flex items-center gap-2 text-dustyRose-300 text-[11px] uppercase tracking-[0.25em] font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>The NORYAE Gazette</span>
            </div>
            <h3 className="font-serif text-3xl sm:text-4xl text-cream-50 font-normal">
              Join the Inner Circle of Cellular Luminescence
            </h3>
            <p className="text-xs sm:text-sm text-cream-300 font-light leading-relaxed">
              Receive private invitations to limited seasonal harvests, bespoke dermatological consultations, and 10% privilege on your debut acquisition.
            </p>

            {subscribed ? (
              <div className="inline-flex items-center gap-2 bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 px-6 py-3 rounded-full text-xs font-semibold">
                <Check className="w-4 h-4" />
                <span>Privilege code NOREA10 has been issued to {email}</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto pt-2">
                <input
                  type="email"
                  required
                  placeholder="Enter your private email..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 px-4 py-3 rounded-full bg-charcoal-900/90 border border-charcoal-600 text-cream-100 placeholder-charcoal-400 text-xs focus:outline-none focus:border-dustyRose-400"
                />
                <button
                  type="submit"
                  className="px-6 py-3 rounded-full bg-cream-100 text-charcoal-900 font-semibold text-xs uppercase tracking-wider hover:bg-dustyRose-300 transition-colors flex items-center justify-center gap-1.5 shadow-md"
                >
                  <span>Subscribe</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* 4 Luxury Columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12 text-xs">
          {/* Column 1 */}
          <div className="space-y-3">
            <h4 className="font-serif text-base text-cream-50 uppercase tracking-widest font-normal">
              House of NORYAE
            </h4>
            <ul className="space-y-2 text-cream-400 font-light">
              <li><a href="#" className="hover:text-dustyRose-300 transition-colors">Our Botanical Philosophy</a></li>
              <li><a href="#" className="hover:text-dustyRose-300 transition-colors">Clean Clinical Standard</a></li>
              <li><a href="#" className="hover:text-dustyRose-300 transition-colors">Sustainable Frosted Glass</a></li>
              <li><a href="#" className="hover:text-dustyRose-300 transition-colors">Flagship Boutiques (Mumbai & Delhi)</a></li>
              <li><a href="#" className="hover:text-dustyRose-300 transition-colors">Careers in Haute Skincare</a></li>
            </ul>
          </div>

          {/* Column 2 */}
          <div className="space-y-3">
            <h4 className="font-serif text-base text-cream-50 uppercase tracking-widest font-normal">
              Boutiques
            </h4>
            <ul className="space-y-2 text-cream-400 font-light">
              <li><a href="#bestsellers" className="hover:text-dustyRose-300 transition-colors">Serums & Active Nectars</a></li>
              <li><a href="#bestsellers" className="hover:text-dustyRose-300 transition-colors">Cashmere Hydration Crèmes</a></li>
              <li><a href="#complexion" className="hover:text-dustyRose-300 transition-colors">Complexion Tints & Veil SPFs</a></li>
              <li><a href="#routine" className="hover:text-dustyRose-300 transition-colors">AM / PM Regimen Sets</a></li>
              <li><a href="#bestsellers" className="hover:text-dustyRose-300 transition-colors">Limited Vault Releases</a></li>
            </ul>
          </div>

          {/* Column 3 */}
          <div className="space-y-3">
            <h4 className="font-serif text-base text-cream-50 uppercase tracking-widest font-normal">
              Client Concierge
            </h4>
            <ul className="space-y-2 text-cream-400 font-light">
              <li><a href="#" className="hover:text-dustyRose-300 transition-colors">Complimentary Delivery Policy</a></li>
              <li><a href="#" className="hover:text-dustyRose-300 transition-colors">Track Order & Dispatch</a></li>
              <li><a href="#" className="hover:text-dustyRose-300 transition-colors">Book Virtual Skin Consultation</a></li>
              <li><a href="#" className="hover:text-dustyRose-300 transition-colors">Returns & Guarantee Policy</a></li>
              <li><a href="#" className="hover:text-dustyRose-300 transition-colors">VIP Concierge: +91 800-NOREA-01</a></li>
            </ul>
          </div>

          {/* Column 4 */}
          <div className="space-y-3">
            <h4 className="font-serif text-base text-cream-50 uppercase tracking-widest font-normal">
              Science & Ethics
            </h4>
            <ul className="space-y-2 text-cream-400 font-light">
              <li><a href="#ingredients" className="hover:text-dustyRose-300 transition-colors">Active Ingredient Glossary</a></li>
              <li><a href="#results" className="hover:text-dustyRose-300 transition-colors">Independent Clinical Data</a></li>
              <li><a href="#" className="hover:text-dustyRose-300 transition-colors">Dermatological Board Review</a></li>
              <li><a href="#" className="hover:text-dustyRose-300 transition-colors">Zero Animal Testing Seal</a></li>
              <li><a href="#" className="hover:text-dustyRose-300 transition-colors">100% Recyclable Packaging</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-charcoal-800 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-cream-400">
          <div className="flex items-center gap-2">
            <span className="font-serif text-base font-semibold tracking-widest text-cream-100 uppercase">NORYAE</span>
            <span className="text-charcoal-500">|</span>
            <span>© 2026 Norea Cosmetics Private Limited. All Rights Reserved.</span>
          </div>

          <div className="flex items-center gap-4 text-cream-400">
            <span>UPI • RuPay • Visa • Mastercard • Net Banking</span>
            <span className="hidden sm:inline text-charcoal-500">•</span>
            <span className="flex items-center gap-1 text-dustyRose-300">
              <ShieldCheck className="w-3.5 h-3.5" /> Certified Authentic
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}
