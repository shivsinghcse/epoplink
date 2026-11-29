import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Heart,
  ShoppingCart,
  Star,
  Share2,
  ArrowRight,
  ShoppingBag,
  X
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import 'animate.css';

const Wishlist = () => {
  // FIXED: Real wishlist from Context — no more 4 hardcoded items
  // Before: Wishlist always showed Headphones + Watch + Backpack + Chair,
  // even if you hearted a T-Shirt on Home
  const { wishlistItems, removeFromWishlist, clearWishlist, addToCart } = useCart();
  const [movedId, setMovedId] = useState(null);
  const [sharedId, setSharedId] = useState(null);

  const handleRemoveFromWishlist = (productId) => {
    removeFromWishlist(productId); // REAL — updates Navbar badge too
  };

  const handleMoveToCart = (product) => {
    addToCart(product, 1); // REAL — was only console.log before
    removeFromWishlist(product.id); // Move = add + remove, not copy
    setMovedId(product.id);
    setTimeout(() => setMovedId(null), 1500);
  };

  const handleMoveAllToCart = () => {
    const inStockItems = wishlistItems.filter(item => item.inStock !== false);
    inStockItems.forEach(item => addToCart(item, 1));
    inStockItems.forEach(item => removeFromWishlist(item.id));
  };

  const handleClearWishlist = () => {
    clearWishlist(); // REAL — was only setWishlistItems([]) locally
  };

  const handleShare = async (product) => {
    const url = `${window.location.origin}/product/${product.id}`;
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      // Clipboard blocked — fallback: still show feedback
    }
    setSharedId(product.id);
    setTimeout(() => setSharedId(null), 1500);
  };

  // FIXED: Products from Home/Shop don't have inStock / discount fields
  // So default inStock = true, discount = calculated from originalPrice
  const getInStock = (item) => item.inStock !== false;
  const getDiscount = (item) => {
    if (item.discount) return item.discount;
    if (item.originalPrice && item.originalPrice > item.price) {
      return Math.round(((item.originalPrice - item.price) / item.originalPrice) * 100);
    }
    return 0;
  };

  const totalValue = wishlistItems.reduce((sum, item) => sum + item.price, 0);
  const totalSavings = wishlistItems.reduce((sum, item) => sum + ((item.originalPrice || item.price) - item.price), 0);
  const inStockCount = wishlistItems.filter(getInStock).length;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center gap-3 mb-2">
            <Heart className="w-8 h-8 text-red-500 fill-red-500" />
            <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900">
              My Wishlist
            </h1>
          </div>
          <p className="text-gray-600">
            {wishlistItems.length} {wishlistItems.length === 1 ? 'item' : 'items'} saved for later
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {wishlistItems.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-12 text-center animate__animated animate__fadeIn">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Heart className="w-12 h-12 text-gray-300" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              Your wishlist is empty
            </h2>
            <p className="text-gray-600 mb-8 max-w-md mx-auto">
              Save items you love to your wishlist. Review them anytime and move them to your cart when you're ready.
            </p>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg transition-all duration-200 hover:scale-105 hover:shadow-lg"
            >
              <ShoppingBag className="w-5 h-5" />
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 flex items-center justify-between flex-wrap gap-4">
                <div className="text-sm text-gray-600">
                  <span className="font-semibold text-gray-900">{inStockCount}</span> of{' '}
                  <span className="font-semibold text-gray-900">{wishlistItems.length}</span> items in stock
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={handleMoveAllToCart}
                    disabled={inStockCount === 0}
                    className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-lg transition-colors duration-200 disabled:bg-gray-300 disabled:cursor-not-allowed"
                  >
                    Add All to Cart
                  </button>
                  <button
                    onClick={handleClearWishlist}
                    className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-semibold rounded-lg transition-colors duration-200"
                  >
                    Clear All
                  </button>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                {wishlistItems.map((item, index) => {
                  const inStock = getInStock(item);
                  const discount = getDiscount(item);
                  return (
                    <div
                      key={item.id}
                      className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 animate__animated animate__fadeInUp"
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      <div className="relative aspect-square bg-gray-100 overflow-hidden group">
                        <Link to={`/product/${item.id}`}>
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          />
                        </Link>

                        <div className="absolute top-3 left-3 flex flex-col gap-2">
                          {discount > 0 && (
                            <span className="px-3 py-1 bg-green-500 text-white text-xs font-bold rounded-full">
                              {discount}% OFF
                            </span>
                          )}
                          {!inStock && (
                            <span className="px-3 py-1 bg-gray-900 text-white text-xs font-bold rounded-full">
                              Out of Stock
                            </span>
                          )}
                        </div>

                        <button
                          onClick={() => handleRemoveFromWishlist(item.id)}
                          className="absolute top-3 right-3 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white hover:scale-110 transition-all duration-200 shadow-md"
                          aria-label={`Remove ${item.name} from wishlist`}
                        >
                          <X className="w-5 h-5 text-gray-700" />
                        </button>
                      </div>

                      <div className="p-5">
                        <div className="text-xs font-semibold text-indigo-600 uppercase tracking-wide mb-1">
                          {item.brand}
                        </div>
                        <Link
                          to={`/product/${item.id}`}
                          className="text-base font-bold text-gray-900 hover:text-indigo-600 line-clamp-2 mb-2 block min-h-"
                        >
                          {item.name}
                        </Link>

                        {item.rating && (
                          <div className="flex items-center gap-2 mb-3">
                            <div className="flex items-center gap-1">
                              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                              <span className="text-sm font-semibold text-gray-900">{item.rating}</span>
                            </div>
                            <span className="text-sm text-gray-500">({item.reviews || 0})</span>
                          </div>
                        )}

                        <div className="flex items-baseline gap-2 mb-4">
                          <span className="text-2xl font-extrabold text-gray-900">
                            ₹{item.price.toLocaleString()}
                          </span>
                          {item.originalPrice && (
                            <span className="text-sm text-gray-400 line-through">
                              ₹{item.originalPrice.toLocaleString()}
                            </span>
                          )}
                        </div>

                        <div className="flex gap-2">
                          <button
                            onClick={() => handleMoveToCart(item)}
                            disabled={!inStock}
                            className={`flex-1 flex items-center justify-center gap-2 py-2.5 font-semibold rounded-lg transition-all duration-200 disabled:bg-gray-300 disabled:cursor-not-allowed hover:scale-105 ${movedId === item.id ? 'bg-green-600 text-white' : 'bg-indigo-600 hover:bg-indigo-700 text-white'}`}
                          >
                            <ShoppingCart className="w-4 h-4" />
                            {movedId === item.id ? 'Added ✓' : inStock ? 'Add to Cart' : 'Out of Stock'}
                          </button>
                          <button
                            onClick={() => handleShare(item)}
                            title={sharedId === item.id ? 'Link copied!' : 'Copy product link'}
                            className="p-2.5 border-2 border-gray-300 hover:border-gray-400 text-gray-600 rounded-lg transition-all duration-200 hover:scale-105"
                          >
                            <Share2 className="w-5 h-5" />
                          </button>
                        </div>
                        {sharedId === item.id && (
                          <p className="mt-2 text-xs text-green-600 font-medium">✓ Link copied to clipboard</p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 sticky top-24 animate__animated animate__fadeInRight">
                <h2 className="text-xl font-bold text-gray-900 mb-6">Wishlist Summary</h2>

                <div className="space-y-4 mb-6 pb-6 border-b border-gray-200">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Total Items</span>
                    <span className="font-semibold text-gray-900">{wishlistItems.length}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">In Stock</span>
                    <span className="font-semibold text-green-600">{inStockCount}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Out of Stock</span>
                    <span className="font-semibold text-red-600">
                      {wishlistItems.length - inStockCount}
                    </span>
                  </div>
                </div>

                <div className="space-y-3 mb-6">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Value</span>
                    <span className="text-2xl font-extrabold text-gray-900">
                      ₹{totalValue.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Total Savings</span>
                    <span className="font-semibold text-green-600">
                      ₹{totalSavings.toLocaleString()}
                    </span>
                  </div>
                </div>

                <button
                  onClick={handleMoveAllToCart}
                  disabled={inStockCount === 0}
                  className="w-full flex items-center justify-center gap-2 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg transition-all duration-200 disabled:bg-gray-300 disabled:cursor-not-allowed hover:scale-105 hover:shadow-lg mb-3"
                >
                  <ShoppingCart className="w-5 h-5" />
                  Add All to Cart
                </button>

                <Link
                  to="/shop"
                  className="w-full flex items-center justify-center gap-2 py-4 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-lg transition-all duration-200"
                >
                  Continue Shopping
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Wishlist;