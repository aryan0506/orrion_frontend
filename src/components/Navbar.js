import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const { getCartItemsCount } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-primary-black border-b border-primary-gold/20 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-2xl">👑</span>
            <span className="text-xl font-bold text-primary-gold">orrion.in</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-primary-gold hover:text-primary-gold/80 transition-colors">
              Home
            </Link>
            <Link to="/products" className="text-primary-gold hover:text-primary-gold/80 transition-colors">
              Products
            </Link>
            <Link to="/about" className="text-primary-gold hover:text-primary-gold/80 transition-colors">
              About
            </Link>
            <Link to="/contact" className="text-primary-gold hover:text-primary-gold/80 transition-colors">
              Contact
            </Link>
          </div>

          {/* Right side */}
          <div className="flex items-center space-x-4">
            {/* Cart */}
            <Link to="/cart" className="relative text-primary-gold hover:text-primary-gold/80 transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.5 6M7 13l-1.5 6m0 0h9" />
              </svg>
              {user && getCartItemsCount() > 0 && (
                <span className="absolute -top-2 -right-2 bg-primary-gold text-primary-black text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {getCartItemsCount()}
                </span>
              )}
            </Link>

            {/* User Menu */}
            {user ? (
              <div className="flex items-center space-x-4">
                <span className="text-primary-gold text-sm">Hi, {user.username}</span>
                <button
                  onClick={handleLogout}
                  className="bg-primary-gold text-primary-black px-4 py-2 rounded hover:bg-primary-gold/80 transition-colors"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Link
                  to="/login"
                  className="text-primary-gold hover:text-primary-gold/80 transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="bg-primary-gold text-primary-black px-4 py-2 rounded hover:bg-primary-gold/80 transition-colors"
                >
                  Sign Up
                </Link>
              </div>
            )}

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-primary-gold"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-primary-gold/20">
            <div className="flex flex-col space-y-2">
              <Link to="/" className="text-primary-gold hover:text-primary-gold/80 py-2">Home</Link>
              <Link to="/products" className="text-primary-gold hover:text-primary-gold/80 py-2">Products</Link>
              <Link to="/about" className="text-primary-gold hover:text-primary-gold/80 py-2">About</Link>
              <Link to="/contact" className="text-primary-gold hover:text-primary-gold/80 py-2">Contact</Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;