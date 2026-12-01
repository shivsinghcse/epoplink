import React, { useState } from 'react';
import { Link, useLocation, useNavigate, Outlet } from 'react-router-dom';
import { Search, ShoppingCart, User, Menu, X, Heart, Mail, ChevronRight, LogIn } from 'lucide-react';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa';
import Logo from './Logo';
import { useCart } from '../context/CartContext';
import 'animate.css';

const Layout = ({ isAuthenticated = false, userName = '' }) => {
  const { cartCount, wishlistCount } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/shop' },
    { name: 'Categories', path: '/categories' },
    { name: 'Deals', path: '/deals' },
    { name: 'About', path: '/about' }
  ];

  const footerLinks = {
    Shop: [
      { name: 'All Products', path: '/shop' },
      { name: 'New Arrivals', path: '/shop' },
      { name: 'Best Sellers', path: '/shop' },
      { name: 'Sale', path: '/deals' }
    ],
    Support: [
      { name: 'Help Center', path: '/about' },
      { name: 'Shipping Info', path: '/about' },
      { name: 'Returns', path: '/about' },
      { name: 'Contact Us', path: '/about' }
    ],
    Company: [
      { name: 'About Us', path: '/about' },
      { name: 'Careers', path: '/about' },
      { name: 'Press', path: '/about' },
      { name: 'Blog', path: '/about' }
    ],
    Legal: [
      { name: 'Privacy Policy', path: '/about' },
      { name: 'Terms of Service', path: '/about' },
      { name: 'Cookie Policy', path: '/about' }
    ]
  };

  const socialLinks = [
    { icon: FaFacebookF, url: 'https://facebook.com', label: 'Facebook' },
    { icon: FaTwitter, url: 'https://twitter.com', label: 'Twitter' },
    { icon: FaInstagram, url: 'https://instagram.com', label: 'Instagram' },
    { icon: FaLinkedinIn, url: 'https://linkedin.com', label: 'LinkedIn' }
  ];

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    setEmailError('');
    setNewsletterSuccess(false);

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      setEmailError('Email is required');
      return;
    }
    if (!emailRegex.test(email)) {
      setEmailError('Please enter a valid email address');
      return;
    }

    setEmail('');
    setEmailError('');
    setNewsletterSuccess(true);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
      setIsMobileMenuOpen(false);
    }
  };

  const isActivePath = (path) => location.pathname === path;

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 overflow-x-hidden">
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-lg border-b border-gray-200 animate__animated animate__fadeInDown">
        <nav className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16 xl:h-20 gap-2">
            <div className="flex-shrink-0 min-w-0">
              <Logo size="md" linkTo="/" />
            </div>

            {/* Desktop nav (xl+) */}
            <div className="hidden xl:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-sm font-medium transition-colors duration-200 ${
                    isActivePath(link.path)
                      ? 'text-indigo-600'
                      : 'text-gray-700 hover:text-indigo-600'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            <div className="hidden xl:flex items-center gap-3">
              <form onSubmit={handleSearchSubmit} className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products..."
                  className="w-56 2xl:w-64 pl-10 pr-4 py-2 text-sm bg-gray-100 border border-transparent rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all duration-200"
                />
                <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
              </form>

              <Link to={'/wishlist'} aria-label="Wishlist" className="p-2.5 text-gray-600 hover:text-indigo-600 hover:bg-gray-100 rounded-lg transition-all duration-200 relative">
                <Heart className={`w-5 h-5 ${wishlistCount > 0 ? 'fill-red-500 text-red-500' : ''}`} />
                {wishlistCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full animate__animated animate__bounceIn">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              <Link to="/cart" aria-label="Cart" className="p-2.5 text-gray-600 hover:text-indigo-600 hover:bg-gray-100 rounded-lg transition-all duration-200 relative">
                <ShoppingCart className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-indigo-600 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full animate__animated animate__bounceIn">
                    {cartCount}
                  </span>
                )}
              </Link>

              {isAuthenticated ? (
                <Link to="/account" className="flex items-center gap-2 px-3 py-2 text-gray-700 hover:text-indigo-600 hover:bg-gray-100 rounded-lg transition-all duration-200">
                  <User className="w-5 h-5" />
                  <span className="text-sm font-medium max-w-[8rem] truncate">{userName || 'Account'}</span>
                </Link>
              ) : (
                <div className="flex items-center gap-2 ml-2">
                  <Link to="/login" className="px-4 py-2 text-sm font-semibold text-gray-700 hover:text-indigo-600 transition-colors duration-200">
                    Login
                  </Link>
                  <Link to="/signup" className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-lg transition-all duration-200 hover:shadow-lg hover:shadow-indigo-500/25">
                    Sign Up
                  </Link>
                </div>
              )}
            </div>

            {/* Mobile / tablet header icons (below xl) */}
            <div className="flex xl:hidden items-center gap-0.5 sm:gap-2">
              <Link to="/wishlist" aria-label="Wishlist" className="p-2.5 text-gray-600 relative">
                <Heart className={`w-5 h-5 ${wishlistCount > 0 ? 'fill-red-500 text-red-500' : ''}`} />
                {wishlistCount > 0 && (
                  <span className="absolute top-0.5 right-0.5 bg-red-500 text-white text-[10px] leading-none font-bold min-w-[16px] h-4 px-1 flex items-center justify-center rounded-full">
                    {wishlistCount}
                  </span>
                )}
              </Link>
              <Link to="/cart" aria-label="Cart" className="p-2.5 text-gray-600 relative">
                <ShoppingCart className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute top-0.5 right-0.5 bg-indigo-600 text-white text-[10px] leading-none font-bold min-w-[16px] h-4 px-1 flex items-center justify-center rounded-full">
                    {cartCount}
                  </span>
                )}
              </Link>
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={isMobileMenuOpen}
                className="p-2.5 text-gray-600 hover:text-indigo-600 hover:bg-gray-100 rounded-lg transition-all duration-200"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {isMobileMenuOpen && (
            <div className="xl:hidden py-4 border-t border-gray-200 max-h-[calc(100vh-3.5rem)] sm:max-h-[calc(100vh-4rem)] overflow-y-auto animate__animated animate__fadeIn">
              <form onSubmit={handleSearchSubmit} className="px-1 sm:px-2 mb-4">
                <div className="relative">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search products..."
                    className="w-full pl-10 pr-4 py-3 text-base sm:text-sm bg-gray-100 border border-transparent rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                  <Search className="absolute left-3 top-3.5 w-4 h-4 text-gray-400" />
                </div>
              </form>

              <div className="flex flex-col gap-1 mb-4 md:grid md:grid-cols-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors duration-200 ${
                      isActivePath(link.path)
                        ? 'bg-indigo-50 text-indigo-600'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
              </div>

              <div className="px-1 sm:px-2 pt-4 border-t border-gray-200">
                {isAuthenticated ? (
                  <div className="flex flex-col min-[420px]:flex-row items-stretch gap-2">
                    <Link to="/wishlist" onClick={() => setIsMobileMenuOpen(false)} className="relative flex-1 flex items-center justify-center gap-2 px-4 py-3 text-gray-700 bg-gray-100 rounded-lg text-sm font-medium">
                      <Heart className={`w-4 h-4 ${wishlistCount > 0 ? 'fill-red-500 text-red-500' : ''}`} /> Wishlist
                      {wishlistCount > 0 && (
                        <span className="bg-red-500 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
                          {wishlistCount}
                        </span>
                      )}
                    </Link>
                    <Link to="/account" onClick={() => setIsMobileMenuOpen(false)} className="flex-1 flex items-center justify-center gap-2 px-4 py-3 text-gray-700 bg-gray-100 rounded-lg text-sm font-medium">
                      <User className="w-4 h-4" /> Account
                    </Link>
                  </div>
                ) : (
                  <div className="flex flex-col sm:flex-row sm:flex-wrap gap-2">
                    <Link to="/wishlist" onClick={() => setIsMobileMenuOpen(false)} className="w-full sm:flex-1 flex items-center justify-center gap-2 px-4 py-3 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-semibold transition-colors duration-200">
                      <Heart className={`w-4 h-4 ${wishlistCount > 0 ? 'fill-red-500 text-red-500' : ''}`} /> Wishlist
                      {wishlistCount > 0 && (
                        <span className="bg-red-500 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
                          {wishlistCount}
                        </span>
                      )}
                    </Link>
                    <Link to="/login" onClick={() => setIsMobileMenuOpen(false)} className="w-full sm:flex-1 flex items-center justify-center gap-2 px-4 py-3 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-semibold transition-colors duration-200">
                      <LogIn className="w-4 h-4" /> Login
                    </Link>
                    <Link to="/signup" onClick={() => setIsMobileMenuOpen(false)} className="w-full sm:flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-semibold transition-all duration-200">
                      <User className="w-4 h-4" /> Sign Up
                    </Link>
                  </div>
                )}
              </div>
            </div>
          )}
        </nav>
      </header>

      <main className="flex-1 min-w-0">
        <Outlet />
      </main>

      <footer className="bg-gray-900 text-gray-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-12 lg:pt-16 pb-6 sm:pb-8">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-x-4 gap-y-8 sm:gap-x-8 lg:gap-x-12">
            {/* Brand + newsletter */}
            <div className="col-span-2 md:col-span-4 lg:col-span-2 min-w-0">
              <Logo size="lg" variant="dark" showTagline={true} linkTo="/" className="mb-4 sm:mb-6" />
              <p className="text-sm text-gray-400 mb-5 sm:mb-6 leading-relaxed max-w-md">
                Discover premium products curated just for you. Quality shopping made simple.
              </p>

              <form onSubmit={handleNewsletterSubmit} className="space-y-3 max-w-md">
                <label className="block text-sm font-semibold text-white">Join our newsletter</label>
                <div className="flex gap-2">
                  <div className="flex-1 min-w-0">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        setEmailError('');
                        setNewsletterSuccess(false);
                      }}
                      placeholder="Enter your email"
                      className="w-full min-w-0 px-4 py-3 sm:py-2.5 bg-gray-800 border border-gray-700 rounded-lg text-base sm:text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
                    />
                    {emailError && (
                      <p className="text-xs text-red-400 mt-1.5 animate__animated animate__shakeX">{emailError}</p>
                    )}
                    {newsletterSuccess && (
                      <p className="text-xs text-green-400 mt-1.5">Thanks for subscribing! 🎉</p>
                    )}
                  </div>
                  <button
                    type="submit"
                    aria-label="Subscribe"
                    className="self-start flex-shrink-0 px-4 sm:px-5 py-3 sm:py-2.5 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white rounded-lg text-sm font-semibold transition-colors duration-200 flex items-center gap-1"
                  >
                    <Mail className="w-4 h-4" />
                  </button>
                </div>
              </form>
            </div>

            {/* Link columns */}
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category} className="min-w-0">
                <h3 className="text-sm font-semibold text-white mb-3 sm:mb-4">{category}</h3>
                <ul className="space-y-2.5 sm:space-y-3">
                  {links.map((link) => (
                    <li key={link.path + link.name}>
                      <Link
                        to={link.path}
                        className="text-sm text-gray-400 hover:text-white transition-colors duration-200 flex items-center gap-1 group py-0.5"
                      >
                        {link.name}
                        <ChevronRight className="hidden lg:block w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom bar */}
          <div className="mt-10 sm:mt-12 pt-6 sm:pt-8 border-t border-gray-800 flex flex-col-reverse sm:flex-row items-center justify-between gap-5 sm:gap-4 text-center sm:text-left">
            <p className="text-xs sm:text-sm text-gray-500">
              © 2026 Poplink. All rights reserved.
            </p>

            <div className="flex items-center justify-center gap-3 sm:gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 sm:w-9 sm:h-9 flex items-center justify-center bg-gray-800 hover:bg-indigo-600 rounded-lg text-gray-400 hover:text-white transition-all duration-200"
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;