import Product from '../models/Product.js';
import { getDBStatus } from '../config/db.js';

// In-Memory Fallback Dataset with authentic editorial cosmetics
export const mockProducts = [
  {
    _id: 'prod_001',
    sku: 'NOREA-ELX-01',
    name: 'Rose Gold Radiance Elixir',
    subtitle: 'Cellular Illuminating Facial Nectar',
    category: 'Serums & Oils',
    price: 3450,
    originalPrice: 4200,
    rating: 4.9,
    reviewCount: 342,
    concerns: [
      'Dullness & Lack of Radiance',
      'Fine Lines & Wrinkles',
      'Uneven Skin Tone',
      'Dehydration & Dryness',
    ],
    keyIngredients: ['24K Botanical Gold', 'Damask Rose Absolute', 'Bakuchiol', 'Kakadu Plum C'],
    description:
      'A featherweight golden suspension infused with active 24-karat bio-gold and cold-pressed Damask rose essential oil. Stimulates cellular respiration for an ethereal, glass-skin luminescence.',
    volume: '30 ml / 1.0 fl oz',
    texture: 'Silken nectar with micro-shimmer',
    image:
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80',
    badge: 'Bestseller',
    inStock: true,
    routineStep: 'Treat',
  },
  {
    _id: 'prod_002',
    sku: 'NOREA-CRM-02',
    name: 'Alabaster Silk Hydration Crème',
    subtitle: 'Ceramide Rich Lipid Reconstruction Cream',
    category: 'Moisturizers',
    price: 3850,
    originalPrice: 4500,
    rating: 4.95,
    reviewCount: 289,
    concerns: [
      'Compromised Barrier',
      'Dehydration & Dryness',
      'Sensitivity & Redness',
      'Loss of Firmness',
    ],
    keyIngredients: ['Quad-Ceramide Complex', 'Squalane', 'Snow Mushroom Extract', 'Centella Asiatica'],
    description:
      'A decadent cashmere cloud crème designed to seal and rebuild depleted moisture barriers. Formulated with 4 biomimetic ceramides and plant squalane to cushion skin against moisture loss for 72 hours.',
    volume: '50 ml / 1.7 fl oz',
    texture: 'Whipped cashmere velvet',
    image:
      'https://images.unsplash.com/photo-1608248597359-00632513f5c7?auto=format&fit=crop&w=800&q=80',
    badge: 'Editor’s Pick',
    inStock: true,
    routineStep: 'Hydrate',
  },
  {
    _id: 'prod_003',
    sku: 'NOREA-PEP-03',
    name: 'Botanical Peptide Firming Serum',
    subtitle: 'Multi-Chain Sculpting & Lifting Concentrate',
    category: 'Serums & Oils',
    price: 4200,
    originalPrice: 4950,
    rating: 4.88,
    reviewCount: 215,
    concerns: [
      'Fine Lines & Wrinkles',
      'Loss of Firmness',
      'Sun Damage & Environmental Stress',
    ],
    keyIngredients: ['Copper Tripeptide-1', 'Acetyl Hexapeptide-8', 'Edelweiss Stem Cells', 'Marine Collagen'],
    description:
      'Engineered with bio-fermented peptide chains that emulate the natural collagen architecture. Lifts, defines contours, and diminishes expression lines within 14 days of sustained application.',
    volume: '30 ml / 1.0 fl oz',
    texture: 'Fast-absorbing aqueous gel',
    image:
      'https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=800&q=80',
    badge: 'Award Winner',
    inStock: true,
    routineStep: 'Treat',
  },
  {
    _id: 'prod_004',
    sku: 'NOREA-POR-04',
    name: 'Niacinamide 10% Pore Clarifier',
    subtitle: 'Sebum Balancing & Refinement Elixir',
    category: 'Serums & Oils',
    price: 2450,
    originalPrice: 2900,
    rating: 4.82,
    reviewCount: 412,
    concerns: [
      'Enlarged Pores',
      'Blemish-Prone & Texture',
      'Hyperpigmentation & Dark Spots',
      'Uneven Skin Tone',
    ],
    keyIngredients: ['10% Niacinamide', 'Zinc PCA 1%', 'Green Tea Leaf Water', 'Salicylic Acid from Willow Bark'],
    description:
      'A purifying refining elixir that visibly minimizes pore diameters, harmonizes natural sebum production, and smooths granular skin texture without stripping essential hydration.',
    volume: '30 ml / 1.0 fl oz',
    texture: 'Weightless water-essence',
    image:
      'https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=800&q=80',
    badge: 'Viral Favorite',
    inStock: true,
    routineStep: 'Treat',
  },
  {
    _id: 'prod_005',
    sku: 'NOREA-BLM-05',
    name: 'Camellia Petal Cleansing Balm',
    subtitle: 'Nourishing Melting Makeup & Pollution Cleanser',
    category: 'Cleansers & Toners',
    price: 2800,
    originalPrice: 3200,
    rating: 4.93,
    reviewCount: 304,
    concerns: [
      'Compromised Barrier',
      'Dehydration & Dryness',
      'Sensitivity & Redness',
      'Sun Damage & Environmental Stress',
    ],
    keyIngredients: ['Cold-Pressed Camellia Japonica Oil', 'Sweet Almond Extract', 'Vitamin E', 'Moringa Oleifera Seed'],
    description:
      'Transforms on skin contact from a velvety solid balm into a lavish milk emulsion. Dissolves stubborn waterproof pigments and urban particulate matter while leaving skin supple and nourished.',
    volume: '100 ml / 3.4 fl oz',
    texture: 'Melting sorbet balm',
    image:
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80',
    badge: 'Clean Luxe',
    inStock: true,
    routineStep: 'Cleanse',
  },
  {
    _id: 'prod_006',
    sku: 'NOREA-HYA-06',
    name: 'Hyaluronic Dew Drop Essence',
    subtitle: 'Penta-Molecular Deep Moisture Infusion',
    category: 'Cleansers & Toners',
    price: 2650,
    originalPrice: 3100,
    rating: 4.87,
    reviewCount: 198,
    concerns: [
      'Dehydration & Dryness',
      'Dullness & Lack of Radiance',
      'Sensitivity & Redness',
    ],
    keyIngredients: ['5 Molecular Weights of Hyaluronic Acid', 'Rose Damascena Distillate', 'Panthenol B5', 'Birch Sap'],
    description:
      'Multi-depth hydration that drenches parched dermis layers from within. Immediately plumps skin with moisture, creating a dewy cushion that prepares the face for optimum serum absorption.',
    volume: '150 ml / 5.1 fl oz',
    texture: 'Bouncy hydro-essence',
    image:
      'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=800&q=80',
    badge: 'Essential',
    inStock: true,
    routineStep: 'Tone',
  },
  {
    _id: 'prod_007',
    sku: 'NOREA-RET-07',
    name: 'Bakuchiol & Midnight Orchid Oil',
    subtitle: 'Gentle Botanical Retinol-Alternative Treatment',
    category: 'Serums & Oils',
    price: 3950,
    originalPrice: 4600,
    rating: 4.91,
    reviewCount: 178,
    concerns: [
      'Fine Lines & Wrinkles',
      'Loss of Firmness',
      'Hyperpigmentation & Dark Spots',
      'Sensitivity & Redness',
    ],
    keyIngredients: ['100% Pure Plant Bakuchiol', 'Midnight Orchid Infusion', 'Organic Rosehip Fruit Oil', 'Blue Tansy'],
    description:
      'All the regenerative power of clinical retinol without photosensitivity or peeling. Renews cellular turnover overnight while soothing delicate capillary reactivity.',
    volume: '30 ml / 1.0 fl oz',
    texture: 'Dry botanical oil',
    image:
      'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=800&q=80',
    badge: 'Night Ritual',
    inStock: true,
    routineStep: 'Treat',
  },
  {
    _id: 'prod_008',
    sku: 'NOREA-SPF-08',
    name: 'Glow Shield Mineral Veil SPF 50+',
    subtitle: 'PA++++ Broad Spectrum Invisible Sun Screen',
    category: 'Treatments & Masks',
    price: 2950,
    originalPrice: 3400,
    rating: 4.96,
    reviewCount: 520,
    concerns: [
      'Sun Damage & Environmental Stress',
      'Hyperpigmentation & Dark Spots',
      'Uneven Skin Tone',
    ],
    keyIngredients: ['Non-Nano Micronized Zinc Oxide', 'Ectoin', 'Niacinamide', 'Alpine Edelweiss'],
    description:
      'An ultra-sheer fluid that blends seamlessly into all skin tones with zero white cast. Delivers high-level protection against UVA/UVB rays, blue light, and atmospheric free radicals.',
    volume: '50 ml / 1.7 fl oz',
    texture: 'Invisible feather-fluid',
    image:
      'https://images.unsplash.com/photo-1567928815116-24876b5d9299?auto=format&fit=crop&w=800&q=80',
    badge: 'Daily Icon',
    inStock: true,
    routineStep: 'Protect',
  },
  {
    _id: 'prod_009',
    sku: 'NOREA-EYE-09',
    name: 'Caviar Pearl Depuffing Eye Crème',
    subtitle: 'Chilled Ceramic Tip Micro-Circulation Complex',
    category: 'Eye & Lip Care',
    price: 3600,
    originalPrice: 4200,
    rating: 4.89,
    reviewCount: 164,
    concerns: [
      'Fine Lines & Wrinkles',
      'Dullness & Lack of Radiance',
      'Dehydration & Dryness',
    ],
    keyIngredients: ['Vegan Caviar extract', 'Caffeine Active', 'Hexapeptide-11', 'Arnica Montana'],
    description:
      'Targeted orbital treatment that revitalizes tired eyes. Visibly dispels puffiness, softens crow’s feet, and diffuses dark hollows with light-reflecting mica pearls.',
    volume: '15 ml / 0.5 fl oz',
    texture: 'Cooling satin gel-cream',
    image:
      'https://images.unsplash.com/photo-1512290900672-1f41b32d5612?auto=format&fit=crop&w=800&q=80',
    badge: 'Luxury Care',
    inStock: true,
    routineStep: 'Treat',
  },
];

// Controller Handlers
export const getProducts = async (req, res) => {
  try {
    const { concern, category, search, sort } = req.query;

    if (getDBStatus()) {
      let query = {};
      if (concern && concern !== 'All') {
        query.concerns = { $in: [concern] };
      }
      if (category && category !== 'All') {
        query.category = category;
      }
      if (search) {
        query.$or = [
          { name: { $regex: search, $options: 'i' } },
          { subtitle: { $regex: search, $options: 'i' } },
          { description: { $regex: search, $options: 'i' } },
        ];
      }

      let sortOptions = {};
      if (sort === 'price-low') sortOptions.price = 1;
      else if (sort === 'price-high') sortOptions.price = -1;
      else if (sort === 'rating') sortOptions.rating = -1;
      else sortOptions.createdAt = -1;

      const products = await Product.find(query).sort(sortOptions);
      if (products.length > 0) {
        return res.json({ success: true, count: products.length, data: products, source: 'database' });
      }
    }

    // In-memory filter fallback
    let filtered = [...mockProducts];

    if (concern && concern !== 'All') {
      filtered = filtered.filter((p) => p.concerns.includes(concern));
    }
    if (category && category !== 'All') {
      filtered = filtered.filter((p) => p.category === category);
    }
    if (search) {
      const q = search.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.subtitle.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    if (sort === 'price-low') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sort === 'price-high') {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sort === 'rating') {
      filtered.sort((a, b) => b.rating - a.rating);
    }

    res.json({
      success: true,
      count: filtered.length,
      data: filtered,
      source: 'in-memory-fallback',
    });
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ success: false, message: 'Server error retrieving products', error: error.message });
  }
};

export const getProductById = async (req, res) => {
  try {
    const { id } = req.params;

    if (getDBStatus()) {
      const product = await Product.findById(id);
      if (product) {
        return res.json({ success: true, data: product, source: 'database' });
      }
    }

    const mockItem = mockProducts.find((p) => p._id === id || p.sku === id);
    if (!mockItem) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    res.json({ success: true, data: mockItem, source: 'in-memory-fallback' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error retrieving product', error: error.message });
  }
};

export const seedProducts = async (req, res) => {
  try {
    if (!getDBStatus()) {
      return res.json({
        success: true,
        message: 'MongoDB is offline. Operating with live mock seed dataset.',
        count: mockProducts.length,
      });
    }

    await Product.deleteMany({});
    const created = await Product.insertMany(mockProducts);
    res.status(201).json({
      success: true,
      message: 'Database seeded successfully with luxury cosmetics catalog.',
      count: created.length,
      data: created,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Seeding failed', error: error.message });
  }
};
