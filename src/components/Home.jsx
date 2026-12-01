import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Zap,
  Truck,
  Shield,
  RefreshCw,
  Star,
  ShoppingCart,
  Heart,
  Flame,
  ChevronRight,
  ChevronLeft,
  Sparkles
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import 'animate.css';

const heroSlides = [
  {
    title: 'Summer Sale is Live',
    subtitle: 'Up to 60% Off on Premium Products',
    cta: 'Shop Now',
    link: '/deals',
    image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1200&h=600&fit=crop',
    gradient: 'from-red-600 to-orange-500'
  },
  {
    title: 'New Arrivals',
    subtitle: 'Discover Latest Tech & Fashion',
    cta: 'Explore Collection',
    link: '/shop',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&h=600&fit=crop',
    gradient: 'from-indigo-600 to-violet-600'
  },
  {
    title: 'Free Shipping',
    subtitle: 'On Orders Above ₹999',
    cta: 'Start Shopping',
    link: '/shop',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&h=600&fit=crop',
    gradient: 'from-emerald-600 to-teal-600'
  }
];

const features = [
  { icon: Truck, title: 'Free Shipping', description: 'On orders over ₹999' },
  { icon: Shield, title: 'Secure Payment', description: '100% secure transactions' },
  { icon: RefreshCw, title: 'Easy Returns', description: '30-day return policy' },
  { icon: Zap, title: 'Fast Delivery', description: '2-4 day express shipping' }
];

const categories = [
  { name: 'Electronics', image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&h=400&fit=crop', count: '2.8K+', link: '/shop?category=electronics' },
  { name: 'Fashion', image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&h=400&fit=crop', count: '5.6K+', link: '/shop?category=fashion' },
  { name: 'Home & Living', image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop', count: '1.9K+', link: '/shop?category=home' },
  { name: 'Beauty', image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=400&fit=crop', count: '1.4K+', link: '/shop?category=beauty' }
];

const trendingProducts = [
  { id: 1, name: 'Wireless Earbuds Pro', brand: 'SoundMax', price: 2999, originalPrice: 5999, discount: 50, rating: 4.8, reviews: 2341, image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&h=400&fit=crop', badge: 'Best Seller' },
  { id: 2, name: 'Smart Fitness Watch', brand: 'FitTech', price: 4499, originalPrice: 8999, discount: 50, rating: 4.6, reviews: 1876, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop', badge: 'Hot Deal' },
  { id: 3, name: 'Premium Leather Bag', brand: 'Urban Carry', price: 2499, originalPrice: 4999, discount: 50, rating: 4.9, reviews: 892, image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop', badge: 'New' },
  { id: 4, name: 'Ergonomic Chair', brand: 'ComfortPro', price: 7999, originalPrice: 15999, discount: 50, rating: 4.7, reviews: 1203, image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop', badge: 'Limited' }
];

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [addedId, setAddedId] = useState(null);
  const cart = useCart();
  const { addToCart } = cart;
  const wishlist = cart.wishlist || cart.wishlistItems || [];
  const addToWishlistFn = cart.addToWishlist || cart.toggleWishlist || null;
  const isWished = (id) => {
    if (cart.isInWishlist) return !!cart.isInWishlist(id);
    return wishlist.some((item) => item?.id === id);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const handleAddToCart = (product) => {
    addToCart(product, 1);
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 1500);
  };

  const handleWishlist = (product) => {
    if (addToWishlistFn) addToWishlistFn(product);
  };

  const goTo = (dir) => {
    setCurrentSlide((prev) => (prev + dir + heroSlides.length) % heroSlides.length);
  };

  return (
    <div className="bg-white overflow-x-hidden">
      {/* Hero Carousel */}
      <section className="relative h-[240px] sm:h-[320px] md:h-[460px] lg:h-[560px] overflow-hidden bg-gray-900">
        {heroSlides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
            }`}
          >
            <div className="absolute inset-0">
              <img src={slide.image} alt={slide.title} className="w-full h-full object-cover" />
              <div className={`absolute inset-0 bg-gradient-to-r ${slide.gradient} opacity-80`}></div>
              <div className="absolute inset-0 bg-black/20 md:bg-transparent"></div>
            </div>
            <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 h-full flex items-center pb-6 md:pb-0">
              <div
                key={currentSlide}
                className="max-w-xl lg:max-w-2xl w-full text-white animate__animated animate__fadeInLeft"
              >
                <h1 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-2 md:mb-4">
                  {slide.title}
                </h1>
                <p className="text-sm sm:text-base md:text-xl lg:text-2xl mb-4 md:mb-8 text-white/90 leading-snug">
                  {slide.subtitle}
                </p>
                <Link
                  to={slide.link}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 md:px-8 md:py-4 bg-white text-gray-900 text-sm md:text-base font-bold rounded-lg shadow-xl hover:shadow-2xl active:scale-[0.98] md:hover:scale-105 transition-all duration-200"
                >
                  {slide.cta}
                  <ArrowRight className="w-4 h-4 md:w-5 md:h-5" />
                </Link>
              </div>
            </div>
          </div>
        ))}

        {/* Prev / Next arrows - md and up */}
        <button
          onClick={() => goTo(-1)}
          aria-label="Previous slide"
          className="hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 bg-white/20 hover:bg-white/40 backdrop-blur-sm text-white rounded-full items-center justify-center transition"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={() => goTo(1)}
          aria-label="Next slide"
          className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 bg-white/20 hover:bg-white/40 backdrop-blur-sm text-white rounded-full items-center justify-center transition"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Dots */}
        <div className="absolute bottom-3 md:bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2 z-20">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentSlide ? 'bg-white w-6 md:w-8' : 'bg-white/50 w-2'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Features Bar */}
      <section className="bg-gray-50 border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 lg:gap-6">
            {features.map((feature, index) => {
              const FeatureIcon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="flex flex-col items-center text-center sm:flex-row sm:text-left gap-2 sm:gap-4 bg-white sm:bg-transparent rounded-xl border border-gray-200 sm:border-0 px-2 py-3 sm:p-0 animate__animated animate__fadeInUp"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-indigo-100 rounded-full sm:rounded-xl flex items-center justify-center flex-shrink-0">
                    <FeatureIcon className="w-5 h-5 sm:w-6 sm:h-6 text-indigo-600" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-semibold text-gray-900 text-[13px] sm:text-sm leading-tight">{feature.title}</div>
                    <div className="text-[11px] sm:text-xs text-gray-600 leading-snug mt-0.5">{feature.description}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Shop by Category */}
      <section className="py-10 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-6 sm:mb-12 animate__animated animate__fadeInUp">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 mb-2 sm:mb-4">Shop by Category</h2>
            <p className="text-sm sm:text-lg text-gray-600 px-2">Find what you need from our curated collections</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {categories.map((category, index) => (
              <Link
                key={category.name}
                to={category.link}
                className="group relative aspect-[4/5] sm:aspect-square rounded-xl sm:rounded-2xl overflow-hidden shadow-md sm:shadow-lg hover:shadow-2xl transition-all duration-300 active:scale-[0.98] animate__animated animate__fadeInUp"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <img
                  src={category.image}
                  alt={category.name}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-6 text-white">
                  <h3 className="text-base sm:text-xl font-bold mb-0.5 sm:mb-1 leading-tight">{category.name}</h3>
                  <p className="text-xs sm:text-sm text-white/80">{category.count} products</p>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-6 sm:mt-10">
            <Link
              to="/categories"
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white text-sm sm:text-base font-semibold rounded-lg transition-all duration-200 active:scale-[0.98]"
            >
              View All Categories <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Flash Deals Banner */}
      <section className="bg-gradient-to-r from-red-600 to-orange-500 py-8 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-5 sm:gap-6 text-center lg:text-left">
            <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 text-white">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-white/20 backdrop-blur-sm rounded-xl sm:rounded-2xl flex items-center justify-center flex-shrink-0">
                <Flame className="w-6 h-6 sm:w-8 sm:h-8" />
              </div>
              <div>
                <h2 className="text-xl sm:text-3xl font-extrabold mb-1">Flash Deals</h2>
                <p className="text-sm sm:text-base text-white/90">Up to 60% off. Limited time only!</p>
              </div>
            </div>
            <Link
              to="/deals"
              className="w-full sm:w-auto text-center px-6 sm:px-8 py-3.5 sm:py-4 bg-white text-red-600 text-sm sm:text-base font-bold rounded-lg shadow-xl hover:shadow-2xl active:scale-[0.98] transition-all duration-200"
            >
              Shop Deals Now
            </Link>
          </div>
        </div>
      </section>

      {/* Trending Products */}
      <section className="py-10 sm:py-16 lg:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end sm:items-center justify-between mb-6 sm:mb-12 gap-3">
            <div className="animate__animated animate__fadeInLeft min-w-0">
              <div className="flex items-center gap-2 mb-1 sm:mb-2">
                <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 text-indigo-600 flex-shrink-0" />
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900">Trending Now</h2>
              </div>
              <p className="text-sm sm:text-lg text-gray-600">Most loved products by our community</p>
            </div>
            <Link
              to="/shop"
              className="hidden sm:flex items-center gap-2 text-indigo-600 hover:text-indigo-700 font-semibold transition-colors duration-200 flex-shrink-0"
            >
              View All <ChevronRight className="w-5 h-5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {trendingProducts.map((product, index) => (
              <div
                key={product.id}
                className="flex flex-col bg-white rounded-xl sm:rounded-2xl shadow-md sm:shadow-lg border border-gray-100 overflow-hidden hover:shadow-2xl transition-all duration-300 animate__animated animate__fadeInUp"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="relative aspect-square bg-gray-100 overflow-hidden group">
                  <Link to={`/product/${product.id}`}>
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </Link>
                  <div className="absolute top-2 sm:top-3 left-2 sm:left-3 flex flex-col items-start gap-1 sm:gap-2 pointer-events-none">
                    <span className="px-2 sm:px-3 py-0.5 sm:py-1 bg-indigo-600 text-white rounded-full text-[10px] sm:text-xs font-bold leading-tight">
                      {product.badge}
                    </span>
                    <span className="px-2 sm:px-3 py-0.5 sm:py-1 bg-green-500 text-white rounded-full text-[10px] sm:text-xs font-bold leading-tight">
                      {product.discount}% OFF
                    </span>
                  </div>
                  <button
                    onClick={() => handleWishlist(product)}
                    className="absolute top-2 sm:top-3 right-2 sm:right-3 w-8 h-8 sm:w-10 sm:h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white active:scale-90 transition-all duration-200"
                    aria-label="Add to wishlist"
                  >
                    <Heart
                      className={`w-4 h-4 sm:w-5 sm:h-5 ${
                        isWished(product.id) ? 'fill-red-500 text-red-500' : 'text-gray-700'
                      }`}
                    />
                  </button>
                </div>

                <div className="flex flex-col flex-1 p-3 sm:p-5">
                  <div className="text-[10px] sm:text-xs font-semibold text-indigo-600 uppercase tracking-wide mb-1 truncate">
                    {product.brand}
                  </div>
                  <Link to={`/product/${product.id}`}>
                    <h3 className="text-sm sm:text-lg leading-snug font-bold text-gray-900 mb-1.5 sm:mb-2 line-clamp-2 min-h-[2.5rem] sm:min-h-[3.5rem] hover:text-indigo-600">
                      {product.name}
                    </h3>
                  </Link>
                  <div className="flex items-center gap-1.5 sm:gap-2 mb-2 sm:mb-3">
                    <div className="flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-amber-400 text-amber-400" />
                      <span className="text-xs sm:text-sm font-semibold text-gray-900">{product.rating}</span>
                    </div>
                    <span className="text-[11px] sm:text-sm text-gray-500">({product.reviews})</span>
                  </div>
                  <div className="flex items-baseline flex-wrap gap-x-2 gap-y-0 mb-3 sm:mb-4">
                    <span className="text-base sm:text-2xl font-extrabold text-gray-900">
                      ₹{product.price.toLocaleString('en-IN')}
                    </span>
                    <span className="text-xs sm:text-sm text-gray-400 line-through">
                      ₹{product.originalPrice.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <button
                    onClick={() => handleAddToCart(product)}
                    className={`mt-auto w-full flex items-center justify-center gap-1.5 sm:gap-2 py-2.5 sm:py-3 text-sm sm:text-base font-semibold rounded-lg transition-all duration-200 active:scale-[0.98] ${
                      addedId === product.id
                        ? 'bg-green-600 text-white'
                        : 'bg-indigo-600 hover:bg-indigo-700 text-white'
                    }`}
                  >
                    <ShoppingCart className="w-4 h-4 sm:w-5 sm:h-5" />
                    {addedId === product.id ? 'Added ✓' : 'Add to Cart'}
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-6 sm:hidden">
            <Link to="/shop" className="inline-flex items-center gap-1 text-indigo-600 font-semibold text-sm">
              View All Products <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="bg-gradient-to-br from-indigo-600 to-violet-600 py-10 sm:py-16 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate__animated animate__fadeInUp">
            <Sparkles className="w-10 h-10 sm:w-12 sm:h-12 text-white mx-auto mb-4 sm:mb-6" />
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white mb-3 sm:mb-4 leading-tight">
              Join 50,000+ Happy Customers
            </h2>
            <p className="text-sm sm:text-lg text-indigo-100 mb-6 sm:mb-8 leading-relaxed px-2">
              Get exclusive deals, new arrivals, and special offers delivered to your inbox
            </p>
            <Link
              to="/signup"
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 sm:px-8 py-3.5 sm:py-4 bg-white hover:bg-gray-100 text-indigo-600 text-sm sm:text-base font-bold rounded-lg shadow-xl hover:shadow-2xl transition-all duration-200 active:scale-[0.98]"
            >
              Create Free Account <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;