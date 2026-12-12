// client/src/components/BagDrawer.jsx
import { useEffect } from 'react';
import { X, ShoppingBag, Plus, Minus, Trash2, ArrowRight } from 'lucide-react';
import './BagDrawer.css';

export default function BagDrawer({
  isOpen,
  onClose,
  items = [],
  onUpdateQty,
  onRemove,
}) {
  // Close on Escape key press
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && onClose) onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const totalCount = items.reduce(
    (sum, item) => sum + (item.quantityCount || item.quantity || 1),
    0
  );
  const subtotal = items.reduce(
    (sum, item) => sum + item.price * (item.quantityCount || item.quantity || 1),
    0
  );

  return (
    <div className="norie-bag-backdrop" onClick={onClose}>
      <aside
        className="norie-bag-drawer"
        onClick={(e) => e.stopPropagation()}
        aria-label="Shopping Bag"
      >
        {/* Top Header with Prominent Close (X) Button */}
        <div className="norie-bag-header">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-4 h-4 text-[#4ECBA5]" />
            <h2 className="font-serif text-lg text-[#F7F5EF]">
              Your Bag {totalCount > 0 ? `(${totalCount})` : ''}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="norie-bag-close-btn"
            aria-label="Close shopping bag"
            title="Close bag"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body: Empty State vs. Item List */}
        {items.length === 0 ? (
          <div className="norie-bag-empty">
            <div className="norie-bag-empty-icon">
              <ShoppingBag className="w-6 h-6 text-[#4ECBA5]" />
            </div>
            <p className="font-serif text-2xl text-[#F7F5EF]">Your bag is empty</p>
            <p className="text-xs text-[#78C2D4] max-w-[15rem] leading-relaxed">
              Add a product to save it in your bag.
            </p>
            <button type="button" onClick={onClose} className="norie-bag-continue-btn">
              <span>Continue Shopping</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        ) : (
          <>
            <div className="norie-bag-items">
              {items.map((item) => {
                const qty = item.quantityCount || 1;
                const thumb = item.gallery?.[0]?.src;
                return (
                  <div key={item.id} className="norie-bag-item">
                    {thumb && (
                      <img src={thumb} alt={item.name} className="norie-bag-item-img" />
                    )}
                    <div className="flex-1 min-w-0">
                      <p className="font-serif text-sm text-[#F7F5EF] truncate">{item.name}</p>
                      <p className="text-[11px] text-[#78C2D4] mt-0.5">
                        {item.quantity} • ₹{item.price} each
                      </p>

                      <div className="flex items-center justify-between mt-3">
                        <div className="norie-bag-qty-pill">
                          <button
                            type="button"
                            onClick={() => onUpdateQty && onUpdateQty(item.id, -1)}
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span>{qty}</span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty && onUpdateQty(item.id, 1)}
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <div className="flex items-center gap-3">
                          <span className="text-xs font-bold text-[#4ECBA5]">
                            ₹{item.price * qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => onRemove && onRemove(item.id)}
                            className="text-white/50 hover:text-red-400 transition-colors"
                            aria-label="Remove item"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Sticky Footer */}
            <div className="norie-bag-footer">
              <div className="flex items-center justify-between text-sm">
                <span className="text-white/80">Estimated Subtotal</span>
                <span className="font-bold text-base text-[#4ECBA5]">₹{subtotal}</span>
              </div>
              <p className="text-[11px] text-[#78C2D4]">
                MRP inclusive of all taxes • Dispatched within 24–48 hrs
              </p>
              <button type="button" onClick={onClose} className="norie-bag-checkout-btn">
                Proceed to Checkout
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}