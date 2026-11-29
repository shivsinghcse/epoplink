import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Trash2,
  Minus,
  Plus,
  ShoppingBag,
  ArrowRight,
  Tag,
  Truck,
  Shield,
  ChevronRight,
  X
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import 'animate.css';

const Cart = () => {
  // FIXED: Real cart from Context — no more 3 hardcoded items
  // Before: Cart always showed Headphones + Watch + Backpack, even if you added a T-Shirt
  const { cartItems, updateQuantity, removeFromCart, clearCart } = useCart();

  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState('');
  const navigate = useNavigate();

  // FIXED: Now updates Context -> updates badge in Navbar + total here
  // updateQuantity(id, newQty) — matches CartContext
  const handleUpdateQuantity = (id, currentQty, delta) => {
    const item = cartItems.find(i => i.id === id);
    const max = item?.stock || 99;
    const newQty = currentQty + delta;
    if (newQty >= 1 && newQty <= max) {
      updateQuantity(id, newQty);
    }
  };

  const handleRemove = (id) => {
    removeFromCart(id);
  };

  const handleApplyPromo = () => {
    if (!promoCode.trim()) {
      setPromoError('Please enter a promo code');
      return;
    }
    if (promoCode.trim().toUpperCase() === 'SAVE10') {
      setPromoApplied(true);
      setPromoError('');
    } else {
      setPromoError('Invalid promo code. Try SAVE10');
      setPromoApplied(false);
    }
  };

  const handleRemovePromo = () => {
    setPromoApplied(false);
    setPromoCode('');
    setPromoError('');
  };

  const handleCheckout = () => {
    // No console.log — real navigation. Checkout will read same Context.
    navigate('/checkout');
  };

  // FIXED: Calculations — promo was double-counted before
  // Before: discount = savings + promoDiscount, but total = subtotal - promoDiscount + shipping
  // So UI showed a bigger discount than actually applied. Now separated:
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const originalTotal = cartItems.reduce((sum, item) => sum + (item.originalPrice || item.price) * item.quantity, 0);
  const savings = Math.max(0, originalTotal - subtotal); // sale savings — info only, already in price
  const promoDiscount = promoApplied ? Math.round(subtotal * 0.1) : 0; // only real discount
  const discount = promoDiscount; // FIXED: don't add savings here
  const shipping = subtotal - promoDiscount >= 999 || subtotal === 0 ? 0 : 99;
  const total = subtotal - promoDiscount + shipping;
  const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  // Empty cart state — now this actually shows when you remove everything / fresh cart
  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="text-center animate__animated animate__fadeIn">
          <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingBag className="w-12 h-12 text-gray-400" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-3">
            Your cart is empty
          </h2>
          <p className="text-gray-600 mb-8">
            Looks like you haven't added anything to your cart yet
          </p>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105"
          >
            Start Shopping
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Shopping Cart</h1>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Link to="/" className="hover:text-indigo-600">Home</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900 font-medium">Cart ({itemCount} items)</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex justify-end">
              <button onClick={clearCart} className="text-sm text-red-600 hover:text-red-700 font-semibold">
                Clear all
              </button>
            </div>

            {cartItems.map((item, index) => {
              const max = item.stock || 99;
              const lineTotal = item.price * item.quantity;
              return (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl shadow-sm border border-gray-200 p-4 sm:p-6 animate__animated animate__fadeInUp"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex gap-4">
                    <Link
                      to={`/product/${item.id}`}
                      className="w-24 h-24 sm:w-32 sm:h-32 bg-gray-100 rounded-xl overflow-hidden flex-shrink-0"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                      />
                    </Link>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4 mb-2">
                        <div className="flex-1">
                          <div className="text-xs font-semibold text-indigo-600 uppercase mb-1">
                            {item.brand}
                          </div>
                          <Link
                            to={`/product/${item.id}`}
                            className="text-base sm:text-lg font-bold text-gray-900 hover:text-indigo-600 line-clamp-2"
                          >
                            {item.name}
                          </Link>
                          {item.color && (
                            <div className="text-sm text-gray-600 mt-1">
                              Color: {item.color}
                            </div>
                          )}
                          <div className="text-sm font-semibold text-gray-900 mt-1">
                            Line total: ₹{lineTotal.toLocaleString()}
                          </div>
                        </div>
                        <button
                          onClick={() => handleRemove(item.id)}
                          className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all duration-200"
                          aria-label={`Remove ${item.name}`}
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between flex-wrap gap-3">
                        <div className="flex items-baseline gap-2">
                          <span className="text-xl sm:text-2xl font-extrabold text-gray-900">
                            ₹{item.price.toLocaleString()}
                          </span>
                          {item.originalPrice && (
                            <span className="text-sm text-gray-400 line-through">
                              ₹{item.originalPrice.toLocaleString()}
                            </span>
                          )}
                        </div>

                        <div className="flex items-center border border-gray-300 rounded-lg">
                          <button
                            onClick={() => handleUpdateQuantity(item.id, item.quantity, -1)}
                            disabled={item.quantity <= 1}
                            className="p-2 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors duration-200"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="px-4 py-2 text-center font-semibold min-w-">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => handleUpdateQuantity(item.id, item.quantity, 1)}
                            disabled={item.quantity >= max}
                            className="p-2 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors duration-200"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {item.quantity >= max && (
                        <div className="mt-2 text-xs text-orange-600 font-medium">
                          Only {max} left in stock
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 sticky top-24 animate__animated animate__fadeInRight">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h2>

              <div className="mb-6 pb-6 border-b border-gray-200">
                <label className="text-sm font-semibold text-gray-900 mb-2 block">
                  Promo Code
                </label>
                <div className="flex gap-2">
                  <div className="flex-1 relative">
                    <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      value={promoCode}
                      onChange={(e) => {
                        setPromoCode(e.target.value.toUpperCase());
                        setPromoError('');
                      }}
                      placeholder="Try SAVE10"
                      disabled={promoApplied}
                      className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:bg-gray-100 uppercase"
                    />
                  </div>
                  {promoApplied ? (
                    <button
                      onClick={handleRemovePromo}
                      className="px-4 py-2.5 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold rounded-lg transition-colors duration-200"
                      aria-label="Remove promo"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      onClick={handleApplyPromo}
                      className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg transition-colors duration-200"
                    >
                      Apply
                    </button>
                  )}
                </div>
                {promoError && <p className="mt-2 text-xs text-red-600">{promoError}</p>}
                {promoApplied && (
                  <p className="mt-2 text-xs text-green-600 font-medium">
                    ✓ Promo code applied - 10% off
                  </p>
                )}
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">
                    Subtotal ({itemCount} items)
                  </span>
                  <span className="font-semibold text-gray-900">
                    ₹{subtotal.toLocaleString()}
                  </span>
                </div>
                {savings > 0 && (
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Sale savings</span>
                    <span className="font-semibold text-green-600">
                      -₹{savings.toLocaleString()}
                    </span>
                  </div>
                )}
                {discount > 0 && (
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Promo Discount (SAVE10)</span>
                    <span className="font-semibold text-green-600">
                      -₹{discount.toLocaleString()}
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Shipping</span>
                  <span className="font-semibold text-gray-900">
                    {shipping === 0 ? (
                      <span className="text-green-600">FREE</span>
                    ) : (
                      `₹${shipping}`
                    )}
                  </span>
                </div>
                {shipping === 0 && (
                  <div className="flex items-center gap-2 text-xs text-green-600 bg-green-50 px-3 py-2 rounded-lg">
                    <Truck className="w-4 h-4" />
                    <span className="font-medium">Free shipping on orders over ₹999</span>
                  </div>
                )}
                <div className="pt-3 border-t border-gray-200">
                  <div className="flex justify-between items-baseline">
                    <span className="text-base font-bold text-gray-900">Total</span>
                    <span className="text-2xl font-extrabold text-gray-900">
                      ₹{total.toLocaleString()}
                    </span>
                  </div>
                  {savings > 0 && (
                    <div className="text-right text-sm text-green-600 font-medium mt-1">
                      You save ₹{savings.toLocaleString()} on sale
                    </div>
                  )}
                </div>
              </div>

              <button
                onClick={handleCheckout}
                className="w-full flex items-center justify-center gap-2 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105 mb-4"
              >
                Proceed to Checkout
                <ArrowRight className="w-5 h-5" />
              </button>

              <Link
                to="/shop"
                className="block text-center text-sm text-indigo-600 hover:text-indigo-700 font-semibold"
              >
                Continue Shopping
              </Link>

              <div className="mt-6 pt-6 border-t border-gray-200 space-y-3">
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <Shield className="w-5 h-5 text-green-600" />
                  <span>Secure checkout</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <Truck className="w-5 h-5 text-green-600" />
                  <span>Free returns within 30 days</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;