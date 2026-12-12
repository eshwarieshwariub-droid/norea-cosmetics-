// client/src/pages/ProductsView.jsx
import { useState, useEffect, useRef } from 'react';
import { SlidersHorizontal, ChevronDown, ChevronUp, Check, X } from 'lucide-react';
import { PRODUCTS, CONCERNS } from '../data/mockData';
import ProductCard from '../components/ProductCard';
import './ProductsView.css';

const SKIN_TYPES = [
  { id: 'combination', label: 'Combination' },
  { id: 'dry', label: 'Dry' },
  { id: 'oily', label: 'Oily' },
  { id: 'normal', label: 'Normal' },
  { id: 'sensitive', label: 'Sensitivity-Prone' },
];

const INGREDIENTS = ['Oat Extract', 'Glycerin', 'Niacinamide'];

const SORT_OPTIONS = [
  { id: 'featured', label: 'New In' },
  { id: 'price-low', label: 'Price: Low to High' },
  { id: 'price-high', label: 'Price: High to Low' },
];

export default function ProductsView({
  initialConcern = 'all',
  isConcernMode = false,
  isShopOnly = false,
  searchQuery = '',
  onSearchChange,
  onSelectProduct,
  onAddToBag,
}) {
  // Active applied filters
  const [selectedSkinTypes, setSelectedSkinTypes] = useState([]);
  const [selectedConcerns, setSelectedConcerns] = useState(
    initialConcern && initialConcern !== 'all' ? [initialConcern] : []
  );
  const [selectedIngredients, setSelectedIngredients] = useState([]);
  const [under500, setUnder500] = useState(false);
  const [sortBy, setSortBy] = useState('featured');

  // Custom Sort dropdown state & outside-click ref
  const [isSortOpen, setIsSortOpen] = useState(false);
  const sortRef = useRef(null);

  // Slide-over drawer & draft state
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [draftSkinTypes, setDraftSkinTypes] = useState([]);
  const [draftConcerns, setDraftConcerns] = useState([]);
  const [draftIngredients, setDraftIngredients] = useState([]);
  const [draftUnder500, setDraftUnder500] = useState(false);

  // Accordion open states inside drawer
  const [openSections, setOpenSections] = useState({
    skinType: true,
    concern: true,
    ingredient: true,
    price: false,
  });

  useEffect(() => {
    if (initialConcern && initialConcern !== 'all') {
      setSelectedConcerns([initialConcern]);
    } else {
      setSelectedConcerns([]);
    }
  }, [initialConcern]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (sortRef.current && !sortRef.current.contains(e.target)) {
        setIsSortOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const openFilterDrawer = () => {
    setIsSortOpen(false);
    setDraftSkinTypes(selectedSkinTypes);
    setDraftConcerns(selectedConcerns);
    setDraftIngredients(selectedIngredients);
    setDraftUnder500(under500);
    setIsDrawerOpen(true);
  };

  const toggleDraftItem = (list, setList, value) => {
    setList((prev) =>
      prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]
    );
  };

  const toggleAccordion = (key) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const applyDraftFilters = () => {
    setSelectedSkinTypes(draftSkinTypes);
    setSelectedConcerns(draftConcerns);
    setSelectedIngredients(draftIngredients);
    setUnder500(draftUnder500);
    setIsDrawerOpen(false);
  };

  const clearDraftFilters = () => {
    setDraftSkinTypes([]);
    setDraftConcerns([]);
    setDraftIngredients([]);
    setDraftUnder500(false);
  };

  const clearAllApplied = () => {
    setSelectedSkinTypes([]);
    setSelectedConcerns([]);
    setSelectedIngredients([]);
    setUnder500(false);
    if (onSearchChange) onSearchChange('');
  };

  const draftCount =
    draftSkinTypes.length +
    draftConcerns.length +
    draftIngredients.length +
    (draftUnder500 ? 1 : 0);

  const activeCount =
    selectedSkinTypes.length +
    selectedConcerns.length +
    selectedIngredients.length +
    (under500 ? 1 : 0);

  // Filter & sort products
  const filteredProducts = PRODUCTS.filter((p) => {
    if (isShopOnly && p.isComingSoon) return false;

    if (
      selectedSkinTypes.length > 0 &&
      !selectedSkinTypes.some((st) => p.skinTypes?.includes(st))
    ) {
      return false;
    }
    if (
      selectedConcerns.length > 0 &&
      !selectedConcerns.some((c) => p.concerns?.includes(c))
    ) {
      return false;
    }
    if (
      selectedIngredients.length > 0 &&
      !selectedIngredients.some((ing) => p.keyIngredientTags?.includes(ing))
    ) {
      return false;
    }
    if (under500 && (p.isComingSoon || p.price >= 500)) return false;

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const haystack =
        `${p.name} ${p.category} ${p.shortSummary} ${(p.keyIngredientTags || []).join(' ')}`.toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  }).sort((a, b) => {
    if (sortBy === 'price-low') {
      if (a.isComingSoon) return 1;
      if (b.isComingSoon) return -1;
      return a.price - b.price;
    }
    if (sortBy === 'price-high') {
      if (a.isComingSoon) return 1;
      if (b.isComingSoon) return -1;
      return b.price - a.price;
    }
    return 0;
  });

  const getConcernLabel = (id) => CONCERNS.find((c) => c.id === id)?.label || id;
  const getSkinLabel = (id) => SKIN_TYPES.find((s) => s.id === id)?.label || id;
  const activeSortLabel = SORT_OPTIONS.find((opt) => opt.id === sortBy)?.label || 'New In';

  return (
    <div className="norie-shop-page">
      {/* Page Header */}
      <div>
        <span className="norie-kicker">
          {isConcernMode
            ? 'Shop by Skin Concern'
            : isShopOnly
              ? 'Official Store'
              : 'Complete Brand Lineup'}
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl text-[#1F2421] mt-1">
          {isConcernMode
            ? 'Find essentials by concern'
            : isShopOnly
              ? 'Shop Noryae'
              : 'Our Products'}
        </h1>
        <p className="text-xs sm:text-sm text-[#525C57] mt-2 max-w-2xl">
          {isShopOnly
            ? 'Explore currently available Noryae formulations ready to order today.'
            : 'Explore our debut Noryae Oat Cleanser alongside upcoming daily skincare formulations currently in development.'}
        </p>
      </div>

      {/* Split Filter + Custom Sort Toolbar */}
      <div className="norie-toolbar-wrapper">
        <div className="norie-split-toolbar">
          <button
            type="button"
            onClick={openFilterDrawer}
            className="norie-toolbar-btn norie-toolbar-filter-btn"
          >
            <SlidersHorizontal className="w-4 h-4 text-[#4ECBA5]" />
            <span>Filter</span>
            {activeCount > 0 && <span className="norie-filter-badge">{activeCount}</span>}
          </button>

          {/* Right-Aligned Custom Sort Dropdown */}
          <div className="norie-sort-wrapper" ref={sortRef}>
            <button
              type="button"
              onClick={() => setIsSortOpen((prev) => !prev)}
              className="norie-toolbar-sort-btn"
              aria-expanded={isSortOpen}
            >
              <span className="norie-sort-label">Sort:</span>
              <span className="norie-sort-value">{activeSortLabel}</span>
              <ChevronDown
                className={`w-4 h-4 text-[#4ECBA5] shrink-0 transition-transform duration-200 ${
                  isSortOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {isSortOpen && (
              <div className="norie-sort-menu" role="listbox">
                {SORT_OPTIONS.map((option) => {
                  const isSelected = sortBy === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onClick={() => {
                        setSortBy(option.id);
                        setIsSortOpen(false);
                      }}
                      className={`norie-sort-option ${isSelected ? 'is-active' : ''}`}
                    >
                      <span>{option.label}</span>
                      {isSelected && <Check className="w-3.5 h-3.5 text-[#4ECBA5]" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Active Removable Filter Pills + Product Count */}
        <div className="norie-toolbar-meta">
          {activeCount > 0 ? (
            <div className="norie-active-chips">
              {selectedSkinTypes.map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setSelectedSkinTypes((prev) => prev.filter((item) => item !== st))}
                  className="norie-pill-chip"
                >
                  <span>{getSkinLabel(st)}</span>
                  <X className="w-3.5 h-3.5" />
                </button>
              ))}

              {selectedConcerns.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setSelectedConcerns((prev) => prev.filter((item) => item !== c))}
                  className="norie-pill-chip"
                >
                  <span>{getConcernLabel(c)}</span>
                  <X className="w-3.5 h-3.5" />
                </button>
              ))}

              {selectedIngredients.map((ing) => (
                <button
                  key={ing}
                  type="button"
                  onClick={() =>
                    setSelectedIngredients((prev) => prev.filter((item) => item !== ing))
                  }
                  className="norie-pill-chip"
                >
                  <span>{ing}</span>
                  <X className="w-3.5 h-3.5" />
                </button>
              ))}

              {under500 && (
                <button
                  type="button"
                  onClick={() => setUnder500(false)}
                  className="norie-pill-chip"
                >
                  <span>Under ₹500</span>
                  <X className="w-3.5 h-3.5" />
                </button>
              )}

              <button type="button" onClick={clearAllApplied} className="norie-clear-inline-btn">
                Clear all
              </button>
            </div>
          ) : (
            <span className="text-xs text-[#525C57]">
              Showing {filteredProducts.length}{' '}
              {filteredProducts.length === 1 ? 'formulation' : 'formulations'}
            </span>
          )}
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="mt-6 p-10 rounded-2xl bg-[#080A09] border border-[#4ECBA5]/25 text-center space-y-3">
          <p className="font-serif text-2xl text-[#F7F5EF]">No matching formulations yet</p>
          <p className="text-xs text-[#78C2D4]">
            Try clearing one or more filters to view all current Noryae products.
          </p>
          <button type="button" onClick={clearAllApplied} className="norie-btn-forest">
            Clear all filters
          </button>
        </div>
      ) : (
        <div className="norie-shop-grid">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelectProduct={onSelectProduct}
              onAddToBag={onAddToBag}
            />
          ))}
        </div>
      )}

      {/* SLIDE-OVER FILTER DRAWER */}
      {isDrawerOpen && (
        <div className="norie-drawer-backdrop" onClick={() => setIsDrawerOpen(false)}>
          <aside
            className="norie-filter-drawer"
            onClick={(e) => e.stopPropagation()}
            aria-label="Filter products"
          >
            {/* Drawer Header */}
            <div className="norie-drawer-header">
              <div className="flex items-center gap-2.5">
                <SlidersHorizontal className="w-4 h-4 text-[#4ECBA5]" />
                <span className="font-semibold text-sm tracking-wide text-[#F7F5EF]">Filter</span>
              </div>
              <button
                type="button"
                onClick={() => setIsDrawerOpen(false)}
                className="norie-drawer-close-btn"
                aria-label="Close filter drawer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Accordion Filter Sections */}
            <div className="norie-drawer-body">
              {/* 1. SKIN TYPE */}
              <div className="norie-accordion-group">
                <button
                  type="button"
                  onClick={() => toggleAccordion('skinType')}
                  className="norie-accordion-trigger"
                >
                  <span>SKIN TYPE</span>
                  {openSections.skinType ? (
                    <ChevronUp className="w-4 h-4 text-[#4ECBA5]" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-[#78C2D4]" />
                  )}
                </button>
                {openSections.skinType && (
                  <div className="norie-accordion-list">
                    {SKIN_TYPES.map((st) => (
                      <label key={st.id} className="norie-checkbox-row">
                        <input
                          type="checkbox"
                          checked={draftSkinTypes.includes(st.id)}
                          onChange={() =>
                            toggleDraftItem(draftSkinTypes, setDraftSkinTypes, st.id)
                          }
                        />
                        <span>{st.label}</span>
                      </label>
                    ))}
                  </div>
                )}
              </div>

              {/* 2. SKIN CONCERN */}
              <div className="norie-accordion-group">
                <button
                  type="button"
                  onClick={() => toggleAccordion('concern')}
                  className="norie-accordion-trigger"
                >
                  <span>SKIN CONCERN</span>
                  {openSections.concern ? (
                    <ChevronUp className="w-4 h-4 text-[#4ECBA5]" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-[#78C2D4]" />
                  )}
                </button>
                {openSections.concern && (
                  <div className="norie-accordion-list">
                    {CONCERNS.map((c) => (
                      <label key={c.id} className="norie-checkbox-row">
                        <input
                          type="checkbox"
                          checked={draftConcerns.includes(c.id)}
                          onChange={() => toggleDraftItem(draftConcerns, setDraftConcerns, c.id)}
                        />
                        <span>{c.label}</span>
                      </label>
                    ))}
                  </div>
                )}
              </div>

              {/* 3. INGREDIENT */}
              <div className="norie-accordion-group">
                <button
                  type="button"
                  onClick={() => toggleAccordion('ingredient')}
                  className="norie-accordion-trigger"
                >
                  <span>INGREDIENT</span>
                  {openSections.ingredient ? (
                    <ChevronUp className="w-4 h-4 text-[#4ECBA5]" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-[#78C2D4]" />
                  )}
                </button>
                {openSections.ingredient && (
                  <div className="norie-accordion-list">
                    {INGREDIENTS.map((ing) => (
                      <label key={ing} className="norie-checkbox-row">
                        <input
                          type="checkbox"
                          checked={draftIngredients.includes(ing)}
                          onChange={() =>
                            toggleDraftItem(draftIngredients, setDraftIngredients, ing)
                          }
                        />
                        <span>{ing}</span>
                      </label>
                    ))}
                  </div>
                )}
              </div>

              {/* 4. PRICE */}
              <div className="norie-accordion-group">
                <button
                  type="button"
                  onClick={() => toggleAccordion('price')}
                  className="norie-accordion-trigger"
                >
                  <span>PRICE</span>
                  {openSections.price ? (
                    <ChevronUp className="w-4 h-4 text-[#4ECBA5]" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-[#78C2D4]" />
                  )}
                </button>
                {openSections.price && (
                  <div className="norie-accordion-list">
                    <label className="norie-checkbox-row">
                      <input
                        type="checkbox"
                        checked={draftUnder500}
                        onChange={(e) => setDraftUnder500(e.target.checked)}
                      />
                      <span>Under ₹500</span>
                    </label>
                  </div>
                )}
              </div>
            </div>

            {/* Sticky Drawer Footer: Clear all (count) & APPLY FILTERS (count) */}
            <div className="norie-drawer-footer">
              <button
                type="button"
                onClick={clearDraftFilters}
                className="norie-drawer-clear-btn"
              >
                Clear all {draftCount > 0 ? `(${draftCount})` : ''}
              </button>

              <button
                type="button"
                onClick={applyDraftFilters}
                className="norie-drawer-apply-btn"
              >
                APPLY FILTERS {draftCount > 0 ? `(${draftCount})` : ''}
              </button>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}