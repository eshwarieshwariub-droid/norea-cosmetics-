// client/src/pages/ContactView.jsx
import { useState } from 'react';
import { Mail, Phone, MapPin, Instagram, CheckCircle2 } from 'lucide-react';
import { BRAND_DATA } from '../data/mockData';
import './ContactView.css';

export default function ContactView() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="noryae-contact-page">
      <div className="noryae-contact-grid">
        <div className="noryae-contact-card space-y-5">
          <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#8C6239]">
            Get in Touch
          </span>
          <h1 className="font-serif text-3xl text-[#241814]">Contact {BRAND_DATA.name}</h1>
          <p className="text-xs sm:text-sm text-[#5C4942] leading-relaxed">
            Questions about ingredients, skin suitability, or retail partnerships? Reach out anytime.
          </p>

          <div className="space-y-3 text-xs sm:text-sm text-[#241814]">
            <p className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-[#8C6239]" />
              <span>{BRAND_DATA.contact.email}</span>
            </p>
            <p className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#8C6239]" />
              <span>{BRAND_DATA.contact.phone}</span>
            </p>
            <p className="flex items-center gap-2.5">
              <MapPin className="w-4 h-4 text-[#8C6239]" />
              <span>{BRAND_DATA.contact.location}</span>
            </p>
            <a
              href={BRAND_DATA.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[#8C6239] font-semibold pt-2"
            >
              <Instagram className="w-4 h-4" />
              <span>{BRAND_DATA.instagram.handle}</span>
            </a>
          </div>
        </div>

        <div className="noryae-contact-card">
          {sent ? (
            <div className="py-10 text-center space-y-3">
              <CheckCircle2 className="w-10 h-10 text-emerald-700 mx-auto" />
              <h2 className="font-serif text-2xl text-[#241814]">Message Received</h2>
              <p className="text-xs sm:text-sm text-[#5C4942]">
                Thank you for reaching out to {BRAND_DATA.name}. Our team will get back to you shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="font-serif text-2xl text-[#241814]">Send Us a Note</h2>
              <input required placeholder="Your Name *" className="noryae-contact-input" />
              <input
                required
                type="email"
                placeholder="Your Email *"
                className="noryae-contact-input"
              />
              <textarea
                required
                rows={4}
                placeholder="How can we help you? *"
                className="noryae-contact-input"
              />
              <button
                type="submit"
                className="px-7 py-3.5 rounded-full bg-[#241814] text-[#FAF3EE] text-xs font-semibold"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}