import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import api from '../utils/api';

const Checkout = () => {
  const { user } = useAuth();
  const { cartItems, getCartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const [shippingInfo, setShippingInfo] = useState({
    fullName: user?.full_name || '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    phone: ''
  });

  const handleInputChange = (e) => {
    setShippingInfo({
      ...shippingInfo,
      [e.target.name]: e.target.value
    });
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    
    if (cartItems.length === 0) {
      alert('Your cart is empty');
      return;
    }

    try {
      setLoading(true);
      await api.post('/orders/checkout');
      setOrderPlaced(true);
      clearCart();
    } catch (error) {
      console.error('Error placing order:', error);
      alert('Error placing order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center text-primary-gold">
          <h2 className="text-2xl font-bold mb-4">Please Login</h2>
          <p className="mb-6">You need to be logged in to checkout</p>
          <button
            onClick={() => navigate('/login')}
            className="bg-primary-gold text-primary-black px-6 py-3 rounded-lg font-semibold hover:bg-primary-gold/90 transition-colors"
          >
            Login Now
          </button>
        </div>
      </div>
    );
  }

  if (orderPlaced) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center text-primary-gold max-w-md">
          <div className="text-6xl mb-6">🎉</div>
          <h2 className="text-3xl font-bold mb-4">Order Placed Successfully!</h2>
          <p className="mb-6 text-primary-gold/70">
            Thank you for your order. You will receive a confirmation email shortly.
          </p>
          <div className="space-y-3">
            <button
              onClick={() => navigate('/products')}
              className="w-full bg-primary-gold text-primary-black py-3 px-6 rounded-lg font-semibold hover:bg-primary-gold/90 transition-colors"
            >
              Continue Shopping
            </button>
            <button
              onClick={() => navigate('/')}
              className="w-full border border-primary-gold text-primary-gold py-3 px-6 rounded-lg font-semibold hover:bg-primary-gold/10 transition-colors"
            >
              Go to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center text-primary-gold">
          <h2 className="text-2xl font-bold mb-4">Your Cart is Empty</h2>
          <p className="mb-6">Add some products before checkout</p>
          <button
            onClick={() => navigate('/products')}
            className="bg-primary-gold text-primary-black px-6 py-3 rounded-lg font-semibold hover:bg-primary-gold/90 transition-colors"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-primary-gold mb-8">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Shipping Information */}
          <div className="bg-gray-900 rounded-lg p-6 border border-primary-gold/20">
            <h2 className="text-xl font-bold text-primary-gold mb-6">Shipping Information</h2>
            
            <form onSubmit={handlePlaceOrder} className="space-y-4">
              <div>
                <label className="block text-primary-gold font-semibold mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="fullName"
                  value={shippingInfo.fullName}
                  onChange={handleInputChange}
                  required
                  className="w-full bg-primary-black border border-primary-gold/30 rounded-lg px-4 py-3 text-primary-gold focus:outline-none focus:border-primary-gold"
                />
              </div>

              <div>
                <label className="block text-primary-gold font-semibold mb-2">
                  Address *
                </label>
                <textarea
                  name="address"
                  value={shippingInfo.address}
                  onChange={handleInputChange}
                  required
                  rows="3"
                  className="w-full bg-primary-black border border-primary-gold/30 rounded-lg px-4 py-3 text-primary-gold focus:outline-none focus:border-primary-gold"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-primary-gold font-semibold mb-2">
                    City *
                  </label>
                  <input
                    type="text"
                    name="city"
                    value={shippingInfo.city}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-primary-black border border-primary-gold/30 rounded-lg px-4 py-3 text-primary-gold focus:outline-none focus:border-primary-gold"
                  />
                </div>

                <div>
                  <label className="block text-primary-gold font-semibold mb-2">
                    State *
                  </label>
                  <input
                    type="text"
                    name="state"
                    value={shippingInfo.state}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-primary-black border border-primary-gold/30 rounded-lg px-4 py-3 text-primary-gold focus:outline-none focus:border-primary-gold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-primary-gold font-semibold mb-2">
                    Pincode *
                  </label>
                  <input
                    type="text"
                    name="pincode"
                    value={shippingInfo.pincode}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-primary-black border border-primary-gold/30 rounded-lg px-4 py-3 text-primary-gold focus:outline-none focus:border-primary-gold"
                  />
                </div>

                <div>
                  <label className="block text-primary-gold font-semibold mb-2">
                    Phone *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={shippingInfo.phone}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-primary-black border border-primary-gold/30 rounded-lg px-4 py-3 text-primary-gold focus:outline-none focus:border-primary-gold"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-primary-gold text-primary-black py-3 px-6 rounded-lg font-semibold hover:bg-primary-gold/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed mt-6"
              >
                {loading ? 'Placing Order...' : 'Place Order'}
              </button>
            </form>
          </div>

          {/* Order Summary */}
          <div className="bg-gray-900 rounded-lg p-6 border border-primary-gold/20 h-fit">
            <h2 className="text-xl font-bold text-primary-gold mb-6">Order Summary</h2>
            
            <div className="space-y-4 mb-6">
              {cartItems.map((item) => (
                <div key={item.id} className="flex justify-between items-center">
                  <div className="flex-1">
                    <h4 className="text-primary-gold font-semibold text-sm">
                      {item.product.name}
                    </h4>
                    <p className="text-primary-gold/70 text-xs">
                      Qty: {item.quantity} × ₹{item.product.price.toFixed(2)}
                    </p>
                  </div>
                  <span className="text-primary-gold font-semibold">
                    ₹{(item.product.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t border-primary-gold/20 pt-4 space-y-2">
              <div className="flex justify-between">
                <span className="text-primary-gold/70">Subtotal:</span>
                <span className="text-primary-gold">₹{getCartTotal().toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-primary-gold/70">Shipping:</span>
                <span className="text-primary-gold">Free</span>
              </div>
              <div className="flex justify-between">
                <span className="text-primary-gold/70">Tax:</span>
                <span className="text-primary-gold">₹0.00</span>
              </div>
              <div className="border-t border-primary-gold/20 pt-2">
                <div className="flex justify-between">
                  <span className="text-primary-gold font-bold text-lg">Total:</span>
                  <span className="text-primary-gold font-bold text-lg">
                    ₹{getCartTotal().toFixed(2)}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6 p-4 bg-primary-gold/10 rounded-lg">
              <h3 className="text-primary-gold font-semibold mb-2">Payment Method</h3>
              <p className="text-primary-gold/70 text-sm">
                Cash on Delivery (COD) - Pay when you receive your order
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;