import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>');
  return ctx;
};

export const CartProvider = ({ children }) => {
  // Load from localStorage so cart/wishlist survive refresh
  const [cartItems, setCartItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem('poplink-cart')) || []; } catch { return []; }
  });
  const [wishlistItems, setWishlistItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem('poplink-wishlist')) || []; } catch { return []; }
  });

  useEffect(() => {
    localStorage.setItem('poplink-cart', JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem('poplink-wishlist', JSON.stringify(wishlistItems));
  }, [wishlistItems]);

  // ---------- CART ----------
  const addToCart = (product, qty = 1) => {
    setCartItems(prev => {
      const existing = prev.find(i => i.id === product.id);
      if (existing) {
        return prev.map(i => i.id === product.id ? { ...i, quantity: i.quantity + qty } : i);
      }
      return [...prev, { ...product, quantity: qty }];
    });
  };

  const updateQuantity = (id, newQty) => {
    setCartItems(prev => prev.map(i => i.id === id ? { ...i, quantity: newQty } : i));
  };

  const removeFromCart = (id) => {
    setCartItems(prev => prev.filter(i => i.id !== id));
  };

  const clearCart = () => setCartItems([]);

  // ---------- WISHLIST — FIXED ----------
  // FIX 3: Toggle — if already there, REMOVE. If not there, ADD.
  // Before: always ADD, so 2nd click did nothing / duplicated
  const addToWishlist = (product) => {
    setWishlistItems(prev => {
      const exists = prev.find(i => i.id === product.id);
      if (exists) {
        return prev.filter(i => i.id !== product.id); // 2nd click = remove
      }
      return [...prev, { ...product, inStock: product.inStock !== false }];
    });
  };

  const removeFromWishlist = (id) => {
    setWishlistItems(prev => prev.filter(i => i.id !== id));
  };

  // FIX 2: Clear All was missing / wrong name — now it really exists
  const clearWishlist = () => {
    setWishlistItems([]);
  };

  const isInWishlist = (id) => wishlistItems.some(i => i.id === id);
  const isInCart = (id) => cartItems.some(i => i.id === id);

  const cartCount = cartItems.reduce((sum, i) => sum + i.quantity, 0);
  // FIX 1: Expose wishlistCount — Layout needs this for badge
  const wishlistCount = wishlistItems.length;
  const subtotal = cartItems.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return (
    <CartContext.Provider value={{
      cartItems, addToCart, updateQuantity, removeFromCart, clearCart, cartCount, subtotal,
      wishlistItems, addToWishlist, removeFromWishlist, clearWishlist, isInWishlist, isInCart, wishlistCount,
    }}>
      {children}
    </CartContext.Provider>
  );
};