export const PRODUCT_DATA = {
  brand: 'noryāe',
  tagline: 'BEAUTY. BALANCE. YOU.',
  name: 'Barrier Balance Cleanser',
  subtitle: 'Hydrating Gel Cleanser',
  ph: 'pH 5.5',
  skinSuitability: 'FOR ALL SKIN TYPES',
  volume: '120 ml / 4.05 fl. oz.',
  price: '₹399',
  pricePerMl: '₹3.325 / ml',
  amazonUrl: 'https://amzn.in/d/04nyNv5X',
  amazonQuestionsUrl: 'https://amzn.in/d/0adI5IQ7',
  instagramUrl:
    'https://www.instagram.com/noryaecosmetics?utm_source=ig_web_button_share_sheet&dmpr=ZDNlZDc0MzIxNw==',
  heroDescription:
    'A cushiony, pH 5.5 hydrating gel cleanser engineered to melt away daily grime and excess oil without that tight, stripped feeling. Powered by Oat Extract, Niacinamide, and 5 Essential Ceramides.',
 images: {
    bottle: '/assets/bottle.jpg',
    info: '/assets/info.jpg',
    frontpack: '/assets/frontpack.jpg',
    frontpack2: '/assets/front2.jpg',
    backpack: '/assets/backpack.jpg',
    sidepack: '/assets/side1.jpg',
    allInOne: '/assets/all in one .jpg',
    asset1: '/assets/asset1.png', // Editorial bottle + oats + niacinamide flatlay
    asset2: '/assets/asset2.png', // 3D cellular skin barrier infusion
    asset3: '/assets/asset3.png', // Diverse glowing complexions portrait
    howToUse: '/assets/how-to-use.jpg',
    thoughtfulBlend: '/assets/thoughtful-blend.jpg',
    keyIngredients: '/assets/key-ingredients.jpg',
  },
  bentoIngredients: [
    {
      id: 'ceramides',
      tag: 'HERO COMPLEX',
      title: '5 Essential Ceramides',
      subTitle: 'Ceramide NP • AP • EOP • NS • AS',
      shortEffect: 'Rebuilds & locks in your skin’s natural lipid shield.',
      deepScience:
        'Mimics your skin’s own intercellular mortar (paired with Cholesterol & Phytosphingosine) to prevent moisture loss and keep your barrier bouncy and resilient.',
      size: 'large',
    },
    {
      id: 'niacinamide',
      tag: 'VITAMIN B3',
      title: 'Niacinamide',
      subTitle: 'Tone & Texture Perfector',
      shortEffect: 'Helps support your natural barrier & promotes a smoother, balanced look.',
      deepScience:
        'Supports natural ceramide synthesis while calming uneven-looking skin tone and balancing excess sebum—giving a smooth, glass-skin finish right after rinsing.',
      size: 'medium',
    },
    {
      id: 'oat',
      tag: 'BOTANICAL CALM',
      title: 'Oat Kernel Extract',
      subTitle: 'Avena Sativa Soothing Active',
      shortEffect: 'Known for its soothing properties, helping comfort & hydrate skin.',
      deepScience:
        'Rich in beta-glucans and avenanthramides that wrap stressed, reactive skin in a soothing moisture veil while gently lifting daily impurities.',
      size: 'medium',
    },
    {
      id: 'panthenol',
      tag: 'PRO-VITAMIN B5',
      title: 'Panthenol + Glycerin',
      subTitle: 'Deep Conditioning & Moisture Magnet',
      shortEffect: 'Attracts moisture, soothes dry patches & conditions skin.',
      deepScience:
        'Glycerin pulls hydration into the outer layer while Pro-Vitamin B5 softens rough texture so skin feels plush rather than squeaky.',
      size: 'small',
    },
    {
      id: 'humectants',
      tag: 'MOISTURE MAGNETS',
      title: 'Betaine + Sodium PCA',
      subTitle: 'Osmolyte Hydration Duo',
      shortEffect: 'Maintains hydration & eliminates post-cleansing dryness.',
      deepScience:
        'Natural moisturizing factors (NMFs) plus Allantoin bind water to the skin surface during cleansing so your face feels comfortable even before moisturizer.',
      size: 'small',
    },
  ],
  cleanBadges: [
    'pH 5.5 Balanced',
    'Sulfate-Free',
    'Paraben-Free',
    'Cruelty-Free',
    'Vegan Friendly',
    'Made in India',
  ],
  usageSteps: [
    {
      step: '01',
      title: 'Pump 1–2 Times',
      detail: 'Take 1–2 pumps onto wet palms and apply onto damp face and neck.',
    },
    {
      step: '02',
      title: '30–60s Circular Massage',
      detail: 'Gently massage in slow circular motions for 30–60 seconds so actives connect with skin.',
    },
    {
      step: '03',
      title: 'Rinse & Pat Dry',
      detail: 'Rinse thoroughly with water and pat dry with a soft towel. Use morning & evening.',
    },
  ],
  timelineResults: [
    {
      phase: 'Wash 01 • Instant',
      headline: 'Zero Tightness, Plush Hydration',
      detail: 'Cleanses away daily impurities without stripping moisture—skin feels calm, soft, and balanced.',
    },
    {
      phase: 'Weeks 1–2 • Reset',
      headline: 'Calmer, Less Reactive Skin',
      detail: 'Oat Extract, Panthenol, and Allantoin visibly soothe redness and dry patches while oil-water levels stabilize.',
    },
    {
      phase: 'Week 4+ • Barrier Glow',
      headline: 'Stronger Barrier & Even Texture',
      detail: 'Consistent daily use with 5 Ceramides + Niacinamide visibly refines uneven tone and builds long-term resilience.',
    },
  ],
  complexionProfiles: [
    {
      id: 'all',
      label: 'All Skin Types & Complexions',
      swatch: 'linear-gradient(135deg, #F5D5C0, #C98B63, #5C3624)',
      headline: 'Normal, Dry, Oily, Combination & Sensitive Skin',
      body: 'Harsh sulfate cleansers trigger invisible micro-inflammation—showing up as redness on fair skin and uneven dark marks on melanin-rich skin. Our pH 5.5 gel respects every complexion and skin type equally.',
    },
    {
      id: 'melanin',
      label: 'Melanin-Rich & Deep',
      swatch: 'linear-gradient(135deg, #8D5538, #5C3624, #3B2116)',
      headline: 'Protects Against Post-Inflammatory Uneven Tone',
      body: 'Melanin-rich complexions are naturally more prone to dark marks when irritated by harsh surfactants. Niacinamide + Oat Extract keep inflammation low so your natural radiance stays even.',
    },
    {
      id: 'olive',
      label: 'Oily & Combination',
      swatch: 'linear-gradient(135deg, #DFAC88, #B9835C, #94613E)',
      headline: 'Balances T-Zone Shine Without Dry Cheeks',
      body: 'Ideal for combination and oily skin that feels tight after harsh foaming washes. Betaine + Sodium PCA hydrate dry areas while Niacinamide keeps midday congestion balanced.',
    },
    {
      id: 'fair',
      label: 'Dry, Tight & Sensitive',
      swatch: 'linear-gradient(135deg, #FBE6D8, #F2C9B2, #E3AD91)',
      headline: 'Made for Barrier-Compromised & Easily Irritated Skin',
      body: 'If your skin feels dry, dehydrated, or tight right after cleansing, 5 Essential Ceramides, Glycerin, and Panthenol cushion sensitive skin from the very first wash.',
    },
  ],
  fullIngredients:
    'Aqua, Avena Sativa (Oat) Kernel Extract, Cocamidopropyl Betaine, Sodium Lauroyl Methyl Isethionate, Sodium Methyl Cocoyl Taurate, Glycerin, Decyl Glucoside, Niacinamide, Betaine, Panthenol, Sodium PCA, PEG-120 Methyl Glucose Dioleate, Hydroxyethylcellulose, Polyquaternium-7, Allantoin, Cholesterol, Phytosphingosine, Sodium Lauroyl Lactylate, Hydroxyacetophenone, Caprylyl Glycol, Phenoxyethanol, Disodium EDTA, Citric Acid, Sodium Hydroxide.',
};