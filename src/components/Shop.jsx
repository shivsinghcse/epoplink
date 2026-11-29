import React, { useState, useEffect, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Filter, Grid, List, Star, Heart, ShoppingCart, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import 'animate.css';

const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { addToCart, addToWishlist, isInWishlist } = useCart();
  const [viewMode, setViewMode] = useState('grid');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceRange, setPriceRange] = useState([0, 50000]);
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState('featured');
  const [addedId, setAddedId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { id: 'all', name: 'All Products' },
    { id: 'electronics', name: 'Electronics' },
    { id: 'fashion', name: 'Fashion' },
    { id: 'home', name: 'Home & Living' },
    { id: 'beauty', name: 'Beauty' }
  ];

  const products = [
    { id: 1, name: 'Wireless Bluetooth Headphones', brand: 'SoundMax', price: 4999, originalPrice: 8999, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=600&fit=crop', rating: 4.5, reviews: 234, category: 'electronics', badge: 'Sale' },
    { id: 2, name: 'Premium Cotton T-Shirt', brand: 'EcoWear', price: 1299, originalPrice: 2499, image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=600&fit=crop', rating: 4.8, reviews: 189, category: 'fashion', badge: 'New' },
    { id: 3, name: 'Smart Watch Series 5', brand: 'FitTech', price: 15999, originalPrice: 21999, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=600&fit=crop', rating: 4.6, reviews: 567, category: 'electronics', badge: null },
    { id: 4, name: 'Ergonomic Office Chair', brand: 'ComfortPro', price: 12999, originalPrice: 18999, image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&h=600&fit=crop', rating: 4.7, reviews: 412, category: 'home', badge: 'Best Seller' }
  ];

  // FIXED: Read ?category= and ?search= from URL (from Home + Navbar search)
  useEffect(() => {
    const catFromUrl = searchParams.get('category');
    const searchFromUrl = searchParams.get('search');
    if (catFromUrl && categories.some(c => c.id === catFromUrl)) {
      setSelectedCategory(catFromUrl);
    } else if (catFromUrl) {
      setSelectedCategory('all');
    }
    setSearchQuery(searchFromUrl || '');
  }, [searchParams]);

  const handleCategoryChange = (catId) => {
    setSelectedCategory(catId);
    // Keep URL in sync so refresh / share works
    if (catId === 'all') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', catId);
    }
    setSearchParams(searchParams, { replace: true });
  };

  // FIXED: Filter + Sort - sort was dead before, now it works. [...products] copy so we don't mutate.
  const filteredProducts = useMemo(() => {
    const filtered = products.filter(p => {
      const categoryMatch = selectedCategory === 'all' || p.category === selectedCategory;
      const priceMatch = p.price >= priceRange[0] && p.price <= priceRange[1];
      const searchMatch = !searchQuery || p.name.toLowerCase().includes(searchQuery.toLowerCase()) || (p.brand || '').toLowerCase().includes(searchQuery.toLowerCase());
      return categoryMatch && priceMatch && searchMatch;
    });

    const sorted = [...filtered];
    if (sortBy === 'price-low') sorted.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-high') sorted.sort((a, b) => b.price - a.price);
    if (sortBy === 'rating') sorted.sort((a, b) => b.rating - a.rating);
    // featured = original order
    return sorted;
  }, [products, selectedCategory, priceRange, searchQuery, sortBy]);

  const handleAddToCart = (product) => {
    addToCart(product, 1); // REAL
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 1500);
  };

  const handleWishlist = (e, product) => {
    e.preventDefault(); // FIXED: was inside <Link>, click would navigate to product page
    e.stopPropagation();
    addToWishlist(product);
  };

  const clearFilters = () => {
    setSelectedCategory('all');
    setPriceRange([0, 50000]);
    setSearchQuery('');
    setSortBy('featured');
    setSearchParams({}, { replace: true });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Shop All Products</h1>
          <p className="text-gray-600">Discover premium products curated just for you</p>
          {searchQuery && (
            <p className="mt-2 text-sm text-gray-600">
              Showing results for <span className="font-semibold text-indigo-600">“{searchQuery}”</span>{' '}
              <button onClick={clearFilters} className="text-indigo-600 underline ml-2">Clear</button>
            </p>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 sticky top-24">
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Filter className="w-5 h-5" /> Filters
              </h3>
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-gray-900 mb-3">Category</h4>
                <div className="space-y-2">
                  {categories.map(cat => (
                    <button key={cat.id} onClick={() => handleCategoryChange(cat.id)} className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors duration-200 ${selectedCategory === cat.id ? 'bg-indigo-50 text-indigo-600 font-semibold' : 'text-gray-700 hover:bg-gray-100'}`}>
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-gray-900 mb-3">Price Range</h4>
                <div className="text-sm text-gray-600 mb-2">₹{priceRange[0].toLocaleString()} - ₹{priceRange[1].toLocaleString()}</div>
                <input type="range" min="0" max="50000" step="1000" value={priceRange[1]} onChange={(e) => setPriceRange([0, parseInt(e.target.value)])} className="w-full" />
              </div>
              <button onClick={clearFilters} className="mt-6 w-full py-2 text-sm font-semibold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 rounded-lg transition-colors">
                Clear All Filters
              </button>
            </div>
          </aside>

          <div className="flex-1">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6 flex items-center justify-between flex-wrap gap-4">
              <div className="text-sm text-gray-600">
                Showing <span className="font-semibold text-gray-900">{filteredProducts.length}</span> products
              </div>
              <div className="flex items-center gap-3">
                <button onClick={() => setShowFilters(!showFilters)} className="lg:hidden flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-medium transition-colors duration-200">
                  <Filter className="w-4 h-4" /> Filters
                </button>
                <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="px-4 py-2 bg-gray-100 border-0 rounded-lg text-sm font-medium focus:ring-2 focus:ring-indigo-500">
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
                <div className="hidden sm:flex items-center gap-1 bg-gray-100 rounded-lg p-1">
                  <button onClick={() => setViewMode('grid')} className={`p-2 rounded transition-colors duration-200 ${viewMode === 'grid' ? 'bg-white shadow-sm' : 'text-gray-500'}`}>
                    <Grid className="w-4 h-4" />
                  </button>
                  <button onClick={() => setViewMode('list')} className={`p-2 rounded transition-colors duration-200 ${viewMode === 'list' ? 'bg-white shadow-sm' : 'text-gray-500'}`}>
                    <List className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {showFilters && (
              <div className="lg:hidden bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6 animate__animated animate__fadeIn">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-gray-900">Filters</h3>
                  <button onClick={() => setShowFilters(false)}><X className="w-5 h-5 text-gray-500" /></button>
                </div>
                <div className="space-y-2">
                  {categories.map(cat => (
                    <button key={cat.id} onClick={() => { handleCategoryChange(cat.id); setShowFilters(false); }} className={`w-full text-left px-3 py-2 rounded-lg text-sm ${selectedCategory === cat.id ? 'bg-indigo-50 text-indigo-600 font-semibold' : 'text-gray-700 hover:bg-gray-100'}`}>
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'}`}>
              {filteredProducts.map((product, index) => (
                <div key={product.id} className={`bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 hover:scale-[1.02] animate__animated animate__fadeInUp ${viewMode === 'list' ? 'flex' : ''}`} style={{ animationDelay: `${index * 50}ms` }}>
                  <div className={`relative bg-gray-100 overflow-hidden group ${viewMode === 'list' ? 'w-48 flex-shrink-0' : 'aspect-square'}`}>
                    <Link to={`/product/${product.id}`} className="block w-full h-full">
                      <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    </Link>
                    {product.badge && (
                      <span className="absolute top-3 left-3 bg-indigo-600 text-white px-3 py-1 rounded-full text-xs font-bold">{product.badge}</span>
                    )}
                    <button onClick={(e) => handleWishlist(e, product)} className="absolute top-3 right-3 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white hover:scale-110 transition-all duration-200" aria-label="Add to wishlist">
                      <Heart className={`w-5 h-5 ${isInWishlist(product.id) ? 'fill-red-500 text-red-500' : 'text-gray-700'}`} />
                    </button>
                  </div>

                  <div className="p-4 flex-1">
                    <Link to={`/product/${product.id}`}>
                      <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 hover:text-indigo-600 transition-colors duration-200">{product.name}</h3>
                    </Link>
                    <div className="flex items-center gap-2 mb-3">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                        <span className="text-sm font-semibold text-gray-900">{product.rating}</span>
                      </div>
                      <span className="text-sm text-gray-500">({product.reviews})</span>
                    </div>
                    <div className="flex items-baseline gap-2 mb-4">
                      <span className="text-2xl font-bold text-gray-900">₹{product.price.toLocaleString()}</span>
                      {product.originalPrice && (
                        <span className="text-sm text-gray-400 line-through">₹{product.originalPrice.toLocaleString()}</span>
                      )}
                    </div>
                    <button onClick={() => handleAddToCart(product)} className={`w-full flex items-center justify-center gap-2 py-2.5 font-semibold rounded-lg transition-all duration-200 hover:scale-105 ${addedId === product.id ? 'bg-green-600 text-white' : 'bg-indigo-600 hover:bg-indigo-700 text-white'}`}>
                      <ShoppingCart className="w-4 h-4" />
                      {addedId === product.id ? 'Added ✓' : 'Add to Cart'}
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="text-center py-20">
                <ShoppingCart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">No products found</h3>
                <p className="text-gray-600 mb-4">Try adjusting your filters</p>
                <button onClick={clearFilters} className="px-6 py-2 bg-indigo-600 text-white font-semibold rounded-lg">Clear Filters</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shop;