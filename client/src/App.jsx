// client/src/App.jsx
import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import BagDrawer from './components/BagDrawer';
import Footer from './components/Footer';
import HomeView from './pages/HomeView';
import ProductsView from './pages/ProductsView';
import ProductDetailView from './pages/ProductDetailView';
import QuizView from './pages/QuizView';
import IngredientsView from './pages/IngredientsView';
import LearnView from './pages/LearnView';
import AboutView from './pages/AboutView';
import ContactView from './pages/ContactView';
import { PRODUCTS } from './data/mockData';
import './App.css';

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState(PRODUCTS[0]);
  const [initialConcernFilter, setInitialConcernFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [bagOpen, setBagOpen] = useState(false);

  const [bagItems, setBagItems] = useState(() => {
    try {
      const saved = localStorage.getItem('norie_bag');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('norie_bag', JSON.stringify(bagItems));
  }, [bagItems]);

  const handleNavigate = (pageId, options = {}) => {
    if (options && options.concern) {
      setInitialConcernFilter(options.concern);
    } else if (pageId === 'shop' || pageId === 'products') {
      setInitialConcernFilter('all');
    }
    if (options && typeof options.search === 'string') {
      setSearchQuery(options.search);
    }
    setActivePage(pageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectProduct = (product) => {
    if (!product || product.isComingSoon) return;
    setSelectedProduct(product);
    setActivePage('product-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToBag = (product) => {
    if (!product || product.isComingSoon) return;
    setBagItems((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.id === product.id ? { ...i, quantityCount: i.quantityCount + 1 } : i
        );
      }
      return [...prev, { ...product, quantityCount: 1 }];
    });
    setBagOpen(true);
  };

  const handleUpdateQty = (id, delta) => {
    setBagItems((prev) =>
      prev
        .map((i) =>
          i.id === id ? { ...i, quantityCount: Math.max(0, i.quantityCount + delta) } : i
        )
        .filter((i) => i.quantityCount > 0)
    );
  };

  const handleRemoveFromBag = (id) => {
    setBagItems((prev) => prev.filter((i) => i.id !== id));
  };

  const totalBagCount = bagItems.reduce((sum, i) => sum + i.quantityCount, 0);

  return (
    <div className="noryae-app-shell">
      <BagDrawer
        isOpen={bagOpen}
        onClose={() => setBagOpen(false)}
        items={bagItems}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveFromBag}
      />

      <Navbar
        activePage={activePage === 'product-detail' ? 'shop' : activePage}
        onNavigate={handleNavigate}
        bagCount={totalBagCount}
        onOpenBag={() => setBagOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={(q) => {
          setSearchQuery(q);
          if (activePage !== 'shop' && activePage !== 'products') {
            setActivePage('products');
          }
        }}
      />

      <main className="noryae-app-main">
        {activePage === 'home' && (
          <HomeView
            onNavigate={handleNavigate}
            onSelectProduct={handleSelectProduct}
            onAddToBag={handleAddToBag}
          />
        )}

        {/* OUR PRODUCTS: Full Lineup (Oat Cleanser + 5 Blurred Coming Soon Cards) */}
        {activePage === 'products' && (
          <ProductsView
            initialConcern="all"
            isConcernMode={false}
            isShopOnly={false}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onSelectProduct={handleSelectProduct}
            onAddToBag={handleAddToBag}
          />
        )}

        {/* SHOP & SHOP BY CONCERN: Purchasable Products */}
        {(activePage === 'shop' || activePage === 'concern') && (
          <ProductsView
            initialConcern={activePage === 'concern' ? 'dryness' : initialConcernFilter}
            isConcernMode={activePage === 'concern'}
            isShopOnly={activePage === 'shop'}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onSelectProduct={handleSelectProduct}
            onAddToBag={handleAddToBag}
          />
        )}

        {activePage === 'product-detail' && (
          <ProductDetailView
            product={selectedProduct}
            onBack={() => handleNavigate('shop')}
            onAddToBag={handleAddToBag}
          />
        )}

        {activePage === 'quiz' && (
          <QuizView
            onSelectProduct={handleSelectProduct}
            onAddToBag={handleAddToBag}
          />
        )}

        {activePage === 'ingredients' && (
          <IngredientsView onSelectProduct={handleSelectProduct} />
        )}

        {activePage === 'learn' && (
          <LearnView onSelectProduct={handleSelectProduct} />
        )}

        {activePage === 'about' && (
          <AboutView onNavigate={handleNavigate} />
        )}

        {activePage === 'contact' && <ContactView />}
      </main>

      <Footer onNavigate={handleNavigate} onSelectProduct={handleSelectProduct} />
    </div>
  );
}