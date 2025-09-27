import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import api from '../utils/api';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [addingToCart, setAddingToCart] = useState(false);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      const response = await api.get(`/products/${id}`);
      setProduct(response.data);
    } catch (error) {
      console.error('Error fetching product:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    try {
      setAddingToCart(true);
      await addToCart(product.id, quantity);
      alert('Product added to cart successfully!');
    } catch (error) {
      alert('Error adding product to cart');
    } finally {
      setAddingToCart(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center text-primary-gold">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-gold mx-auto"></div>
          <p className="mt-4">Loading product...</p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center text-primary-gold">
          <p className="text-xl">Product not found</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => navigate(-1)}
          className="text-primary-gold hover:text-primary-gold/80 mb-6 flex items-center"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Products
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Image */}
          <div className="bg-gray-900 rounded-lg overflow-hidden">
            <img
              src={product.image_url}
              alt={product.name}
              className="w-full h-96 object-cover"
            />
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-primary-gold mb-2">
                {product.name}
              </h1>
              <p className="text-primary-gold/70 text-lg">
                {product.description}
              </p>
            </div>

            <div className="flex items-center space-x-4">
              <span className="text-3xl font-bold text-primary-gold">
                ₹{product.price.toFixed(2)}
              </span>
              <span className="text-primary-gold/60">
                Stock: {product.stock} available
              </span>
            </div>

            {product.stock > 0 ? (
              <div className="space-y-4">
                {/* Quantity Selector */}
                <div className="flex items-center space-x-4">
                  <label className="text-primary-gold font-semibold">Quantity:</label>
                  <div className="flex items-center border border-primary-gold/30 rounded">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-3 py-1 text-primary-gold hover:bg-primary-gold/10"
                    >
                      -
                    </button>
                    <span className="px-4 py-1 text-primary-gold border-x border-primary-gold/30">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                      className="px-3 py-1 text-primary-gold hover:bg-primary-gold/10"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Add to Cart Button */}
                <button
                  onClick={handleAddToCart}
                  disabled={addingToCart}
                  className="w-full bg-primary-gold text-primary-black py-3 px-6 rounded-lg font-semibold hover:bg-primary-gold/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {addingToCart ? 'Adding to Cart...' : 'Add to Cart'}
                </button>

                {!user && (
                  <p className="text-primary-gold/70 text-sm text-center">
                    Please <span className="text-primary-gold underline cursor-pointer" onClick={() => navigate('/login')}>login</span> to add items to cart
                  </p>
                )}
              </div>
            ) : (
              <div className="bg-red-900/20 border border-red-500/30 rounded-lg p-4">
                <p className="text-red-400 font-semibold">Out of Stock</p>
                <p className="text-red-400/70 text-sm">This product is currently unavailable</p>
              </div>
            )}

            {/* Product Features */}
            <div className="border-t border-primary-gold/20 pt-6">
              <h3 className="text-primary-gold font-semibold mb-4">Product Features</h3>
              <ul className="space-y-2 text-primary-gold/70">
                <li className="flex items-center">
                  <span className="text-primary-gold mr-2">✓</span>
                  Premium Quality Materials
                </li>
                <li className="flex items-center">
                  <span className="text-primary-gold mr-2">✓</span>
                  Fast & Reliable Performance
                </li>
                <li className="flex items-center">
                  <span className="text-primary-gold mr-2">✓</span>
                  1 Year Warranty
                </li>
                <li className="flex items-center">
                  <span className="text-primary-gold mr-2">✓</span>
                  Free Shipping Available
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;