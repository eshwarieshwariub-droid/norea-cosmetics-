// client/src/data/mockData.js

export const BRAND_DATA = {
  name: 'NORYAE',
  tagline: 'BEAUTY. BALANCE. YOU.',
  announcement: 'Thoughtful daily skincare • Dispatched within 24–48 hours',
  hero: {
    eyebrow: 'BEAUTY. BALANCE. YOU.',
    headline: 'Good skincare starts with understanding your skin.',
    subtext:
      "Everyone's skin is different. We make simple, honest skincare that is easy to understand and easy to use every day.",
    primaryCta: 'Discover Noryae',
    secondaryCta: 'Our philosophy',
    // <-- PASTE YOUR HERO BACKGROUND IMAGE PATH FROM client/public/assets/ HERE
    bgImage: '/assets/hero.png',
  },
  philosophy: {
    kicker: 'Our Philosophy',
    heading: 'More than skincare. A little more about you.',
    intro:
      "At Noryae, we believe skincare should be simple, balanced and made with care. Beauty isn't about chasing every trend—it's about giving your skin what it actually needs.",
    pillars: [
      {
        title: 'Beauty',
        desc: 'Feel comfortable and confident in your own natural skin.',
      },
      {
        title: 'Balance',
        desc: 'Give your skin the care it needs, without overcomplicating your routine.',
      },
      {
        title: 'You',
        desc: 'Because every person and every skin type is different.',
      },
    ],
  },
  shortStory:
    'Noryae is a calm, honest skincare brand. We focus on simple daily essentials with clear ingredients and easy-to-follow guidance.',
  fullAbout: [
    "At Noryae, we believe skincare should be simple, balanced and made with care. Because beauty isn't about following every trend. It's about understanding what your skin needs.",
    'Every Noryae product clearly lists its full ingredients, pH balance, and plain-language directions so you can choose with confidence before you buy.',
  ],
  whatWeDoNotClaim: [
    'We do not make medical or disease-treatment promises.',
    'We do not use fear-based marketing or claim lighter skin is better.',
    'We do not publish unverified percentages, fake countdowns, or invented review counts.',
  ],
  pillars: [
    {
      title: 'Beauty',
      desc: 'Feel comfortable and confident in your own natural skin.',
    },
    {
      title: 'Balance',
      desc: 'Give your skin the care it needs, without overcomplicating your routine.',
    },
    {
      title: 'You',
      desc: 'Because every person and every skin type is different.',
    },
  ],
  instagram: {
    handle: '@noryaecosmetics',
    url: 'https://www.instagram.com/',
    posts: [
      { id: 1, image: '/assets/bottle.jpg', caption: 'Noryae Oat Cleanser • pH 5.5 daily cleansing.' },
      { id: 2, image: '/assets/asset1.png', caption: 'Gentle gel texture with oat extract, glycerin & niacinamide.' },
      { id: 3, image: '/assets/info.jpg', caption: 'Ingredient clarity first: what goes into every bottle.' },
      { id: 4, image: '/assets/asset5.png', caption: 'Simple AM/PM routines made easy to follow.' },
    ],
  },
  contact: {
    legalEntity: 'Noryae Cosmetics (Verify registered entity name before launch)',
    email: 'care@noryaecosmetics.com',
    phone: '+91 98765 43210',
    hours: 'Mon – Sat • 10:00 AM – 6:00 PM IST',
    location: 'Bengaluru, Karnataka, India',
  },
};

export const QUICK_ROUTES = [
  {
    id: 'understand-skin',
    kicker: '01 • Skin Basics',
    title: 'Understand your skin',
    desc: 'Learn about dryness, excess oil, skin sensitivity and everyday skin needs.',
    actionLabel: 'Explore skin basics',
    targetPage: 'learn',
    // Natural skin lifestyle photo in client/public/assets/
    image: '/assets/asset2.png',
    fallbackImage: '/assets/bottle.jpg',
  },
  {
    id: 'discover-noryae',
    kicker: '02 • First Essential',
    title: 'Discover Noryae',
    desc: 'Meet our first skincare essential and learn what makes it part of your daily care.',
    actionLabel: 'Meet our cleanser',
    targetPage: 'product-detail',
    // Cleanser bottle photo in client/public/assets/
    image: '/assets/asset1.png',
    fallbackImage: '/assets/frontpack2.jpg',
  },
  {
    id: 'know-ingredients',
    kicker: '03 • Formulation',
    title: 'Know your ingredients',
    desc: 'Learn about the ingredients used in our formulation and why they matter.',
    actionLabel: 'Explore ingredients',
    targetPage: 'ingredients',
    // Ingredient visual in client/public/assets/
    image: '/assets/ingredients.jpg',
    fallbackImage: '/assets/bottle.jpg',
  },
];

export const CONCERNS = [
  {
    id: 'dryness',
    label: 'Dryness & Post-Wash Tightness',
    summary: 'Gentle, non-stripping cleansing with humectants like glycerin to support surface hydration.',
  },
  {
    id: 'oiliness',
    label: 'Excess Oil & Combination Shine',
    summary: 'Balanced pH 5.5 gel cleansing that removes surface sebum without over-drying cheeks.',
  },
  {
    id: 'dullness',
    label: 'Dullness & Uneven-Looking Tone',
    summary: 'Daily cleansing paired with niacinamide to help skin look fresh, balanced, and clear.',
  },
  {
    id: 'sensitivity',
    label: 'Sensitivity-Prone Skin',
    summary: 'Soothing oat extract formulation without harsh scrubbing beads; patch-test recommended.',
  },
];

export const INGREDIENT_LIBRARY = [
  {
    id: 'oat-extract',
    number: '01',
    name: 'Oat Extract',
    inciName: 'Avena Sativa (Oat) Kernel Extract',
    category: 'Soothing Botanical Extract',
    shortHomeDesc: 'Helps soothe the feeling of dry or uncomfortable skin.',
    whatItDoes:
      'Used in rinse-off and leave-on skincare to help calm the feel of dryness, soothe sensitivity-prone skin, and leave a comfortable post-wash finish.',
    bestFor: 'Dryness, sensitivity-prone & combination skin',
    productIds: ['noryae-oat-cleanser'],
    image: '/assets/oats.png',
    
  },
  {
    id: 'glycerin',
    number: '02',
    name: 'Glycerin',
    inciName: 'Glycerin',
    category: 'Moisture-Holding Humectant',
    shortHomeDesc: 'Helps attract and hold moisture, keeping skin feeling comfortable.',
    whatItDoes:
      'A well-established humectant that attracts and binds moisture to the outer layer of the skin, helping prevent that tight, squeaky-dry feeling after rinsing.',
    bestFor: 'All skin types, especially dry or dehydrated skin',
    productIds: ['noryae-oat-cleanser'],
    image: '/assets/glycerin.png',
    fallbackImage: '/assets/frontpack2.jpg',
  },
  {
    id: 'niacinamide',
    number: '03',
    name: 'Niacinamide',
    inciName: 'Niacinamide (Vitamin B3)',
    category: 'Barrier-Supporting Active',
    shortHomeDesc:
      'A form of Vitamin B3 used in skincare to support the skin barrier and improve the appearance of skin.',
    whatItDoes:
      'Supports the skin’s moisture barrier, helps balance the appearance of surface oil, and promotes a more even-looking, refined complexion over consistent use.',
    bestFor: 'Combination skin, excess oil & uneven-looking tone',
    productIds: ['noryae-oat-cleanser'],
    image: '/assets/niacinamide.png',
    fallbackImage: '/assets/bottle.jpg',
  },
  {
    id: 'panthenol',
    number: '04',
    name: 'Panthenol (Pro-Vitamin B5)',
    inciName: 'Panthenol',
    category: 'Skin Conditioning Humectant',
    shortHomeDesc: 'Helps soften and condition skin during daily cleansing.',
    whatItDoes:
      'Helps soften and condition the skin surface while supporting moisture retention during daily cleansing.',
    bestFor: 'All skin types',
    productIds: ['noryae-oat-cleanser'],
    image: '/assets/bottle.jpg',
    fallbackImage: '/assets/bottle.jpg',
  },
];
export const CLEANSING_GUIDE = {
  kicker: 'AM & PM Cleansing Guide',
  heading: 'AM & PM Cleansing Guide',
  intro:
    "Good skincare doesn't have to be complicated. Here is the right way to wash your face gently, morning and night.",
  steps: [
    {
      number: '01',
      title: 'Wet',
      desc: 'Wet your face with lukewarm water.',
      image: '/assets/wet.jpeg',
      fallbackImage: '/assets/bottle.jpg',
    },
    {
      number: '02',
      title: 'Cleanse',
      desc: 'Apply 1–2 pumps and gently massage for 30–45 seconds without harsh scrubbing.',
      image: '/assets/cleanse.jpeg',
      fallbackImage: '/assets/frontpack2.jpg',
    },
    {
      number: '03',
      title: 'Rinse',
      desc: 'Rinse well and gently pat your face dry with a clean towel.',
      image: '/assets/rinse.jpeg',
      fallbackImage: '/assets/bottle.jpg',
    },
  ],
  disclaimer:
    'Use as directed on the product label. Follow with moisturiser and sunscreen during the day.',
};
export const LEARN_ARTICLES = [
  {
    id: 'understanding-your-skin',
    number: '01',
    category: 'Skin basics',
    readTime: '3 min read',
    reviewer: 'Reviewed for cosmetic accuracy • Updated Dec 2026',
    title: 'Understanding your skin',
    summary:
      'Why does your skin feel dry, oily or tight? Learn what these feelings may mean.',
    image: '/assets/asset1.png',
    fallbackImage: '/assets/bottle.jpg',
    points: [
      'Tightness after washing often means your cleanser is stripping away too much natural surface moisture.',
      'Midday shine concentrated on the forehead and nose is common with combination skin.',
      'Paying attention to how your skin feels 15 minutes after rinsing helps you choose gentler daily products.',
    ],
    relatedProductId: 'noryae-oat-cleanser',
  },
  {
    id: 'right-way-to-cleanse',
    number: '02',
    category: 'Routine guide',
    readTime: '2 min read',
    reviewer: 'Reviewed for cosmetic accuracy • Updated Dec 2026',
    title: 'The right way to cleanse',
    summary:
      'Learn how much cleanser to use and how to wash your face gently.',
    image: '/assets/bottle.jpg',
    fallbackImage: '/assets/frontpack2.jpg',
    points: [
      'Use 1 to 2 pumps onto wet palms—using extra product does not clean your skin faster.',
      'Massage gently with your fingertips for 30 to 45 seconds instead of scrubbing harshly.',
      'Rinse with lukewarm water rather than hot water, then pat dry with a clean towel.',
    ],
    relatedProductId: 'noryae-oat-cleanser',
  },
  {
    id: 'getting-to-know-ingredients',
    number: '03',
    category: 'Ingredient guide',
    readTime: '3 min read',
    reviewer: 'Reviewed for cosmetic accuracy • Updated Dec 2026',
    title: 'Getting to know skincare ingredients',
    summary:
      'A simple introduction to ingredients commonly found in skincare.',
    image: '/assets/info.jpg',
    fallbackImage: '/assets/bottle.jpg',
    points: [
      'Humectants like Glycerin attract and hold water so skin stays soft after rinsing.',
      'Soothing extracts like Oat Kernel Extract help calm dry or easily irritated skin.',
      'Barrier-supporting ingredients like Niacinamide (Vitamin B3) help keep skin balanced over time.',
    ],
    relatedProductId: 'noryae-oat-cleanser',
  },
];
export const PRODUCTS = [
  {
    id: 'noryae-oat-cleanser',
    name: 'Noryae Oat Cleanser',
    badgeLabel: "Noryae's first skincare essential",
    productType: 'cleanser',
    category: 'Daily Gel Cleanser',
    texture: 'Gentle Gel • Rinse-Off',
    quantity: '120 ml',
    price: 399,
    mrp: 399,
    inStock: true,
    ph: 'pH 5.5',
    fitLabel: 'Combination & All Skin Types',
    skinTypes: ['combination', 'normal', 'dry', 'oily', 'sensitive'],
    concerns: ['dryness', 'oiliness', 'dullness', 'sensitivity'],
    keyIngredientTags: ['Oat Extract', 'Glycerin', 'Niacinamide'],
    amazonUrl: 'https://www.amazon.in',
    shortSummary:
      'A daily cleanser made with oat extract, glycerin and niacinamide. Designed to cleanse your skin while helping maintain a comfortable post-wash feel.',

    gallery: [
      {
        id: 'bottle',
        label: 'product',
        src: '/assets/bottle.jpg',
        fit: 'object-cover',
      },
      {
        id: 'frontpack',
        label: 'Front Pack',
        src: '/assets/front2.jpg',
        fit: 'object-contain p-3',
      },
      {
        id: 'backpack',
        label: 'Back & INCI',
        src: '/assets/info.jpg',
        fit: 'object-contain p-3',
      },
      {
        id: 'sidepack1',
        label: 'Side 1',
        src: '/assets/side1.jpg',
        fit: 'object-contain p-3',
      },
      {
        id: 'sidepack2',
        label: 'Side 2',
        src: '/assets/frontpack.jpg',
        fit: 'object-contain p-3',
      },
    ],

    whatItDoes: [
      'Gently lifts daily dirt, excess surface oil, and light sunscreen without a tight post-wash feel.',
      'Formulated at pH 5.5 to respect the skin’s natural surface balance.',
      'Combines oat extract, glycerin, and niacinamide to leave skin feeling clean, soft, and comfortable.',
      'Designed for consistent AM and PM use across combination and all skin types.',
    ],

    suitability: {
      maySuit:
        'Combination, normal, dry, oily, and sensitivity-prone skin looking for a calm, non-stripping daily cleanser.',
      mayNotSuit:
        'Anyone with a known sensitivity to any listed INCI ingredient, or those seeking a heavy-duty waterproof makeup remover (use an oil/balm first).',
    },

    ingredientsDetail: {
      highlighted: [
        {
          name: 'Oat Extract',
          role: 'Helps soothe and calm skin comfort',
        },
        {
          name: 'Glycerin',
          role: 'Helps attract and retain surface hydration',
        },
        {
          name: 'Niacinamide',
          role: 'Supports skin barrier and even-looking tone',
        },
        {
          name: 'Panthenol & Allantoin',
          role: 'Skin-conditioning and soothing support',
        },
      ],
      fullInci:
        'Aqua, Avena Sativa (Oat) Kernel Extract, Cocamidopropyl Betaine, Sodium Lauroyl Methyl Isethionate, Sodium Methyl Cocoyl Taurate, Glycerin, Decyl Glucoside, Niacinamide, Betaine, Panthenol, Sodium PCA, PEG-120 Methyl Glucose Dioleate, Hydroxyethylcellulose, Polyquaternium-7, Allantoin, Cholesterol, Phytosphingosine, Sodium Lauroyl Lactylate, Hydroxyacetophenone, Caprylyl Glycol, Phenoxyethanol, Disodium EDTA, Citric Acid, Sodium Hydroxide. (Verify exact final pack INCI before publishing.)',
    },

    howToUse: {
      amount: '1 to 2 pumps',
      frequency: 'Twice daily (AM & PM)',
      steps: [
        'Wet face and neck with lukewarm water.',
        'Dispense 1–2 pumps into wet palms and massage gently in circular motions for 30–45 seconds.',
        'Rinse thoroughly with water and pat dry with a clean towel. Follow with moisturiser (and sunscreen in the AM).',
      ],
    },

    safetyAndLegal: {
      patchTest:
        'Patch test recommended before first use: apply a small amount to the inner forearm, rinse after 1 minute, and observe for 24 hours.',
      warnings:
        'For external cosmetic use only. Avoid direct contact with eyes; rinse immediately with water if contact occurs. Discontinue use if irritation develops and consult a qualified professional.',
      storage: 'Store in a cool, dry place away from direct sunlight.',
      manufacturerInfo:
        'Verify licensed manufacturer name, address, batch/expiry details, and CDSCO Cosmetics Rules 2020 pack disclosures before live launch.',
    },
  },

  {
    id: 'noryae-sunscreen',
    name: 'Noryae Daily Mineral Sunscreen',
    category: 'Sun Protection',
    ph: 'Broad Spectrum',
    quantity: 'Coming Soon',
    fitLabel: 'All Skin Types',
    shortSummary:
      'Lightweight everyday UV protection designed to sit comfortably without heaviness or white cast.',
    badgeLabel: 'Coming Soon',
    isComingSoon: true,
    skinTypes: ['combination', 'dry', 'oily', 'normal', 'sensitive'],
    concerns: ['dryness', 'sensitivity'],
    keyIngredientTags: ['Oat Extract', 'Niacinamide'],
    gallery: [
      {
        id: 'preview',
        label: 'Preview',
        src: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=800&q=80',
        fit: 'object-cover',
      },
    ],
  },

  {
    id: 'noryae-moisturizer',
    name: 'Noryae Barrier Balance Moisturizer',
    category: 'Daily Hydration',
    ph: 'pH Balanced',
    quantity: 'Coming Soon',
    fitLabel: 'All Skin Types',
    shortSummary:
      'A calm, everyday hydrator formulated to lock in moisture and support skin comfort after cleansing.',
    badgeLabel: 'Coming Soon',
    isComingSoon: true,
    skinTypes: ['combination', 'dry', 'normal', 'sensitive'],
    concerns: ['dryness', 'sensitivity'],
    keyIngredientTags: ['Oat Extract', 'Glycerin'],
    gallery: [
      {
        id: 'preview',
        label: 'Preview',
        src: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80',
        fit: 'object-cover',
      },
    ],
  },

  {
    id: 'noryae-lip-balm',
    name: 'Noryae Nourishing Lip Balm',
    category: 'Lip Care',
    ph: 'Daily Care',
    quantity: 'Coming Soon',
    fitLabel: 'Dry & Chapped Lips',
    shortSummary:
      'Soft, non-sticky everyday lip conditioning for lasting comfort throughout the day.',
    badgeLabel: 'Coming Soon',
    isComingSoon: true,
    skinTypes: ['dry', 'normal', 'sensitive'],
    concerns: ['dryness'],
    keyIngredientTags: ['Glycerin', 'Oat Extract'],
    gallery: [
      {
        id: 'preview',
        label: 'Preview',
        src: 'https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=800&q=80',
        fit: 'object-cover',
      },
    ],
  },

  {
    id: 'noryae-serum',
    name: 'Noryae Calming Hydration Serum',
    category: 'Targeted Care',
    ph: 'pH Balanced',
    quantity: 'Coming Soon',
    fitLabel: 'All Skin Types',
    shortSummary:
      'Fast-absorbing daily hydration serum crafted to soothe dehydration without clogging pores.',
    badgeLabel: 'Coming Soon',
    isComingSoon: true,
    skinTypes: ['combination', 'dry', 'oily', 'normal', 'sensitive'],
    concerns: ['dryness', 'sensitivity'],
    keyIngredientTags: ['Niacinamide', 'Glycerin'],
    gallery: [
      {
        id: 'preview',
        label: 'Preview',
        src: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=800&q=80',
        fit: 'object-cover',
      },
    ],
  },

  {
    id: 'noryae-micellar-water',
    name: 'Noryae Gentle Cleansing Water',
    category: 'First Cleanse',
    ph: 'pH Balanced',
    quantity: 'Coming Soon',
    fitLabel: 'Sensitive & All Skin Types',
    shortSummary:
      'Effortless first-step makeup and sunscreen removal that leaves skin fresh and comfortable.',
    badgeLabel: 'Coming Soon',
    isComingSoon: true,
    skinTypes: ['combination', 'dry', 'oily', 'normal', 'sensitive'],
    concerns: ['sensitivity'],
    keyIngredientTags: ['Oat Extract', 'Glycerin'],
    gallery: [
      {
        id: 'preview',
        label: 'Preview',
        src: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=800&q=80',
        fit: 'object-cover',
      },
    ],
  },
];
  



export const PRODUCT_DATA = PRODUCTS[0];
export const TRUST_PILLARS = {
  kicker: 'Our Commitment',
  heading: 'Care you can feel confident about.',
  items: [
    {
      id: 'transparency',
      topic: 'Transparency',
      desc: 'Full ingredient information available.',
    },
    {
      id: 'guidance',
      topic: 'Product guidance',
      desc: 'Clear instructions for use.',
    },
    {
      id: 'support',
      topic: 'Customer support',
      desc: "We're here to help with product questions.",
    },
    {
      id: 'delivery',
      topic: 'Delivery',
      desc: 'Orders dispatched within 24–48 hours.',
    },
  ],
};
export const FINAL_CTA = {
  eyebrow: 'YOUR SKIN. YOUR EVERYDAY CARE.',
  heading: 'Make everyday skincare a little simpler.',
  subtext:
    'Discover Noryae and take the first step towards simple, thoughtful skincare.',
  primaryCta: 'Discover Noryae',
  channelNote: 'Available through our official shopping channel.',
  amazonLabel: 'Also available on Amazon India',
};