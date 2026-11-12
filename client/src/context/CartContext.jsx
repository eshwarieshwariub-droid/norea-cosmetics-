import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext(null);

const FREE_SHIPPING_THRESHOLD = 2500;
const STORAGE_KEY = 'norea_luxury_cart_v1';

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      console.error('Failed to parse cart from storage:', e);
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [discountCode, setDiscountCode] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(null); // { code: 'NOREA10', rate: 0.1, label: '10% Welcome Luxury Privileges' }
  const [toastMessage, setToastMessage] = useState(null);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  // Synchronize localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cartItems));
    } catch (e) {
      console.error('Failed to save cart to storage:', e);
    }
  }, [cartItems]);

  const showNotification = (message, type = 'success') => {
    setToastMessage({ message, type, id: Date.now() });
    setTimeout(() => {
      setToastMessage(null);
    }, 3800);
  };

  const addToCart = (product, quantity = 1) => {
    setCartItems((prev) => {
      const existingIndex = prev.findIndex((item) => item._id === product._id);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      } else {
        return [
          ...prev,
          {
            _id: product._id,
            name: product.name,
            subtitle: product.subtitle,
            price: product.price,
            volume: product.volume,
            image: product.image,
            category: product.category,
            quantity,
          },
        ];
      }
    });

    showNotification(`Added "${product.name}" to your luxury vanity bag.`);
    setIsCartOpen(true);
  };

  const addMultipleToCart = (productsArray) => {
    setCartItems((prev) => {
      let updated = [...prev];
      for (const prod of productsArray) {
        const idx = updated.findIndex((item) => item._id === prod._id);
        if (idx > -1) {
          updated[idx].quantity += 1;
        } else {
          updated.push({
            _id: prod._id,
            name: prod.name,
            subtitle: prod.subtitle,
            price: prod.price,
            volume: prod.volume,
            image: prod.image,
            category: prod.category,
            quantity: 1,
          });
        }
      }
      return updated;
    });

    showNotification(`Complete Curated Regimen added to your vanity bag!`);
    setIsCartOpen(true);
  };

  const removeFromCart = (productId) => {
    setCartItems((prev) => prev.filter((item) => item._id !== productId));
    showNotification('Item removed from vanity bag', 'info');
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) => (item._id === productId ? { ...item, quantity: newQuantity } : item))
    );
  };

  const clearCart = () => {
    setCartItems([]);
    setAppliedPromo(null);
  };

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);
  const toggleCart = () => setIsCartOpen((prev) => !prev);

  // Financial calculations
  const totalItems = cartItems.reduce((acc, it) => acc + it.quantity, 0);
  const subtotal = cartItems.reduce((acc, it) => acc + it.price * it.quantity, 0);
  const isFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD;
  const amountForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const freeShippingProgress = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));

  const applyPromo = (code) => {
    const clean = code.trim().toUpperCase();
    if (clean === 'NOREA10') {
      setAppliedPromo({ code: clean, rate: 0.1, label: '10% Inner Circle Privileges' });
      showNotification('Privilege Code NOREA10 applied: 10% Off!');
      return true;
    } else if (clean === 'GLOW20') {
      setAppliedPromo({ code: clean, rate: 0.2, label: '20% Haute Luminescence Bonus' });
      showNotification('Privilege Code GLOW20 applied: 20% Off!');
      return true;
    } else {
      showNotification('Invalid or expired privilege voucher', 'error');
      return false;
    }
  };

  const removePromo = () => {
    setAppliedPromo(null);
    showNotification('Privilege voucher removed', 'info');
  };

  const discountAmount = appliedPromo ? Math.round(subtotal * appliedPromo.rate) : 0;
  const shippingFee = subtotal > 0 ? (isFreeShipping ? 0 : 150) : 0;
  const finalTotal = Math.max(0, subtotal - discountAmount + shippingFee);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        totalItems,
        subtotal,
        isFreeShipping,
        amountForFreeShipping,
        freeShippingProgress,
        freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
        shippingFee,
        discountAmount,
        finalTotal,
        appliedPromo,
        applyPromo,
        removePromo,
        discountCode,
        setDiscountCode,
        isCartOpen,
        openCart,
        closeCart,
        toggleCart,
        addToCart,
        addMultipleToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        toastMessage,
        showNotification,
        quickViewProduct,
        setQuickViewProduct,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
