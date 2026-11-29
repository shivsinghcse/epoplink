import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Layout from './components/Layout';
import Signup from './components/Signup';
import Login from './components/Login';
import About from './components/About';
import Deals from './components/Deals';
import Categories from './components/Categories';
import Shop from './components/Shop';
import Home from './components/Home';
import ProductDetail from './components/ProductDetail';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
import OrderSuccess from './components/OrderSuccess';
import Wishlist from './components/Wishlist';

function NotFound() {
  return <div className="p-8 text-center min-h- flex items-center justify-center text-xl font-semibold">404 - Page not found</div>;
}

function readUser() {
  try {
    const raw = localStorage.getItem('poplink-user') || sessionStorage.getItem('poplink-user');
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

// FIXED: Moved inside <Router> so handleLogout can use useNavigate()
// Before: App was outside Router, so logout couldn't navigate anywhere
function AppRoutes() {
  const navigate = useNavigate();
  const [user, setUser] = useState(() => readUser());

  useEffect(() => {
    const sync = () => setUser(readUser());
    window.addEventListener('poplink-auth-changed', sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener('poplink-auth-changed', sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('poplink-user');
    sessionStorage.removeItem('poplink-user');
    setUser(null);
    window.dispatchEvent(new Event('poplink-auth-changed'));
    // FIXED: Redirect after logout — before it stayed on /account
    navigate('/', { replace: true });
    // If you want Login page instead, change '/' to '/login' above
  };

  return (
    <Routes>
      <Route path="/signup" element={<Signup />} />
      <Route path="/login" element={<Login />} />

      <Route element={<Layout isAuthenticated={!!user} userName={user?.name || ''} onLogout={handleLogout} />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/deals" element={<Deals />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/order-success" element={<OrderSuccess />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/account" element={
          <div className="p-8 max-w-xl mx-auto">
            <h1 className="text-2xl font-bold mb-2">My Account</h1>
            {user ? (
              <>
                <p className="text-gray-600 mb-4">Logged in as <span className="font-semibold text-gray-900">{user.name}</span> ({user.email})</p>
                <button onClick={handleLogout} className="px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg">
                  Logout
                </button>
              </>
            ) : (
              <p className="text-gray-600">You are not logged in.</p>
            )}
          </div>
        } />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

function App() {
  return (
    <CartProvider>
      <Router>
        <AppRoutes />
      </Router>
    </CartProvider>
  );
}

export default App;