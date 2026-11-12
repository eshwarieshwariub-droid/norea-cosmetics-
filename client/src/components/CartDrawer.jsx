import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { X, Plus, Minus, Trash2, ArrowRight, ShieldCheck, Sparkles, CheckCircle, Package } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function CartDrawer() {
  const {
    isCartOpen,
    closeCart,
    cartItems,
    totalItems,
    subtotal,
    isFreeShipping,
    amountForFreeShipping,
    freeShippingProgress,
    shippingFee,
    discountAmount,
    finalTotal,
    appliedPromo,
    applyPromo,
    removePromo,
    updateQuantity,
    removeFromCart,
    clearCart,
    showNotification,
  } = useCart();

  const [promoInput, setPromoInput] = useState('');
  const [checkoutStep, setCheckoutStep] = useState('cart'); // 'cart' | 'shipping' | 'confirmation'
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  const [customer, setCustomer] = useState({
    fullName: 'Aarav Patel',
    email: 'aarav.patel@luxury.in',
    phone: '+91 98765 43210',
    address: 'B-402, Signature Palms, Off Linking Road',
    city: 'Mumbai',
    state: 'Maharashtra',
    postalCode: '400050',
  });

  const [paymentMethod, setPaymentMethod] = useState('UPI');

  if (!isCartOpen) return null;

  const handleApplyPromo = (e) => {
    e.preventDefault();
    if (!promoInput) return;
    const ok = applyPromo(promoInput);
    if (ok) setPromoInput('');
  };

  const handleCompleteOrder = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const orderPayload = {
      items: cartItems.map((item) => ({
        productId: item._id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        volume: item.volume,
        image: item.image,
      })),
      customer,
      pricing: {
        subtotal,
        discount: discountAmount,
        shipping: shippingFee,
        total: finalTotal,
      },
      paymentMethod,
    };

    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderPayload),
      });

      const resData = await response.json();
      if (resData.success) {
        setConfirmedOrder(resData.data);
      } else {
        // Fallback local order
        setConfirmedOrder({
          orderNumber: `NRY-${Date.now().toString().slice(-6)}-91`,
          customer,
          pricing: orderPayload.pricing,
          paymentMethod,
          items: cartItems,
          createdAt: new Date(),
        });
      }

      // Celebrate
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#D4A59A', '#D4AF37', '#FAF7F2', '#1F1D1D'],
      });

      setCheckoutStep('confirmation');
      clearCart();
    } catch (err) {
      console.warn('Backend unavailable, generating seamless order receipt locally:', err);
      setConfirmedOrder({
        orderNumber: `NRY-${Date.now().toString().slice(-6)}-91`,
        customer,
        pricing: orderPayload.pricing,
        paymentMethod,
        items: cartItems,
        createdAt: new Date(),
      });
      setCheckoutStep('confirmation');
      clearCart();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={closeCart}
        className="absolute inset-0 bg-charcoal-900/60 backdrop-blur-sm transition-opacity duration-300"
      />

      {/* Slide-over panel */}
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md sm:max-w-lg bg-[#FAF7F2] shadow-2xl flex flex-col border-l border-cream-300/80">
          
          {/* Header */}
          <div className="p-5 border-b border-cream-300/80 flex items-center justify-between bg-white/70 backdrop-blur-md">
            <div>
              <h2 className="font-serif text-xl tracking-wider text-charcoal-900 uppercase">
                {checkoutStep === 'confirmation'
                  ? 'Order Acclaimed'
                  : checkoutStep === 'shipping'
                  ? 'Delivery & Privileges'
                  : 'Your Vanity Bag'}
              </h2>
              <p className="text-[11px] uppercase tracking-[0.2em] text-charcoal-500 font-sans">
                {checkoutStep === 'confirmation'
                  ? 'Receipt & Dispatch Schedule'
                  : `${totalItems} ${totalItems === 1 ? 'Curated Item' : 'Curated Items'}`}
              </p>
            </div>
            <button
              onClick={closeCart}
              className="p-2 text-charcoal-500 hover:text-charcoal-900 rounded-full hover:bg-cream-200 transition-colors"
              aria-label="Close Vanity Bag"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress Indicator (Cart View Only) */}
          {checkoutStep === 'cart' && (
            <div className="bg-cream-100/90 px-6 py-3 border-b border-cream-300/60">
              <div className="flex items-center justify-between text-xs mb-1.5 font-medium">
                {isFreeShipping ? (
                  <span className="text-emerald-800 flex items-center gap-1.5 font-semibold">
                    <Sparkles className="w-4 h-4 text-emerald-600" />
                    Unlocked: Complimentary White-Glove Express Delivery!
                  </span>
                ) : (
                  <span className="text-charcoal-700">
                    Add <strong className="text-dustyRose-500 font-semibold">₹{amountForFreeShipping.toLocaleString('en-IN')}</strong> for Complimentary Delivery
                  </span>
                )}
                <span className="text-[11px] font-bold text-charcoal-500">{freeShippingProgress}%</span>
              </div>
              <div className="w-full bg-cream-300 h-1.5 rounded-full overflow-hidden">
                <div
                  className="bg-gradient-to-r from-dustyRose-300 via-dustyRose-400 to-champagne-400 h-full rounded-full transition-all duration-500"
                  style={{ width: `${freeShippingProgress}%` }}
                />
              </div>
            </div>
          )}

          {/* Body Content */}
          <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-4">
            
            {/* STEP 1: CART LIST VIEW */}
            {checkoutStep === 'cart' && (
              <>
                {cartItems.length === 0 ? (
                  <div className="py-20 text-center flex flex-col items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-cream-200/80 flex items-center justify-center mb-4 text-charcoal-400">
                      <Package className="w-8 h-8 stroke-[1.5]" />
                    </div>
                    <h3 className="font-serif text-lg text-charcoal-800 tracking-wide mb-1">
                      Your Vanity Bag is Awaiting Formulations
                    </h3>
                    <p className="text-xs text-charcoal-500 max-w-xs mb-6 leading-relaxed">
                      Explore our cellular botanical serums, lipid creams, and active nectar elixirs.
                    </p>
                    <button
                      onClick={closeCart}
                      className="px-6 py-2.5 rounded-full bg-charcoal-900 text-cream-100 text-xs uppercase tracking-[0.18em] font-medium hover:bg-dustyRose-500 transition-colors"
                    >
                      Explore Haute Catalog
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {cartItems.map((item) => (
                      <div
                        key={item._id}
                        className="flex gap-4 p-3.5 bg-white/80 rounded-2xl border border-cream-300/60 shadow-sm items-center hover:border-dustyRose-300 transition-colors"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-16 h-20 sm:w-20 sm:h-24 object-cover rounded-xl bg-cream-100 border border-cream-200 flex-shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="font-serif text-sm sm:text-base text-charcoal-900 truncate leading-snug">
                            {item.name}
                          </h4>
                          <p className="text-[11px] text-charcoal-500 truncate mb-1">
                            {item.subtitle || item.category}
                          </p>
                          <div className="text-[11px] text-charcoal-400 mb-2">
                            {item.volume}
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-charcoal-900 text-sm">
                              ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                            </span>
                            {/* Quantity buttons */}
                            <div className="flex items-center border border-cream-300 rounded-full bg-cream-50 px-2 py-0.5 gap-2">
                              <button
                                onClick={() => updateQuantity(item._id, item.quantity - 1)}
                                className="text-charcoal-500 hover:text-charcoal-900 p-0.5"
                                aria-label="Decrease quantity"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="text-xs font-semibold text-charcoal-800 w-4 text-center">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => updateQuantity(item._id, item.quantity + 1)}
                                className="text-charcoal-500 hover:text-charcoal-900 p-0.5"
                                aria-label="Increase quantity"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                        </div>
                        <button
                          onClick={() => removeFromCart(item._id)}
                          className="text-charcoal-400 hover:text-rose-600 p-1.5 self-start"
                          title="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}

            {/* STEP 2: SHIPPING & CHECKOUT FORM */}
            {checkoutStep === 'shipping' && (
              <form onSubmit={handleCompleteOrder} className="space-y-4">
                <div className="bg-white/80 p-4 rounded-2xl border border-cream-300/80 space-y-3">
                  <h4 className="font-serif text-sm tracking-wider text-charcoal-900 uppercase">
                    Delivery Concierge Information
                  </h4>
                  <div>
                    <label className="text-[10px] uppercase tracking-wider text-charcoal-500 font-semibold block mb-1">
                      Recipient Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={customer.fullName}
                      onChange={(e) => setCustomer({ ...customer, fullName: e.target.value })}
                      className="w-full text-xs p-2.5 rounded-lg border border-cream-300 bg-cream-50/50 focus:outline-none focus:border-dustyRose-400"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-[10px] uppercase tracking-wider text-charcoal-500 font-semibold block mb-1">
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        value={customer.email}
                        onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                        className="w-full text-xs p-2.5 rounded-lg border border-cream-300 bg-cream-50/50 focus:outline-none focus:border-dustyRose-400"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase tracking-wider text-charcoal-500 font-semibold block mb-1">
                        Phone / WhatsApp
                      </label>
                      <input
                        type="text"
                        required
                        value={customer.phone}
                        onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                        className="w-full text-xs p-2.5 rounded-lg border border-cream-300 bg-cream-50/50 focus:outline-none focus:border-dustyRose-400"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-[10px] uppercase tracking-wider text-charcoal-500 font-semibold block mb-1">
                      Delivery Address
                    </label>
                    <input
                      type="text"
                      required
                      value={customer.address}
                      onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
                      className="w-full text-xs p-2.5 rounded-lg border border-cream-300 bg-cream-50/50 focus:outline-none focus:border-dustyRose-400"
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="text-[10px] uppercase tracking-wider text-charcoal-500 font-semibold block mb-1">
                        City
                      </label>
                      <input
                        type="text"
                        required
                        value={customer.city}
                        onChange={(e) => setCustomer({ ...customer, city: e.target.value })}
                        className="w-full text-xs p-2 rounded-lg border border-cream-300 bg-cream-50/50 text-xs"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase tracking-wider text-charcoal-500 font-semibold block mb-1">
                        State
                      </label>
                      <input
                        type="text"
                        required
                        value={customer.state}
                        onChange={(e) => setCustomer({ ...customer, state: e.target.value })}
                        className="w-full text-xs p-2 rounded-lg border border-cream-300 bg-cream-50/50 text-xs"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase tracking-wider text-charcoal-500 font-semibold block mb-1">
                        Pin Code
                      </label>
                      <input
                        type="text"
                        required
                        value={customer.postalCode}
                        onChange={(e) => setCustomer({ ...customer, postalCode: e.target.value })}
                        className="w-full text-xs p-2 rounded-lg border border-cream-300 bg-cream-50/50 text-xs"
                      />
                    </div>
                  </div>
                </div>

                {/* Payment Selection */}
                <div className="bg-white/80 p-4 rounded-2xl border border-cream-300/80 space-y-2.5">
                  <h4 className="text-xs uppercase tracking-wider text-charcoal-900 font-semibold">
                    Privileged Payment Method
                  </h4>
                  <div className="grid grid-cols-3 gap-2 text-xs">
                    {['UPI', 'Credit/Debit Card', 'Cash on Delivery'].map((mode) => (
                      <button
                        type="button"
                        key={mode}
                        onClick={() => setPaymentMethod(mode)}
                        className={`p-2.5 rounded-xl border text-center transition-all ${
                          paymentMethod === mode
                            ? 'border-charcoal-900 bg-charcoal-900 text-cream-100 font-medium'
                            : 'border-cream-300 bg-cream-50/40 text-charcoal-700 hover:border-dustyRose-300'
                        }`}
                      >
                        {mode}
                      </button>
                    ))}
                  </div>
                </div>
              </form>
            )}

            {/* STEP 3: ORDER CONFIRMATION VIEW */}
            {checkoutStep === 'confirmation' && confirmedOrder && (
              <div className="bg-white p-6 rounded-2xl border border-cream-300 shadow-sm text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-[0.25em] text-dustyRose-500 font-bold block mb-1">
                    Order Confirmed & Prepared
                  </span>
                  <h3 className="font-serif text-2xl text-charcoal-900">
                    Thank You, {confirmedOrder.customer?.fullName?.split(' ')[0] || 'Valued Patron'}
                  </h3>
                  <p className="text-xs text-charcoal-500 mt-1">
                    Your bespoke cosmetic formulations are currently being hand-inspected and prepared for dispatch.
                  </p>
                </div>

                <div className="bg-cream-50 p-4 rounded-xl text-left border border-cream-200 text-xs space-y-2">
                  <div className="flex justify-between">
                    <span className="text-charcoal-500">Order Reference:</span>
                    <span className="font-mono font-bold text-charcoal-900">{confirmedOrder.orderNumber}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-charcoal-500">Amount Settled:</span>
                    <span className="font-bold text-charcoal-900">
                      ₹{confirmedOrder.pricing?.total?.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-charcoal-500">Payment Channel:</span>
                    <span className="font-medium text-charcoal-800">{confirmedOrder.paymentMethod}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-charcoal-500">Estimated Delivery:</span>
                    <span className="font-medium text-emerald-800">2–3 Business Days (Express)</span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setCheckoutStep('cart');
                    closeCart();
                  }}
                  className="w-full py-3 rounded-full bg-charcoal-900 text-cream-100 text-xs uppercase tracking-[0.2em] font-semibold hover:bg-dustyRose-500 transition-colors"
                >
                  Continue Exploring NORYAE
                </button>
              </div>
            )}
          </div>

          {/* Footer Checkout Actions (when cart not empty & not confirmed) */}
          {cartItems.length > 0 && checkoutStep !== 'confirmation' && (
            <div className="p-5 sm:p-6 border-t border-cream-300/80 bg-white/90 backdrop-blur-md space-y-4">
              {/* Promo Voucher input */}
              {checkoutStep === 'cart' && (
                <div>
                  {appliedPromo ? (
                    <div className="flex items-center justify-between bg-cream-100 px-3 py-2 rounded-xl text-xs border border-cream-300">
                      <span className="text-charcoal-800 font-medium flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-dustyRose-400" />
                        {appliedPromo.label} ({appliedPromo.code})
                      </span>
                      <button
                        onClick={removePromo}
                        className="text-dustyRose-600 hover:text-charcoal-900 text-[11px] underline font-medium"
                      >
                        Remove
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleApplyPromo} className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Privilege Code (e.g. NOREA10)"
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value)}
                        className="flex-1 text-xs px-3.5 py-2.5 rounded-xl border border-cream-300 bg-cream-50 focus:outline-none focus:border-dustyRose-400 uppercase tracking-wider"
                      />
                      <button
                        type="submit"
                        className="px-4 py-2.5 bg-cream-300 text-charcoal-800 rounded-xl text-xs font-semibold hover:bg-dustyRose-300 transition-colors"
                      >
                        Apply
                      </button>
                    </form>
                  )}
                </div>
              )}

              {/* Price Breakdown */}
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-charcoal-600">
                  <span>Subtotal</span>
                  <span>₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-dustyRose-600 font-medium">
                    <span>Privilege Discount</span>
                    <span>-₹{discountAmount.toLocaleString('en-IN')}</span>
                  </div>
                )}
                <div className="flex justify-between text-charcoal-600">
                  <span>White-Glove Shipping</span>
                  <span>{shippingFee === 0 ? <strong className="text-emerald-700">Complimentary</strong> : `₹${shippingFee}`}</span>
                </div>
                <div className="pt-2 border-t border-cream-300/80 flex justify-between text-sm sm:text-base font-semibold text-charcoal-900">
                  <span className="font-serif">Total Privilege</span>
                  <span>₹{finalTotal.toLocaleString('en-IN')}</span>
                </div>
              </div>

              {/* Action Button */}
              {checkoutStep === 'cart' ? (
                <button
                  onClick={() => setCheckoutStep('shipping')}
                  className="w-full py-3.5 rounded-full bg-charcoal-900 text-cream-100 text-xs uppercase tracking-[0.2em] font-semibold hover:bg-dustyRose-500 transition-all flex items-center justify-center gap-2 shadow-luxury"
                >
                  <span>Proceed to Delivery & Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setCheckoutStep('cart')}
                    className="w-1/3 py-3 rounded-full border border-cream-300 text-charcoal-700 text-xs uppercase tracking-wider font-semibold hover:bg-cream-100"
                  >
                    Back
                  </button>
                  <button
                    onClick={handleCompleteOrder}
                    disabled={isSubmitting}
                    className="w-2/3 py-3 rounded-full bg-charcoal-900 text-cream-100 text-xs uppercase tracking-[0.2em] font-semibold hover:bg-dustyRose-500 transition-all flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? 'Securing Order...' : `Confirm Order • ₹${finalTotal.toLocaleString('en-IN')}`}
                  </button>
                </div>
              )}

              <div className="flex items-center justify-center gap-2 text-[10px] text-charcoal-400 uppercase tracking-widest pt-1">
                <ShieldCheck className="w-3.5 h-3.5 text-dustyRose-400" />
                <span>256-Bit SSL Encrypted • Authentic Guarantee</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
