import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFeaturedProducts();
  }, []);

  const fetchFeaturedProducts = async () => {
    try {
      const response = await api.get('/products?limit=4');
      setFeaturedProducts(response.data);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const categories = [
    { name: 'Chargers', icon: '🔌', category: 'chargers' },
    { name: 'Cables', icon: '🔗', category: 'cables' },
    { name: 'Earbuds', icon: '🎧', category: 'earbuds' },
    { name: 'USB Drives', icon: '💾', category: 'usb' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-black to-gray-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-primary-gold mb-6 animate-fade-in">
            👑Orrion.in
          </h1>
          <p className="text-xl text-primary-gold/80 mb-8 max-w-2xl mx-auto animate-slide-up">
            Your premium destination for electronics accessories. Quality chargers, cables, earbuds, and USB drives.
          </p>
          <Link
            to="/products"
            className="inline-block bg-primary-gold text-primary-black px-8 py-4 rounded-lg text-lg font-semibold hover:bg-primary-gold/90 transition-colors animate-bounce-slow"
          >
            Shop Now
          </Link>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-primary-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-primary-gold text-center mb-12">
            Shop by Category
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {categories.map((category) => (
              <Link
                key={category.category}
                to={`/products?category=${category.category}`}
                className="bg-gray-900 p-6 rounded-lg text-center hover:bg-gray-800 transition-colors group"
              >
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">
                  {category.icon}
                </div>
                <h3 className="text-primary-gold font-semibold">{category.name}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-primary-gold text-center mb-12">
            Featured Products
          </h2>
          {loading ? (
            <div className="text-center text-primary-gold">Loading...</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
                <Link
                  key={product.id}
                  to={`/products/${product.id}`}
                  className="bg-primary-black rounded-lg overflow-hidden hover:transform hover:scale-105 transition-all duration-300 border border-primary-gold/20"
                >
                  <img
                    src={product.image_url}
                    alt={product.name}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-4">
                    <h3 className="text-primary-gold font-semibold mb-2 truncate">
                      {product.name}
                    </h3>
                    <p className="text-primary-gold/70 text-sm mb-2 line-clamp-2">
                      {product.description}
                    </p>
                    <p className="text-primary-gold font-bold text-lg">
                      ₹{product.price.toFixed(2)}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-primary-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl mb-4">🚚</div>
              <h3 className="text-primary-gold font-semibold mb-2">Fast Delivery</h3>
              <p className="text-primary-gold/70">Quick and reliable shipping across India</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">🛡️</div>
              <h3 className="text-primary-gold font-semibold mb-2">Quality Assured</h3>
              <p className="text-primary-gold/70">Premium quality electronics accessories</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">💳</div>
              <h3 className="text-primary-gold font-semibold mb-2">Secure Payment</h3>
              <p className="text-primary-gold/70">Safe and secure payment options</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;