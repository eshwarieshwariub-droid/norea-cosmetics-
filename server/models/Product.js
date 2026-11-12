import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    sku: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    subtitle: { type: String, required: true },
    category: {
      type: String,
      required: true,
      enum: ['Serums & Oils', 'Moisturizers', 'Cleansers & Toners', 'Eye & Lip Care', 'Treatments & Masks'],
    },
    price: { type: Number, required: true },
    originalPrice: { type: Number },
    rating: { type: Number, default: 4.8 },
    reviewCount: { type: Number, default: 120 },
    concerns: [{ type: String }],
    keyIngredients: [{ type: String }],
    description: { type: String, required: true },
    volume: { type: String, default: '50ml / 1.7 fl oz' },
    texture: { type: String, default: 'Velvety serum' },
    image: { type: String, required: true },
    badge: { type: String },
    inStock: { type: Boolean, default: true },
    routineStep: { type: String, enum: ['Cleanse', 'Tone', 'Treat', 'Hydrate', 'Protect'] },
  },
  { timestamps: true }
);

const Product = mongoose.models.Product || mongoose.model('Product', productSchema);
export default Product;
