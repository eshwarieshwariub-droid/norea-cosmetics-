import React, { useState, useEffect } from 'react';
import { CartProvider, useCart } from './context/CartContext';
import { PRODUCTS } from './data/mockData';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SkinSelector from './components/SkinSelector';
import BestSellers from './components/BestSellers';
import SkinToneSection from './components/SkinToneSection';
import RoutineBuilder from './components/RoutineBuilder';
import IngredientLibrary from './components/IngredientLibrary';
import ResultsSection from './components/ResultsSection';
import ReviewsSection from './components/ReviewsSection';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import { X, Star, ShoppingBag, Sparkles, Check, Heart } from 'lucide-react';

function AppContent() {
  const [productsList, setProductsList] = useState(PRODUCTS);
  const [selectedConcern, setSelectedConcern] = useState('All');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const { toastMessage, quickViewProduct, setQuickViewProduct, addToCart } = useCart();

  // Attempt fetching from backend, fallback seamlessly to mockData
  useEffect(() => {
    const fetchFromAPI = async () => {
      try {
        const res = await fetch('/api/products');
        if (res.ok) {
          const data = await res.json();
          if (data.success && data.data && data.data.length > 0) {
            setProductsList(data.data);
          }
        }
      } catch (err) {
        // High-availability fallback
        console.info('Backend API offline or starting up; using local high-fidelity dataset.');
      }
    };
    fetchFromAPI();
  }, []);

  // Filter products based on concern, category, and search query
  const filteredProducts = productsList.filter((prod) => {
    const matchesConcern =
      selectedConcern === 'All' ||
      (prod.concerns && prod.concerns.includes(selectedConcern));

    const matchesCategory =
      selectedCategory === 'All' || prod.category === selectedCategory;

    const matchesSearch =
      !searchQuery ||
      prod.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prod.subtitle?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prod.description?.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesConcern && matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-charcoal-800">
      {/* Sticky Blur Navbar */}
      <Navbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* Editorial Hero */}
        <Hero />

        {/* 11 Dynamic Skin Concern Filter Pills */}
        <SkinSelector
          selectedConcern={selectedConcern}
          onSelectConcern={setSelectedConcern}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          matchCount={filteredProducts.length}
        />

        {/* Product Grid with Hover Zoom & INR Prices */}
        <BestSellers products={filteredProducts} />

        {/* Interactive Complexion Gradient Spectrum */}
        <SkinToneSection />

        {/* Interactive AM/PM Regimen Builder with Bundle Discounts */}
        <RoutineBuilder />

        {/* Expandable Glass Cards for 4 Active Ingredients */}
        <IngredientLibrary />

        {/* Interactive Before/After Drag Comparison Slider */}
        <ResultsSection />

        {/* Customer Testimonials with Rating Stars & Skin Tags */}
        <ReviewsSection />
      </main>

      {/* Luxury 4-Column Footer & Newsletter */}
      <Footer />

      {/* Slide-over Cart Drawer */}
      <CartDrawer />

      {/* Quick View Modal */}
      {quickViewProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => setQuickViewProduct(null)}
            className="absolute inset-0 bg-charcoal-900/60 backdrop-blur-sm"
          />
          <div className="relative bg-[#FAF7F2] rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-cream-300 z-10 overflow-hidden max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setQuickViewProduct(null)}
              className="absolute top-4 right-4 p-2 text-charcoal-500 hover:text-charcoal-900 rounded-full hover:bg-cream-200"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
              <div className="rounded-2xl overflow-hidden bg-cream-100 border border-cream-200 aspect-[4/5]">
                <img
                  src={quickViewProduct.image}
                  alt={quickViewProduct.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="space-y-4">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.25em] text-dustyRose-500 font-bold block mb-1">
                    {quickViewProduct.badge || 'Haute Formulation'}
                  </span>
                  <h3 className="font-serif text-2xl text-charcoal-900 leading-snug">
                    {quickViewProduct.name}
                  </h3>
                  <p className="text-xs text-charcoal-500 mt-1">
                    {quickViewProduct.subtitle}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 text-xs text-charcoal-700">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-champagne-400 text-champagne-400" />
                    ))}
                  </div>
                  <span className="font-semibold">{quickViewProduct.rating}</span>
                  <span className="text-charcoal-400">({quickViewProduct.reviewCount} Reviews)</span>
                </div>

                <div className="font-serif text-2xl font-bold text-charcoal-900">
                  ₹{quickViewProduct.price.toLocaleString('en-IN')}
                  {quickViewProduct.originalPrice && (
                    <span className="text-sm font-normal text-charcoal-400 line-through ml-2">
                      ₹{quickViewProduct.originalPrice.toLocaleString('en-IN')}
                    </span>
                  )}
                </div>

                <p className="text-xs text-charcoal-600 leading-relaxed font-light">
                  {quickViewProduct.description}
                </p>

                {quickViewProduct.usage && (
                  <div className="p-3 bg-white rounded-xl border border-cream-200 text-xs">
                    <span className="font-semibold text-charcoal-800 block mb-0.5">Ritual Application:</span>
                    <span className="text-charcoal-600">{quickViewProduct.usage}</span>
                  </div>
                )}

                <div className="flex gap-2 pt-2">
                  <button
                    onClick={() => {
                      addToCart(quickViewProduct);
                      setQuickViewProduct(null);
                    }}
                    className="flex-1 py-3 rounded-full bg-charcoal-900 text-cream-100 text-xs uppercase tracking-[0.2em] font-semibold hover:bg-dustyRose-500 transition-colors flex items-center justify-center gap-2 shadow-md"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Acquire Formulation</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Floating Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 bg-charcoal-900 text-cream-100 px-5 py-3 rounded-2xl shadow-2xl border border-cream-300/30 text-xs animate-bounce">
          <Sparkles className="w-4 h-4 text-dustyRose-300" />
          <span>{toastMessage.message}</span>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
}
