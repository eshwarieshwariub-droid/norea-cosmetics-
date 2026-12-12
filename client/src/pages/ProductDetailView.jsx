// client/src/pages/ProductDetailView.jsx
import { useState, useEffect } from 'react';
import {
  ArrowLeft,
  ShoppingBag,
  ArrowUpRight,
  Check,
  AlertTriangle,
  MapPin,
} from 'lucide-react';
import './ProductDetailView.css';

export default function ProductDetailView({ product, onBack, onAddToBag }) {
  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [pincode, setPincode] = useState('');
  const [pincodeMsg, setPincodeMsg] = useState('');

  useEffect(() => {
    setActiveImgIdx(0);
    setPincode('');
    setPincodeMsg('');
  }, [product]);

  if (!product) return null;

  const gallery = product.gallery || [];
  const activeMedia = gallery[activeImgIdx] || gallery[0];

  const handleCheckPincode = (e) => {
    e.preventDefault();
    if (/^\d{6}$/.test(pincode.trim())) {
      setPincodeMsg(
        `Estimated dispatch in 24–48 hrs • Standard delivery in 3–5 business days to ${pincode}.`
      );
    } else {
      setPincodeMsg('Please enter a valid 6-digit Indian pincode.');
    }
  };

  return (
    <div className="norie-pdp">
      <button type="button" onClick={onBack} className="norie-pdp-back">
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Shop</span>
      </button>

      {/* ABOVE THE FOLD: GALLERY + BUY BOX */}
      <div className="norie-pdp-top-grid">
        <div className="norie-pdp-gallery">
          <div className="norie-pdp-stage">
            {activeMedia && (
              <img
                src={activeMedia.src}
                alt={product.name}
                className={`w-full h-full ${activeMedia.fit || 'object-cover'}`}
              />
            )}
          </div>

          {gallery.length > 1 && (
            <div className="norie-pdp-thumbs">
              {gallery.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveImgIdx(idx)}
                  className={`norie-pdp-thumb ${activeImgIdx === idx ? 'active' : ''}`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Dark Buy Box */}
        <div className="norie-pdp-buybox">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-[#4ECBA5]/15 border border-[#4ECBA5]/40 text-[#4ECBA5] text-xs font-semibold mb-2.5">
              {product.fitLabel}
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl text-[#F7F5EF] leading-tight">
              {product.name}
            </h1>
            <p className="text-xs text-[#78C2D4] mt-1.5">
              {product.category} • {product.texture} • {product.ph}
            </p>
          </div>

          <div className="flex flex-wrap items-baseline gap-3">
            <span className="text-3xl font-bold text-[#4ECBA5]">₹{product.price}</span>
            <span className="text-xs text-[#F7F5EF]/80">
              Net Qty: <strong className="text-[#F7F5EF]">{product.quantity}</strong> • MRP
              inclusive of all taxes
            </span>
          </div>

          <p className="text-sm text-[#F7F5EF]/90 leading-relaxed">{product.shortSummary}</p>

          {/* Delivery Pincode Estimate */}
          <form onSubmit={handleCheckPincode} className="norie-pincode-box">
            <div className="norie-pincode-input-wrap">
              <MapPin className="w-4 h-4 text-[#4ECBA5] shrink-0" />
              <input
                type="text"
                inputMode="numeric"
                maxLength={6}
                placeholder="Enter 6-digit pincode"
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                className="norie-pincode-input"
              />
            </div>
            <button type="submit" className="norie-pincode-btn">
              Check Delivery
            </button>
            {pincodeMsg && (
              <p className="w-full text-xs text-[#4ECBA5] font-medium pt-1">{pincodeMsg}</p>
            )}
          </form>

          {/* Primary Actions */}
          <div className="norie-pdp-cta-row">
            <button
              type="button"
              onClick={() => onAddToBag(product)}
              className="norie-pdp-bag-btn"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Add to Bag • ₹{product.price}</span>
            </button>

            {product.amazonUrl && (
              <a
                href={product.amazonUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="norie-pdp-amazon-btn"
              >
                <span>Buy on Amazon</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
      </div>

      {/* BELOW THE FOLD: SCANNABLE PRODUCT EVIDENCE & DIRECTIONS */}
      <div className="norie-pdp-sections">
        {/* 01. What It Does */}
        <section className="norie-pdp-card">
          <span className="norie-pdp-kicker">01 • Role &amp; Benefits</span>
          <h2 className="font-serif text-2xl text-[#F7F5EF]">What it does</h2>
          <ul className="space-y-2.5 text-xs sm:text-sm text-[#F7F5EF]/90">
            {product.whatItDoes.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#4ECBA5] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* 02. Who It May Suit / May Not Suit */}
        <section className="norie-pdp-card">
          <span className="norie-pdp-kicker">02 • Skin Suitability</span>
          <h2 className="font-serif text-2xl text-[#F7F5EF]">Who it suits &amp; limitations</h2>
          <div className="norie-pdp-subcard is-mint">
            <strong className="text-[#4ECBA5]">May suit:</strong>{' '}
            <span>{product.suitability.maySuit}</span>
          </div>
          <div className="norie-pdp-subcard">
            <strong className="text-[#78C2D4]">May not suit:</strong>{' '}
            <span>{product.suitability.mayNotSuit}</span>
          </div>
        </section>

        {/* 03. Ingredients & Full INCI */}
        <section className="norie-pdp-card">
          <span className="norie-pdp-kicker">03 • Formulation</span>
          <h2 className="font-serif text-2xl text-[#F7F5EF]">Ingredients &amp; Full INCI</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {product.ingredientsDetail.highlighted.map((ing) => (
              <div key={ing.name} className="norie-pdp-ing-box">
                <p className="text-xs font-bold text-[#4ECBA5]">{ing.name}</p>
                <p className="text-xs text-[#F7F5EF]/85 mt-1 leading-relaxed">{ing.role}</p>
              </div>
            ))}
          </div>
          <div className="pt-2 border-t border-[#4ECBA5]/20">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#4ECBA5]">
              Full INCI List
            </p>
            <p className="text-xs text-[#F7F5EF]/85 leading-relaxed mt-1.5">
              {product.ingredientsDetail.fullInci}
            </p>
          </div>
        </section>

        {/* 04. How to Use & Safety Warnings */}
        <section className="norie-pdp-card">
          <span className="norie-pdp-kicker">04 • Directions &amp; Safety</span>
          <h2 className="font-serif text-2xl text-[#F7F5EF]">How to use &amp; patch-test advice</h2>
          <p className="text-xs text-[#78C2D4] font-semibold">
            Amount: {product.howToUse.amount} • Frequency: {product.howToUse.frequency}
          </p>
          <ol className="space-y-3 text-xs sm:text-sm text-[#F7F5EF]/90">
            {product.howToUse.steps.map((s, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="font-bold text-[#4ECBA5] shrink-0 whitespace-nowrap">
                  0{i + 1}.
                </span>
                <span className="leading-relaxed">{s}</span>
              </li>
            ))}
          </ol>

          <div className="norie-pdp-safety-box">
            <p className="font-semibold text-[#78C2D4] flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-[#4ECBA5] shrink-0" />
              <span>Patch-Test &amp; Safety Guidance</span>
            </p>
            <p className="text-[#F7F5EF]/90 leading-relaxed">{product.safetyAndLegal.patchTest}</p>
            <p className="text-[#F7F5EF]/90 leading-relaxed">{product.safetyAndLegal.warnings}</p>
            <p className="text-[11px] text-[#78C2D4]/90 pt-1 leading-relaxed">
              {product.safetyAndLegal.manufacturerInfo}
            </p>
          </div>
        </section>
      </div>

      {/* Sticky Mobile Add to Bag Bar */}
      <div className="norie-sticky-mobile-bar">
        <div>
          <p className="text-xs font-bold text-[#F7F5EF]">{product.name}</p>
          <p className="text-xs text-[#4ECBA5] font-semibold">
            ₹{product.price} • {product.quantity}
          </p>
        </div>
        <button
          type="button"
          onClick={() => onAddToBag(product)}
          className="px-5 py-2.5 rounded-full bg-[#187A5A] hover:bg-[#1F936D] text-[#F7F5EF] text-xs font-semibold"
        >
          Add to Bag
        </button>
      </div>
    </div>
  );
}