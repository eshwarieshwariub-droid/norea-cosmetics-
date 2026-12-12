// client/src/components/Footer.jsx
import { useState } from 'react';
import { BRAND_DATA, PRODUCTS } from '../data/mockData';
import './Footer.css';

export default function Footer({ onNavigate, onSelectProduct }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const featuredCleanser = PRODUCTS[0];

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="norie-footer">
      <div className="norie-footer-inner">
        {/* NEWSLETTER */}
        <div className="norie-footer-newsletter">
          <div className="max-w-lg">
            <span className="norie-footer-kicker">NEWSLETTER</span>
            <h3 className="norie-footer-nl-title">A little care, straight to your inbox.</h3>
            <p className="norie-footer-nl-sub">
              Get skincare tips, ingredient insights and updates from Noryae.
            </p>
          </div>

          {subscribed ? (
            <p className="text-xs font-semibold text-[#4ECBA5]">
              Thank you for subscribing to Noryae updates.
            </p>
          ) : (
            <form onSubmit={handleSubscribe} className="norie-footer-nl-form">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address"
                aria-label="Email address"
                className="norie-footer-nl-input"
              />
              <button type="submit" className="norie-footer-nl-btn">
                Subscribe
              </button>
            </form>
          )}
        </div>

        {/* MAIN COLUMNS */}
        <div className="norie-footer-grid">
          {/* BRAND IDENTITY */}
          <div>
            <span className="norie-footer-brand-name">NORYAE</span>
            <span className="norie-footer-tagline">Beauty. Balance. You.</span>
            <p className="norie-footer-brand-desc">
              Simple skincare. Thoughtful everyday care.
            </p>
          </div>

          {/* EXPLORE */}
          <div>
            <h4 className="norie-footer-col-title">EXPLORE</h4>
            <ul className="norie-footer-list">
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onSelectProduct ? onSelectProduct(featuredCleanser) : onNavigate('shop')
                  }
                  className="norie-footer-link"
                >
                  Discover our cleanser
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('ingredients')}
                  className="norie-footer-link"
                >
                  Ingredients
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('learn')}
                  className="norie-footer-link"
                >
                  Skincare guides
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('quiz')}
                  className="norie-footer-link"
                >
                  Find your routine
                </button>
              </li>
            </ul>
          </div>

          {/* ABOUT NORYAE */}
          <div>
            <h4 className="norie-footer-col-title">ABOUT NORYAE</h4>
            <ul className="norie-footer-list">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="norie-footer-link"
                >
                  Our philosophy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="norie-footer-link"
                >
                  Our story
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="norie-footer-link"
                >
                  Contact us
                </button>
              </li>
              <li>
                <a
                  href={BRAND_DATA.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="norie-footer-link"
                >
                  Follow us on Instagram
                </a>
              </li>
            </ul>
          </div>

          {/* CUSTOMER CARE */}
          <div>
            <h4 className="norie-footer-col-title">CUSTOMER CARE</h4>
            <ul className="norie-footer-list">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('shipping')}
                  className="norie-footer-link"
                >
                  Shipping information
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('shipping')}
                  className="norie-footer-link"
                >
                  Returns &amp; refunds
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('faq')}
                  className="norie-footer-link"
                >
                  FAQs
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('privacy')}
                  className="norie-footer-link"
                >
                  Privacy policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('terms')}
                  className="norie-footer-link"
                >
                  Terms &amp; conditions
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* BOTTOM COPYRIGHT & REGION */}
        <div className="norie-footer-bottom">
          <span>© 2026 Noryae. All rights reserved.</span>
          <span>India | INR</span>
        </div>
      </div>
    </footer>
  );
}