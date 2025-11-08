import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ShoppingCart, User, Menu, X, MessageSquare } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';

const Header = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
  const cartItems = JSON.parse(localStorage.getItem('cart') || '[]');

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userType');
    navigate('/signin');
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      {/* Top Bar */}
      <div className="bg-gradient-to-r from-[#2E3192] to-[#00A699] text-white">
        <div className="container mx-auto px-4 py-2">
          <div className="flex justify-between items-center text-sm">
            <div className="flex items-center gap-4">
              <span>✓ Verified Suppliers</span>
              <span>✓ Trusted Platform</span>
            </div>
            <div className="flex items-center gap-4">
              {isLoggedIn ? (
                <>
                  <Link to="/dashboard" className="hover:text-orange-300 transition-colors">Dashboard</Link>
                  <button onClick={handleLogout} className="hover:text-orange-300 transition-colors">Logout</button>
                </>
              ) : (
                <>
                  <Link to="/signin" className="hover:text-orange-300 transition-colors">Sign In</Link>
                  <Link to="/signup" className="hover:text-orange-300 transition-colors">Sign Up</Link>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 flex-shrink-0">
            <div className="bg-gradient-to-r from-[#2E3192] to-[#00A699] text-white font-bold text-2xl px-4 py-2 rounded-lg">
              IndiaMart
            </div>
          </Link>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="flex-1 max-w-2xl hidden md:block">
            <div className="relative">
              <Input
                type="text"
                placeholder="Search for products, services, and suppliers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-4 pr-12 py-6 text-base border-2 border-gray-300 focus:border-[#00A699]"
              />
              <Button
                type="submit"
                className="absolute right-1 top-1/2 -translate-y-1/2 bg-[#FF6F00] hover:bg-[#E65100] text-white"
              >
                <Search className="w-5 h-5" />
              </Button>
            </div>
          </form>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <Link to="/cart" className="relative hidden md:block">
              <Button variant="outline" size="icon" className="relative">
                <ShoppingCart className="w-5 h-5" />
                {cartItems.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-[#FF6F00] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                    {cartItems.length}
                  </span>
                )}
              </Button>
            </Link>
            
            {isLoggedIn && (
              <Link to="/dashboard" className="hidden md:block">
                <Button variant="outline" size="icon">
                  <User className="w-5 h-5" />
                </Button>
              </Link>
            )}

            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Search */}
        <form onSubmit={handleSearch} className="mt-4 md:hidden">
          <div className="relative">
            <Input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-4 pr-12 py-5"
            />
            <Button
              type="submit"
              size="sm"
              className="absolute right-1 top-1/2 -translate-y-1/2 bg-[#FF6F00] hover:bg-[#E65100]"
            >
              <Search className="w-4 h-4" />
            </Button>
          </div>
        </form>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t bg-white">
          <div className="container mx-auto px-4 py-4 space-y-3">
            <Link to="/cart" className="flex items-center gap-2 py-2" onClick={() => setMobileMenuOpen(false)}>
              <ShoppingCart className="w-5 h-5" />
              <span>Cart ({cartItems.length})</span>
            </Link>
            {isLoggedIn && (
              <Link to="/dashboard" className="flex items-center gap-2 py-2" onClick={() => setMobileMenuOpen(false)}>
                <User className="w-5 h-5" />
                <span>Dashboard</span>
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;