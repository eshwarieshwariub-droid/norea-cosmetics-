// client/src/pages/HomeView.jsx
import {
  ArrowRight,
  Sparkles,
  ShieldCheck,
  FileText,
  Headphones,
  Truck,
  Instagram,
  ExternalLink,
} from 'lucide-react';
import {
  BRAND_DATA,
  QUICK_ROUTES,
  PRODUCTS,
  INGREDIENT_LIBRARY,
  CLEANSING_GUIDE,
  TRUST_PILLARS,
  FINAL_CTA,
} from '../data/mockData';
import './HomeView.css';

export default function HomeView({ onNavigate, onSelectProduct, onAddToBag }) {
  const featuredCleanser = PRODUCTS[0];

  const scrollToSection = (elementId) => {
    const el = document.getElementById(elementId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="norie-home">
     {/* 01. FULL-BACKGROUND IMAGE HERO BANNER */}
      <section
        className="norie-hero-banner"
        style={{ backgroundImage: `url(${BRAND_DATA.hero.bgImage})` }}
      >
        <div className="norie-hero-overlay" />

        <div className="norie-hero-content">
          <span className="norie-hero-eyebrow">{BRAND_DATA.hero.eyebrow}</span>
          <h1 className="norie-hero-h1">{BRAND_DATA.hero.headline}</h1>
          <p className="norie-hero-sub">{BRAND_DATA.hero.subtext}</p>

          <div className="norie-hero-actions">
            {/* 1. Discover Noryae */}
            <button
              type="button"
              onClick={() => scrollToSection('noryae-explore')}
              className="norie-hero-primary-btn"
            >
              <span>Discover Noryae</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            {/* 2. Shining Button -> Opens Noryae Oat Cleanser UI */}
            <button
              type="button"
              onClick={() => onSelectProduct(featuredCleanser)}
              className="norie-hero-shine-btn"
            >
              <Sparkles className="w-4 h-4" />
              <span>Meet our First New Cleanser</span>
            </button>

            {/* 3. Our philosophy */}
            <button
              type="button"
              onClick={() => scrollToSection('noryae-philosophy')}
              className="norie-hero-secondary-link"
            >
              Our philosophy
            </button>
          </div>
        </div>
      </section>


      {/* 02. BRAND PHILOSOPHY: BEAUTY. BALANCE. YOU. */}
      <section id="noryae-philosophy" className="norie-philosophy-section">
        <div className="norie-philosophy-header">
          <span className="norie-philosophy-kicker">{BRAND_DATA.philosophy.kicker}</span>
          <h2 className="norie-philosophy-title">{BRAND_DATA.philosophy.heading}</h2>
          <p className="norie-philosophy-intro">{BRAND_DATA.philosophy.intro}</p>
        </div>

        <div className="norie-philosophy-grid">
          {BRAND_DATA.philosophy.pillars.map((pillar) => (
            <div key={pillar.title} className="norie-pillar-block">
              <span className="norie-pillar-num">{pillar.number}</span>
              <h3>{pillar.title}</h3>
              <p>{pillar.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 03. EXPLORE SKINCARE YOUR WAY */}
      {/* 03. EXPLORE SKINCARE YOUR WAY */}
      <section id="noryae-explore" className="norie-explore-section">
        <div className="mb-6 max-w-2xl">
          <span className="norie-kicker">Explore Noryae</span>
          <h2 className="norie-h2">Explore skincare your way.</h2>
          <p className="text-sm text-[#35423C] mt-2 leading-relaxed">
            Start with what you want to know. We&apos;re here to make skincare easier to understand.
          </p>
        </div>

        <div className="norie-routes-grid">
          {QUICK_ROUTES.map((route) => (
            <div
              key={route.id}
              onClick={() =>
                route.targetPage === 'product-detail'
                  ? onSelectProduct(featuredCleanser)
                  : onNavigate(route.targetPage)
              }
              className="norie-route-card"
            >
              <div className="space-y-3.5">
                <div className="norie-route-media">
                  <img
                    src={route.image}
                    alt={route.title}
                    onError={(e) => {
                      if (route.fallbackImage && e.currentTarget.src !== route.fallbackImage) {
                        e.currentTarget.src = route.fallbackImage;
                      }
                    }}
                    className="norie-route-thumb"
                  />
                  <span className="norie-route-badge">{route.kicker}</span>
                </div>

                <div className="norie-route-body">
                  <h3 className="norie-route-title">{route.title}</h3>
                  <p className="norie-route-desc">{route.desc}</p>
                </div>
              </div>

              <div className="norie-route-cta">
                <span>{route.actionLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 04. FEATURED FORMULATION — BALANCED TWO-COLUMN SHOWCASE */}
      <section>
        <div className="max-w-2xl">
          <span className="norie-kicker">First Essential</span>
          <h2 className="norie-h2">Our first step towards balanced skincare.</h2>
          <p className="text-sm text-[#35423C] mt-2 leading-relaxed">
            Meet the Noryae Oat Cleanser, created for a simple and comfortable daily cleansing
            experience.
          </p>
        </div>

        <div className="norie-featured-showcase">
          <div className="norie-featured-visual">
            <img src={featuredCleanser.gallery[0].src} alt={featuredCleanser.name} />

            <span className="norie-featured-pill-top">{featuredCleanser.badgeLabel}</span>

            <div className="norie-featured-ing-bar">
              {featuredCleanser.keyIngredientTags.map((tag) => (
                <span key={tag} className="norie-featured-ing-chip">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="norie-featured-details">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#4ECBA5]">
                {featuredCleanser.category} • {featuredCleanser.ph}
              </span>
              <h3 className="norie-featured-title mt-1.5">{featuredCleanser.name}</h3>
            </div>

            <p className="norie-featured-summary">{featuredCleanser.shortSummary}</p>

            <div className="norie-featured-specs">
              <div>
                <span className="norie-spec-label">Size</span>
                <span className="norie-spec-value">{featuredCleanser.quantity}</span>
              </div>
              <div>
                <span className="norie-spec-label">Suitability</span>
                <span className="norie-spec-value">{featuredCleanser.fitLabel}</span>
              </div>
              <div>
                <span className="norie-spec-label">Price</span>
                <span className="norie-spec-value">₹{featuredCleanser.price}</span>
              </div>
            </div>

            <div className="norie-featured-actions">
              <button
                type="button"
                onClick={() => onSelectProduct(featuredCleanser)}
                className="norie-hero-primary-btn"
              >
                <span>Discover the cleanser</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onAddToBag(featuredCleanser)}
                className="norie-hero-secondary-link"
              >
                Add to Bag • ₹{featuredCleanser.price}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 05. ROUTINE FINDER BANNER */}
      <section className="norie-quiz-banner">
        <div className="max-w-xl space-y-2.5">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#4ECBA5]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Your skincare starts here</span>
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl text-[#F7F5EF] leading-tight">
            Not sure what your skin needs?
          </h2>
          <p className="text-sm text-[#78C2D4] leading-relaxed">
            Answer a few simple questions about your skin. We&apos;ll help you understand your skin
            type and suggest a simple starting routine.
          </p>
        </div>

        <div className="flex flex-col items-start sm:items-end gap-2">
          <button
            type="button"
            onClick={() => onNavigate('quiz')}
            className="norie-hero-primary-btn"
          >
            <span>Find your routine</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <span className="text-xs font-medium text-[#4ECBA5] pl-2 sm:pl-0">
            Takes about one minute.
          </span>
        </div>
      </section>

      {/* 06. INGREDIENT TRANSPARENCY */}
      <section id="noryae-ingredients" className="norie-ingredients-section">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <span className="norie-kicker">Ingredient Transparency</span>
            <h2 className="norie-h2">Know what goes into your skincare.</h2>
            <p className="text-sm text-[#35423C] mt-2 leading-relaxed">
              We believe you should know what you put on your skin. Here&apos;s a closer look at
              the ingredients in our cleanser.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('ingredients')}
            className="text-xs font-semibold text-[#187A5A] underline underline-offset-4"
          >
            View full ingredient library
          </button>
        </div>

        <div className="norie-ingredients-grid">
          {INGREDIENT_LIBRARY.slice(0, 3).map((ing) => (
            <article key={ing.id} className="norie-ing-visual-card">
              <div className="space-y-3.5">
                <div className="norie-ing-photo-wrap">
                  <img
                    src={ing.image}
                    alt={ing.name}
                    onError={(e) => {
                      if (ing.fallbackImage && e.currentTarget.src !== ing.fallbackImage) {
                        e.currentTarget.src = ing.fallbackImage;
                      }
                    }}
                  />
                  <span className="norie-ing-num-badge">{ing.number}</span>
                </div>

                <div className="norie-ing-card-body">
                  <h3 className="norie-ing-card-title">{ing.name}</h3>
                  <p className="norie-ing-card-desc">{ing.shortHomeDesc}</p>
                </div>
              </div>

              <div className="norie-ing-card-footer">
                <button
                  type="button"
                  onClick={() => onNavigate('ingredients')}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4ECBA5] hover:text-[#F7F5EF] transition-colors"
                >
                  <span>Learn more</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>

        <p className="text-[11px] text-[#525C57]">
          General descriptions of cosmetic ingredient roles. Verify final pack claims with Noryae
          formulation records before publishing.
        </p>
      </section>

      {/* 07. AM & PM CLEANSING GUIDE */}
      <section className="norie-cleansing-section">
        <div className="max-w-2xl">
          <span className="norie-philosophy-kicker">{CLEANSING_GUIDE.kicker}</span>
          <h2 className="norie-philosophy-title">{CLEANSING_GUIDE.heading}</h2>
          <p className="norie-philosophy-intro">{CLEANSING_GUIDE.intro}</p>
        </div>

        <div className="norie-cleansing-grid">
          {CLEANSING_GUIDE.steps.map((step) => (
            <div key={step.number} className="norie-step-card">
              <div className="norie-step-photo">
                <img
                  src={step.image}
                  alt={`${step.number}. ${step.title}`}
                  onError={(e) => {
                    if (step.fallbackImage && e.currentTarget.src !== step.fallbackImage) {
                      e.currentTarget.src = step.fallbackImage;
                    }
                  }}
                />
                <span className="norie-step-badge">{step.number}</span>
              </div>

              <div className="norie-step-body">
                <h3 className="norie-step-title">
                  {step.number}. {step.title}
                </h3>
                <p className="norie-step-desc">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="norie-cleansing-note">{CLEANSING_GUIDE.disclaimer}</p>
      </section>

      {/* 08. TRUST & BRAND COMMITMENT */}
      <section className="norie-trust-section">
        <div className="norie-trust-header">
          <div>
            <span className="norie-philosophy-kicker">{TRUST_PILLARS.kicker}</span>
            <h2 className="norie-philosophy-title">{TRUST_PILLARS.heading}</h2>
          </div>

          <a
            href={BRAND_DATA.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="norie-hero-primary-btn"
          >
            <Instagram className="w-4 h-4" />
            <span>Follow {BRAND_DATA.instagram.handle}</span>
          </a>
        </div>

        <div className="norie-trust-grid">
          {TRUST_PILLARS.items.map((item) => {
            const IconComponent =
              item.id === 'transparency'
                ? ShieldCheck
                : item.id === 'guidance'
                  ? FileText
                  : item.id === 'support'
                    ? Headphones
                    : Truck;

            return (
              <div key={item.id} className="norie-trust-card">
                <span className="norie-trust-icon">
                  <IconComponent className="w-4 h-4" />
                </span>
                <h3 className="norie-trust-topic">{item.topic}</h3>
                <p className="norie-trust-desc">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 09. FINAL CALL TO ACTION */}
      <section className="norie-final-cta">
        <span className="norie-final-eyebrow">{FINAL_CTA.eyebrow}</span>
        <h2 className="norie-final-title">{FINAL_CTA.heading}</h2>
        <p className="norie-final-sub">{FINAL_CTA.subtext}</p>

        <div className="norie-final-actions">
          <button
            type="button"
            onClick={() => onSelectProduct(featuredCleanser)}
            className="norie-hero-primary-btn"
          >
            <span>{FINAL_CTA.primaryCta}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="norie-final-channel">
          <span className="text-[#78C2D4]">{FINAL_CTA.channelNote}</span>
          <a
            href={featuredCleanser.amazonUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="norie-final-amazon-link"
          >
            <span>{FINAL_CTA.amazonLabel}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </section>
    </div>
  );
}